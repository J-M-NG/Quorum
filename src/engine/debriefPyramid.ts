import { getConceptCard, matchHistoricalCase } from '../content';
import {
  chooseOpponentAction,
  LENS_META,
  OBJECTIVE_META,
} from './agents';
import { getArchetype, getParetoOptimalPlayerPayoff, getPayoff } from './archetypes';
import { scoreCalibration } from './calibration';
import { projectMacroTrajectory } from './macroProjection';
import {
  applyMacroTransition,
  evaluateRegimes,
  getRegimeMeta,
  getRegimePayoffAdjustment,
} from './macroState';
import {
  applyModifierMacroDelta,
  applyModifierObservation,
  applyModifierPayoffs,
  MODIFIER_DEFINITIONS,
} from './modifiers';
import {
  evaluateOpponentPrincipalStep,
  evaluatePlayerMandateStep,
} from './principalAgent';
import { deriveRng } from './prng';
import type {
  ActionId,
  ArchetypeActionMeta,
  ArchetypeDefinition,
  CounterfactualOutcome,
  DebriefPyramid,
  MacroGauges,
  MandateState,
  ModifierId,
  OpponentPrincipalState,
  OutcomeTag,
  PrincipalBias,
  RegimeEvent,
  RegimeShiftId,
  RoundRecord,
  RunConfig,
  RunState,
} from './types';

export interface ResolveRoundStepInput {
  config: RunConfig;
  round: number;
  playerAction: ActionId;
  macro: MacroGauges;
  mandate: MandateState;
  opponentPrincipal: OpponentPrincipalState;
  activeRegimes: RegimeShiftId[];
  rounds: RoundRecord[];
}

export interface ResolveRoundStepOutput {
  record: RoundRecord;
  macro: MacroGauges;
  mandate: MandateState;
  opponentPrincipal: OpponentPrincipalState;
  activeRegimes: RegimeShiftId[];
  newRegimeEvents: RegimeEvent[];
}

interface CounterfactualStrategyDef {
  id: 'always-cooperative' | 'conditional-reciprocation' | 'defection-first';
  label: 'Always cooperative' | 'Conditional reciprocation' | 'Defection-first';
  description: string;
  selectAction: (
    archetype: ArchetypeDefinition,
    rounds: RoundRecord[],
  ) => ActionId;
}

function findActionByCategory(
  archetype: ArchetypeDefinition,
  category: ArchetypeActionMeta['category'],
): ActionId {
  const matched = archetype.actions.find((item) => item.category === category);
  if (matched) {
    return matched.id;
  }
  if (category === 'mixed') {
    const coop = archetype.actions.find((item) => item.category === 'cooperative');
    if (coop) {
      return coop.id;
    }
  }
  return category === 'defective'
    ? archetype.actions[archetype.actions.length - 1].id
    : archetype.actions[0].id;
}

export const COUNTERFACTUAL_STRATEGIES: readonly CounterfactualStrategyDef[] = [
  {
    id: 'always-cooperative',
    label: 'Always cooperative',
    description:
      'Commits to the cooperative posture in every round to maximise joint surplus and preserve macro stability.',
    selectAction: (archetype) => findActionByCategory(archetype, 'cooperative'),
  },
  {
    id: 'conditional-reciprocation',
    label: 'Conditional reciprocation',
    description:
      'Opens cooperatively and mirrors the observed counterparty posture from the previous round.',
    selectAction: (archetype, rounds) => {
      if (rounds.length === 0) {
        return findActionByCategory(archetype, 'cooperative');
      }
      const lastObserved = rounds[rounds.length - 1].observedOpponentAction;
      const observedCategory =
        archetype.actions.find((item) => item.id === lastObserved)?.category ??
        'mixed';
      return findActionByCategory(archetype, observedCategory);
    },
  },
  {
    id: 'defection-first',
    label: 'Defection-first',
    description:
      'Pursues immediate unilateral extraction with the defective move on every round.',
    selectAction: (archetype) => findActionByCategory(archetype, 'defective'),
  },
];

