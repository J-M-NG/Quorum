import { getArchetype } from './archetypes';
import { resolveRoundStep } from './debriefPyramid';
import { evaluateRegimes } from './macroState';
import type {
  ActionId,
  ArchetypeDefinition,
  CounterfactualPresetId,
  CustomCounterfactualResult,
  MacroGauges,
  MandateState,
  OpponentPrincipalState,
  RegimeShiftId,
  RoundRecord,
  RunConfig,
} from './types';

function findActionByCategory(
  archetype: ArchetypeDefinition,
  category: 'cooperative' | 'defective',
): ActionId {
  const matched = archetype.actions.find((item) => item.category === category);
  if (matched) {
    return matched.id;
  }
  return category === 'defective'
    ? archetype.actions[archetype.actions.length - 1].id
    : archetype.actions[0].id;
}

/**
 * Builds a full-horizon player action plan for one of the standard counterfactual
 * lab presets from the run configuration and observed actual play.
 */
export function buildPresetActionPlan(
  config: RunConfig,
  actualRounds: RoundRecord[],
  preset: CounterfactualPresetId,
): ActionId[] {
  const archetype = getArchetype(config.scenario.archetype);
  const cooperativeAction = findActionByCategory(archetype, 'cooperative');
  const defectiveAction = findActionByCategory(archetype, 'defective');
  const totalRounds = config.totalRounds;

  if (preset === 'always-cooperative') {
    return Array.from({ length: totalRounds }, () => cooperativeAction);
  }

  if (preset === 'defection-first') {
    return Array.from({ length: totalRounds }, () => defectiveAction);
  }

  if (preset === 'actual') {
    const plan = actualRounds
      .slice(0, totalRounds)
      .map((record) => record.playerAction);
    while (plan.length < totalRounds) {
      plan.push(cooperativeAction);
    }
    return plan;
  }

  // 'pivot-after-round-3'
  const splitPoint = Math.max(0, Math.min(totalRounds, config.checkpointAfterRound));
  const firstHalf: ActionId[] = [];
  for (let i = 0; i < splitPoint; i += 1) {
    firstHalf.push(actualRounds[i]?.playerAction ?? cooperativeAction);
  }

  const cooperativeCount = firstHalf.filter(
    (actionId) =>
      archetype.actions.find((item) => item.id === actionId)?.category ===
      'cooperative',
  ).length;
  const contrastingAction =
    cooperativeCount > firstHalf.length / 2
      ? defectiveAction
      : cooperativeAction;

  const plan = [...firstHalf];
  while (plan.length < totalRounds) {
    plan.push(contrastingAction);
  }
  return plan;
}

/**
 * Deterministically replays a custom round-by-round player action plan against
 * the exact same seeded opponent, modifiers, macro state, and principal rules.
 */
export function simulateCustomCounterfactual(
  config: RunConfig,
  playerActionPlan: ActionId[],
  actualPlayerTotal: number,
): CustomCounterfactualResult {
  if (playerActionPlan.length === 0) {
    throw new Error('Cannot simulate a counterfactual with an empty action plan.');
  }

  const archetype = getArchetype(config.scenario.archetype);
  const validActionIds = new Set(archetype.actions.map((item) => item.id));
  for (const actionId of playerActionPlan) {
    if (!validActionIds.has(actionId)) {
      throw new Error(
        `Invalid player action "${actionId}" for archetype "${archetype.id}".`,
      );
    }
  }

  const effectivePlan = playerActionPlan.slice(0, config.totalRounds);
  let macro: MacroGauges = { ...config.initialMacro };
  let mandate: MandateState = { ...config.initialMandate };
  let opponentPrincipal: OpponentPrincipalState = {
    ...config.initialOpponentPrincipal,
  };
  let activeRegimes: RegimeShiftId[] = evaluateRegimes(macro);
  const rounds: RoundRecord[] = [];
  let playerTotal = 0;
  let opponentTotal = 0;

  for (let index = 0; index < effectivePlan.length; index += 1) {
    const round = index + 1;
    const playerAction = effectivePlan[index];
    const step = resolveRoundStep({
      config,
      round,
      playerAction,
      macro,
      mandate,
      opponentPrincipal,
      activeRegimes,
      rounds,
    });

    rounds.push(step.record);
    playerTotal += step.record.playerPayoff;
    opponentTotal += step.record.opponentPayoff;
    macro = step.macro;
    mandate = step.mandate;
    opponentPrincipal = step.opponentPrincipal;
    activeRegimes = step.activeRegimes;

    if (step.mandate.revoked) {
      break;
    }
  }

  return {
    playerActionPlan: [...effectivePlan],
    rounds,
    playerTotal,
    opponentTotal,
    deltaVsActual: playerTotal - actualPlayerTotal,
    finalMandate: mandate.score,
    mandateHeld: !mandate.revoked,
    revokedRound: mandate.revokedRound,
    finalMacro: { ...macro },
    finalRegimes: [...activeRegimes],
  };
}