function getRoundParetoPlayerPayoff(
  archetype: ArchetypeDefinition,
  modifiers: readonly ModifierId[],
  round: number,
  totalRounds: number,
  macro: MacroGauges,
  activeRegimes: RegimeShiftId[],
  previousRound?: RoundRecord,
): number {
  let bestJoint = Number.NEGATIVE_INFINITY;
  let bestPlayer = Number.NEGATIVE_INFINITY;

  for (const pa of archetype.actions) {
    for (const oa of archetype.actions) {
      const base = getPayoff(archetype.id, pa.id, oa.id);
      const modified = applyModifierPayoffs({
        basePayoff: base,
        playerAction: pa.id,
        opponentAction: oa.id,
        archetype,
        modifiers,
        round,
        totalRounds,
        macro,
        previousPlayerAction: previousRound?.playerAction,
        previousOpponentAction: previousRound?.opponentAction,
      });
      const regimeAdj = getRegimePayoffAdjustment(
        activeRegimes,
        pa.id,
        oa.id,
        archetype.id,
      );
      const playerPayoff = Math.max(0, modified.player + regimeAdj.player);
      const opponentPayoff = Math.max(0, modified.opponent + regimeAdj.opponent);
      const joint = playerPayoff + opponentPayoff;

      if (
        joint > bestJoint ||
        (joint === bestJoint && playerPayoff > bestPlayer)
      ) {
        bestJoint = joint;
        bestPlayer = playerPayoff;
      }
    }
  }

  return Number.isFinite(bestPlayer)
    ? bestPlayer
    : getParetoOptimalPlayerPayoff(archetype.id);
}

/**
 * Resolves a single round deterministically across opponent choice, noisy signal
 * observation, payoffs, macro regime shifts, and both principal-agent tracks.
 */
export function resolveRoundStep(
  input: ResolveRoundStepInput,
): ResolveRoundStepOutput {
  const {
    config,
    round,
    playerAction,
    macro,
    mandate,
    opponentPrincipal,
    activeRegimes,
    rounds,
  } = input;

  const archetype = getArchetype(config.scenario.archetype);
  if (!archetype.actions.some((item) => item.id === playerAction)) {
    throw new Error(
      `Invalid player action "${playerAction}" for archetype "${archetype.id}"`,
    );
  }

  const opponentChoice = chooseOpponentAction({
    archetype,
    profile: config.opponentProfile,
    principal: opponentPrincipal,
    modifiers: config.modifiers,
    activeRegimes,
    rounds,
    round,
  });
  const opponentAction = opponentChoice.action;

  const roundRng = deriveRng(config.seed, `round:${round}`);
  const observation = applyModifierObservation({
    actualOpponentAction: opponentAction,
    archetype,
    modifiers: config.modifiers,
    rng: roundRng,
  });

  const previousRound =
    rounds.length > 0 ? rounds[rounds.length - 1] : undefined;

  const basePayoff = getPayoff(archetype.id, playerAction, opponentAction);
  const modifiedPayoff = applyModifierPayoffs({
    basePayoff,
    playerAction,
    opponentAction,
    archetype,
    modifiers: config.modifiers,
    round,
    totalRounds: config.totalRounds,
    macro,
    previousPlayerAction: previousRound?.playerAction,
    previousOpponentAction: previousRound?.opponentAction,
  });
  const regimeAdj = getRegimePayoffAdjustment(
    activeRegimes,
    playerAction,
    opponentAction,
    archetype.id,
  );

  const playerPayoff = Math.max(0, modifiedPayoff.player + regimeAdj.player);
  const opponentPayoff = Math.max(0, modifiedPayoff.opponent + regimeAdj.opponent);
  const paretoOptimalPlayerPayoff = getRoundParetoPlayerPayoff(
    archetype,
    config.modifiers,
    round,
    config.totalRounds,
    macro,
    activeRegimes,
    previousRound,
  );

  const baseDelta = archetype.macroImpact(playerAction, opponentAction);
  const macroDelta = applyModifierMacroDelta({
    baseDelta,
    modifiers: config.modifiers,
    playerAction,
    opponentAction,
    archetype,
    round,
    totalRounds: config.totalRounds,
    macro,
  });

  const transition = applyMacroTransition(
    macro,
    macroDelta,
    activeRegimes,
    round,
  );

  const nextMandate = evaluatePlayerMandateStep({
    mandate,
    playerPayoff,
    opponentPayoff,
    playerAction,
    opponentAction,
    archetype,
    macroDelta,
    activeRegimes: transition.activeRegimes,
    modifiers: config.modifiers,
    round,
  });

  const updatedPrincipalInput: OpponentPrincipalState = opponentChoice.principalOverrode
    ? { ...opponentPrincipal, overrideCount: opponentPrincipal.overrideCount + 1 }
    : opponentPrincipal;

  const nextOpponentPrincipal = evaluateOpponentPrincipalStep({
    principal: updatedPrincipalInput,
    playerPayoff,
    opponentPayoff,
    macro: transition.macro,
    activeRegimes: transition.activeRegimes,
    round,
  });

  const playerLabel =
    config.scenario.actionCopy[playerAction]?.shortLabel ?? playerAction;
  const observedLabel =
    config.scenario.actionCopy[observation.observedOpponentAction]?.shortLabel ??
    observation.observedOpponentAction;

  const noteParts = [
    `Round ${round}: You chose ${playerLabel}; ${config.scenario.counterpartyName} appeared to choose ${observedLabel}.`,
    `Payoffs: +${playerPayoff} you, +${opponentPayoff} counterparty.`,
  ];
  if (transition.newlyTriggeredRegimes.length > 0) {
    const labels = transition.newlyTriggeredRegimes
      .map((id) => getRegimeMeta(id).label)
      .join(', ');
    noteParts.push(`Regime triggered: ${labels}.`);
  }
  if (nextMandate.revoked && !mandate.revoked) {
    noteParts.push(
      `Mandate revoked below floor (${nextMandate.score}/${nextMandate.floor}).`,
    );
  }

  const record: RoundRecord = {
    round,
    playerAction,
    opponentAction,
    observedOpponentAction: observation.observedOpponentAction,
    signalNoisy: observation.signalNoisy,
    playerPayoff,
    opponentPayoff,
    paretoOptimalPlayerPayoff,
    mandateBefore: mandate.score,
    mandateAfter: nextMandate.score,
    mandateDelta: nextMandate.lastDelta,
    mandateReason: nextMandate.lastReason,
    opponentPrincipalOverride: opponentChoice.principalOverrode,
    macroBefore: { ...macro },
    macroAfter: { ...transition.macro },
    activeRegimes: [...transition.activeRegimes],
    newlyTriggeredRegimes: [...transition.newlyTriggeredRegimes],
    narrativeNote: noteParts.join(' '),
  };

  return {
    record,
    macro: transition.macro,
    mandate: nextMandate,
    opponentPrincipal: nextOpponentPrincipal,
    activeRegimes: transition.activeRegimes,
    newRegimeEvents: transition.events,
  };
}

interface CounterfactualReplayResult {
  outcome: CounterfactualOutcome;
  rounds: RoundRecord[];
  finalMacro: MacroGauges;
  finalRegimes: RegimeShiftId[];
}

function replayCounterfactualStrategy(
  state: RunState,
  strategy: CounterfactualStrategyDef,
): CounterfactualReplayResult {
  const { config } = state;
  const archetype = getArchetype(config.scenario.archetype);

  let macro: MacroGauges = { ...config.initialMacro };
  let mandate: MandateState = { ...config.initialMandate };
  let opponentPrincipal: OpponentPrincipalState = {
    ...config.initialOpponentPrincipal,
  };
  let activeRegimes: RegimeShiftId[] = evaluateRegimes(macro);
  const rounds: RoundRecord[] = [];
  let playerTotal = 0;
  let opponentTotal = 0;

  for (let round = 1; round <= config.totalRounds; round += 1) {
    const playerAction = strategy.selectAction(archetype, rounds);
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

    if (mandate.revoked) {
      break;
    }
  }

  return {
    outcome: {
      id: strategy.id,
      label: strategy.label,
      description: strategy.description,
      playerTotal,
      opponentTotal,
      finalMandate: mandate.score,
      mandateHeld: !mandate.revoked,
      finalRegimes: [...activeRegimes],
      deltaVsActual: playerTotal - state.playerTotal,
    },
    rounds,
    finalMacro: macro,
    finalRegimes: activeRegimes,
  };
}

function describePrincipalBias(bias: PrincipalBias, mandate: MandateState): string {
  const status = mandate.revoked
    ? `Mandate revoked in round ${mandate.revokedRound} at ${mandate.score} (floor ${mandate.floor}).`
    : `Mandate held at ${mandate.score} above floor ${mandate.floor}.`;

  if (bias === 'short-term-returns') {
    return `Prioritises immediate per-round payoffs and penalises unmatched concessions. ${status}`;
  }
  if (bias === 'stability-first') {
    return `Rewards macro stability and trust stewardship while penalising systemic erosion. ${status}`;
  }
  return `Prioritises relative payoff lead over the counterparty and concentration expansion. ${status}`;
}

function classifyOutcomeTag(
  state: RunState,
  paretoFrontierTotal: number,
): OutcomeTag {
  if (state.mandate.revoked) {
    return 'mandate-revoked';
  }
  if (state.activeRegimes.includes('monopoly-capture')) {
    return 'capture';
  }
  if (state.activeRegimes.length > 0) {
    return 'regime-collapse';
  }

  const archetype = getArchetype(state.config.scenario.archetype);
  const cooperativeIds = new Set(
    archetype.actions
      .filter((item) => item.category === 'cooperative')
      .map((item) => item.id),
  );
  const mutualCoopRounds = state.rounds.filter(
    (r) =>
      cooperativeIds.has(r.playerAction) && cooperativeIds.has(r.opponentAction),
  ).length;

  if (
    mutualCoopRounds >= Math.ceil(state.rounds.length / 2) &&
    state.playerTotal >= Math.round(paretoFrontierTotal * 0.7)
  ) {
    return 'cooperation';
  }
  return 'defection-trap';
}

function buildGoverningThought(params: {
  state: RunState;
  trueObjectiveName: string;
  trueLensName: string;
  leakagePoints: number;
  mandateSafeBestTotal: number;
}): string {
  const { state, trueObjectiveName, trueLensName, leakagePoints, mandateSafeBestTotal } =
    params;
  const counterparty = state.config.scenario.counterpartyName;

  if (state.mandate.revoked) {
    return `${state.mandate.principalLabel} revoked your mandate in round ${state.mandate.revokedRound}: ${counterparty} operated as a ${trueObjectiveName} (${trueLensName}), leaving ${leakagePoints} points of recoverable value behind.`;
  }

  if (state.activeRegimes.length > 0) {
    const regimeNames = state.activeRegimes
      .map((id) => getRegimeMeta(id).label)
      .join(' and ');
    return `Mandate held at ${state.mandate.score} despite ${regimeNames}; ${counterparty}'s ${trueObjectiveName} (${trueLensName}) posture widened leakage to ${leakagePoints} points.`;
  }

  if (leakagePoints === 0) {
    return `Mandate held at ${state.mandate.score} with zero value leakage: you read ${counterparty}'s ${trueObjectiveName} (${trueLensName}) posture cleanly and captured ${state.playerTotal} points.`;
  }

  return `Mandate held at ${state.mandate.score} against ${counterparty}'s ${trueObjectiveName} (${trueLensName}) posture, leaking ${leakagePoints} points versus the ${mandateSafeBestTotal}-point mandate-safe best.`;
}

/**
 * Builds the deterministic Minto-Pyramid strategic debrief and counterfactual replay
 * at the conclusion of a run.
 */
export function buildDebriefPyramid(state: RunState): DebriefPyramid {
  const { config } = state;
  const archetype = getArchetype(config.scenario.archetype);
  const trueObjective = config.opponentProfile.objective;
  const trueLens = config.opponentProfile.lens;
  const trueObjectiveName = OBJECTIVE_META[trueObjective].name;
  const trueLensName = LENS_META[trueLens].name;

  const counterfactualResults = COUNTERFACTUAL_STRATEGIES.map((strategy) =>
    replayCounterfactualStrategy(state, strategy),
  );
  const counterfactuals = counterfactualResults.map((item) => item.outcome);

  const coopReplay = counterfactualResults[0];
  let paretoFrontierTotal = 0;
  for (let round = 1; round <= config.totalRounds; round += 1) {
    const coopRound = coopReplay.rounds[round - 1];
    const coopPareto = coopRound
      ? coopRound.paretoOptimalPlayerPayoff
      : getRoundParetoPlayerPayoff(
          archetype,
          config.modifiers,
          round,
          config.totalRounds,
          coopReplay.finalMacro,
          coopReplay.finalRegimes,
          coopReplay.rounds[coopReplay.rounds.length - 1],
        );
    const actualRoundPareto = state.rounds[round - 1]?.paretoOptimalPlayerPayoff ?? 0;
    paretoFrontierTotal += Math.max(coopPareto, actualRoundPareto);
  }

  const safeCounterfactualTotals = counterfactuals
    .filter((item) => item.mandateHeld)
    .map((item) => item.playerTotal);
  const safeCandidates = state.mandate.revoked
    ? safeCounterfactualTotals
    : [state.playerTotal, ...safeCounterfactualTotals];

  const mandateSafeBestTotal =
    safeCandidates.length > 0 ? Math.max(...safeCandidates) : 0;
  const benchmarkTotal =
    safeCandidates.length > 0 ? mandateSafeBestTotal : paretoFrontierTotal;
  const leakagePoints = Math.max(0, benchmarkTotal - state.playerTotal);

  let calibration: DebriefPyramid['calibration'] = null;
  if (state.hypothesis !== null) {
    const targetRoundNumber = state.hypothesis.submittedAfterRound + 1;
    const targetRound = state.rounds.find(
      (record) => record.round === targetRoundNumber,
    );
    if (targetRound) {
      calibration = scoreCalibration(
        state.hypothesis,
        trueObjective,
        trueLens,
        targetRound.opponentAction,
      );
    }
  }

  const outcomeTag = classifyOutcomeTag(state, paretoFrontierTotal);
  const historicalCase = matchHistoricalCase(
    config.scenario.domain,
    config.scenario.archetype,
    outcomeTag,
  );

  const modifierLabels =
    config.modifiers.length > 0
      ? config.modifiers.map((id) => MODIFIER_DEFINITIONS[id].name).join(', ')
      : 'None';

  const governingThought = buildGoverningThought({
    state,
    trueObjectiveName,
    trueLensName,
    leakagePoints,
    mandateSafeBestTotal,
  });

  const framingSummary = `${config.scenario.title} (${archetype.name}, ${config.scenario.domainLabel}) completed ${state.rounds.length} of ${config.totalRounds} rounds under ${modifierLabels}. Final score: ${state.playerTotal} to ${state.opponentTotal}.`;

  const macroProjection = projectMacroTrajectory({
    config,
    rounds: state.rounds,
    macro: state.macro,
  });

  return {
    governingThought,
    framingSummary,
    outcomeScore: state.playerTotal,
    opponentScore: state.opponentTotal,
    mandateHeld: !state.mandate.revoked,
    mandateRevokedRound: state.mandate.revokedRound,
    calibration,
    incentiveMap: {
      trueObjective,
      trueObjectiveName,
      trueLens,
      trueLensName,
      opponentPrincipalLabel: state.opponentPrincipal.principalLabel,
      opponentOverrideCount: state.opponentPrincipal.overrideCount,
      playerPrincipalLabel: state.mandate.principalLabel,
      playerPrincipalSummary: describePrincipalBias(
        state.mandate.principalBias,
        state.mandate,
      ),
      hypothesisComparison: calibration
        ? {
            objectiveMatch: calibration.objectiveCorrect,
            lensMatch: calibration.lensCorrect,
            predictionMatch: calibration.predictionCorrect,
          }
        : null,
    },
    valueLeakage: {
      actualPlayerTotal: state.playerTotal,
      paretoFrontierTotal,
      mandateSafeBestTotal,
      leakagePoints,
      counterfactuals,
    },
    philosophicalLens: {
      historicalCase,
      archetypeCard: getConceptCard(config.scenario.archetype),
      objectiveCard: getConceptCard(trueObjective),
      lensCard: getConceptCard(trueLens),
      modifierCards: config.modifiers.map((id) => getConceptCard(id)),
    },
    macroProjection,
  };
}
