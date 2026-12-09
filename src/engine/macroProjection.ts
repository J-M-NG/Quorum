import { getArchetype } from './archetypes';
import {
  clampGauge,
  classifyActionId,
  evaluateRegimes,
  getRegimeMeta,
  getRegimePayoffAdjustment,
} from './macroState';
import { applyModifierMacroDelta, applyModifierPayoffs } from './modifiers';
import type {
  ActionId,
  ArchetypeActionMeta,
  ArchetypeDefinition,
  MacroDelta,
  MacroEquilibriumLabel,
  MacroGauges,
  MacroProjectionPoint,
  MacroProjectionResult,
  MacroTippingEvent,
  ModifierId,
  PayoffPair,
  RegimeShiftId,
  RoundRecord,
  RunConfig,
} from './types';

export interface MacroProjectionOverrides {
  coopPayoffShift?: number;
  defectPayoffShift?: number;
  trustDriftPerCycle?: number;
  stabilityDriftPerCycle?: number;
  concentrationDriftPerCycle?: number;
  concentrationCeiling?: number;
}

export interface ProjectMacroInput {
  config: RunConfig;
  rounds: RoundRecord[];
  macro: MacroGauges;
  cycles?: number;
  overrides?: MacroProjectionOverrides;
}

const DEFAULT_CYCLES = 50;
const MID_HORIZON_ROUND = 3;
const MID_HORIZON_TOTAL_ROUNDS = 6;
const REPLICATOR_STEP_RATE = 0.08;
const MACRO_CYCLE_SCALE = 0.14;

const REGIME_ORDER: readonly RegimeShiftId[] = [
  'trust-collapse',
  'systemic-fragility',
  'monopoly-capture',
];

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return min;
  }
  return Math.max(min, Math.min(max, value));
}

function normalizeZero(value: number): number {
  return value === 0 ? 0 : value;
}

function roundTo1(value: number): number {
  return normalizeZero(Math.round(value * 10) / 10);
}

function roundTo4(value: number): number {
  return normalizeZero(Math.round(value * 10000) / 10000);
}

function finiteOrZero(value: number | undefined): number {
  return value !== undefined && Number.isFinite(value) ? value : 0;
}

function getActionCategory(
  archetype: ArchetypeDefinition,
  actionId: ActionId,
): ArchetypeActionMeta['category'] {
  const matched = archetype.actions.find((action) => action.id === actionId);
  if (matched) {
    return matched.category;
  }
  return classifyActionId(actionId);
}

function categoryToCoopScore(category: ArchetypeActionMeta['category']): number {
  if (category === 'cooperative') {
    return 1;
  }
  if (category === 'mixed') {
    return 0.5;
  }
  return 0;
}

function computeInitialCoopShare(
  archetype: ArchetypeDefinition,
  rounds: RoundRecord[],
): number {
  if (rounds.length === 0) {
    return 0.5;
  }

  let totalScore = 0;
  for (const record of rounds) {
    totalScore += categoryToCoopScore(
      getActionCategory(archetype, record.playerAction),
    );
    totalScore += categoryToCoopScore(
      getActionCategory(archetype, record.opponentAction),
    );
  }

  const average = totalScore / (rounds.length * 2);
  return roundTo4(clamp(average, 0.15, 0.85));
}

function selectPrimaryActions(archetype: ArchetypeDefinition): {
  coopAction: ActionId;
  defectAction: ActionId;
} {
  const coopMeta = archetype.actions.find(
    (action) => action.category === 'cooperative',
  );
  const defectMeta = archetype.actions.find(
    (action) => action.category === 'defective',
  );

  if (!coopMeta || !defectMeta) {
    throw new Error(
      `Archetype "${archetype.id}" must define both cooperative and defective actions.`,
    );
  }

  return {
    coopAction: coopMeta.id,
    defectAction: defectMeta.id,
  };
}

function computeEffectivePayoff(params: {
  archetype: ArchetypeDefinition;
  playerAction: ActionId;
  opponentAction: ActionId;
  coopAction: ActionId;
  modifiers: readonly ModifierId[];
  macro: MacroGauges;
  activeRegimes: RegimeShiftId[];
  coopPayoffShift: number;
  defectPayoffShift: number;
}): PayoffPair {
  const {
    archetype,
    playerAction,
    opponentAction,
    coopAction,
    modifiers,
    macro,
    activeRegimes,
    coopPayoffShift,
    defectPayoffShift,
  } = params;

  const modified = applyModifierPayoffs({
    playerAction,
    opponentAction,
    archetype,
    modifiers,
    round: MID_HORIZON_ROUND,
    totalRounds: MID_HORIZON_TOTAL_ROUNDS,
    macro,
  });

  const regimeAdj = getRegimePayoffAdjustment(
    activeRegimes,
    playerAction,
    opponentAction,
    archetype.id,
  );

  const playerShift =
    playerAction === coopAction ? coopPayoffShift : defectPayoffShift;
  const opponentShift =
    opponentAction === coopAction ? coopPayoffShift : defectPayoffShift;

  return {
    player: modified.player + regimeAdj.player + playerShift,
    opponent: modified.opponent + regimeAdj.opponent + opponentShift,
  };
}

function computeModifiedMacroImpact(params: {
  archetype: ArchetypeDefinition;
  playerAction: ActionId;
  opponentAction: ActionId;
  modifiers: readonly ModifierId[];
  macro: MacroGauges;
}): MacroDelta {
  const { archetype, playerAction, opponentAction, modifiers, macro } = params;
  const baseDelta = archetype.macroImpact(playerAction, opponentAction);
  return applyModifierMacroDelta({
    baseDelta,
    modifiers,
    playerAction,
    opponentAction,
    archetype,
    round: MID_HORIZON_ROUND,
    totalRounds: MID_HORIZON_TOTAL_ROUNDS,
    macro,
  });
}

function classifyEquilibrium(
  finalPoint: MacroProjectionPoint,
): MacroEquilibriumLabel {
  if (finalPoint.concentration >= 75) {
    return 'Captured concentration';
  }
  if (
    finalPoint.coopShare >= 0.68 &&
    finalPoint.trust >= 50 &&
    finalPoint.stability >= 50
  ) {
    return 'Cooperative lock-in';
  }
  if (
    finalPoint.coopShare <= 0.32 ||
    finalPoint.trust < 30 ||
    finalPoint.stability < 30
  ) {
    return 'Defection cascade';
  }
  return 'Fragile mixed balance';
}

function synthesiseSummary(
  archetypeName: string,
  cycles: number,
  finalPoint: MacroProjectionPoint,
  equilibriumLabel: MacroEquilibriumLabel,
): string {
  const cycleUnit = cycles === 1 ? 'cycle' : 'cycles';
  const coopPct = Math.round(finalPoint.coopShare * 100);

  if (equilibriumLabel === 'Captured concentration') {
    return `Over ${cycles} ${cycleUnit} in ${archetypeName}, concentration reaches ${finalPoint.concentration}, locking the system into captured concentration at ${coopPct}% cooperative share.`;
  }
  if (equilibriumLabel === 'Cooperative lock-in') {
    return `Over ${cycles} ${cycleUnit} in ${archetypeName}, strategic behaviour settles into cooperative lock-in at ${coopPct}% share, with trust at ${finalPoint.trust} and stability at ${finalPoint.stability}.`;
  }
  if (equilibriumLabel === 'Defection cascade') {
    return `Over ${cycles} ${cycleUnit} in ${archetypeName}, a defection cascade settles at ${coopPct}% cooperative share, with trust at ${finalPoint.trust} and stability at ${finalPoint.stability}.`;
  }
  return `Over ${cycles} ${cycleUnit} in ${archetypeName}, the system holds a fragile mixed balance at ${coopPct}% cooperative share, with trust at ${finalPoint.trust} and stability at ${finalPoint.stability}.`;
}

/**
 * Projects a deterministic multi-cycle replicator-dynamics trajectory across
 * cooperation share, macro gauges, and regime tipping points.
 */
export function projectMacroTrajectory(
  input: ProjectMacroInput,
): MacroProjectionResult {
  const { config, rounds, macro, overrides = {} } = input;
  const rawCycles = input.cycles ?? DEFAULT_CYCLES;
  const cycles = Number.isFinite(rawCycles)
    ? Math.max(0, Math.floor(rawCycles))
    : DEFAULT_CYCLES;

  const archetype = getArchetype(config.scenario.archetype);
  const { coopAction, defectAction } = selectPrimaryActions(archetype);

  const coopPayoffShift = finiteOrZero(overrides.coopPayoffShift);
  const defectPayoffShift = finiteOrZero(overrides.defectPayoffShift);
  const trustDrift = finiteOrZero(overrides.trustDriftPerCycle);
  const stabilityDrift = finiteOrZero(overrides.stabilityDriftPerCycle);
  const concentrationDrift = finiteOrZero(overrides.concentrationDriftPerCycle);
  const hasConcentrationCeiling =
    overrides.concentrationCeiling !== undefined &&
    Number.isFinite(overrides.concentrationCeiling);
  const concentrationCeiling = hasConcentrationCeiling
    ? clampGauge(overrides.concentrationCeiling as number)
    : 100;

  let currentCoopShare = computeInitialCoopShare(archetype, rounds);
  let currentMacro: MacroGauges = {
    trust: roundTo1(clampGauge(macro.trust)),
    stability: roundTo1(clampGauge(macro.stability)),
    concentration: roundTo1(clampGauge(macro.concentration)),
  };
  let prevRegimes = evaluateRegimes(currentMacro);

  const points: MacroProjectionPoint[] = [
    {
      cycle: 0,
      coopShare: currentCoopShare,
      trust: currentMacro.trust,
      stability: currentMacro.stability,
      concentration: currentMacro.concentration,
      activeRegimes: [...prevRegimes],
    },
  ];

  const tippingEvents: MacroTippingEvent[] = [];

  for (let cycle = 1; cycle <= cycles; cycle += 1) {
    const activeRegimes = evaluateRegimes(currentMacro);

    const effCC = computeEffectivePayoff({
      archetype,
      playerAction: coopAction,
      opponentAction: coopAction,
      coopAction,
      modifiers: config.modifiers,
      macro: currentMacro,
      activeRegimes,
      coopPayoffShift,
      defectPayoffShift,
    });
    const effCD = computeEffectivePayoff({
      archetype,
      playerAction: coopAction,
      opponentAction: defectAction,
      coopAction,
      modifiers: config.modifiers,
      macro: currentMacro,
      activeRegimes,
      coopPayoffShift,
      defectPayoffShift,
    });
    const effDC = computeEffectivePayoff({
      archetype,
      playerAction: defectAction,
      opponentAction: coopAction,
      coopAction,
      modifiers: config.modifiers,
      macro: currentMacro,
      activeRegimes,
      coopPayoffShift,
      defectPayoffShift,
    });
    const effDD = computeEffectivePayoff({
      archetype,
      playerAction: defectAction,
      opponentAction: defectAction,
      coopAction,
      modifiers: config.modifiers,
      macro: currentMacro,
      activeRegimes,
      coopPayoffShift,
      defectPayoffShift,
    });

    const p = currentCoopShare;
    const fC = p * effCC.player + (1 - p) * effCD.player;
    const fD = p * effDC.player + (1 - p) * effDD.player;
    const fBar = p * fC + (1 - p) * fD;
    const pNext = roundTo4(
      clamp(
        p +
          (REPLICATOR_STEP_RATE * p * (1 - p) * (fC - fD)) /
            Math.max(1, Math.abs(fBar) + 2),
        0.02,
        0.98,
      ),
    );

    const pCC = pNext * pNext;
    const pMixed = 2 * pNext * (1 - pNext);
    const pDD = (1 - pNext) * (1 - pNext);

    const impactCC = computeModifiedMacroImpact({
      archetype,
      playerAction: coopAction,
      opponentAction: coopAction,
      modifiers: config.modifiers,
      macro: currentMacro,
    });
    const impactCD = computeModifiedMacroImpact({
      archetype,
      playerAction: coopAction,
      opponentAction: defectAction,
      modifiers: config.modifiers,
      macro: currentMacro,
    });
    const impactDD = computeModifiedMacroImpact({
      archetype,
      playerAction: defectAction,
      opponentAction: defectAction,
      modifiers: config.modifiers,
      macro: currentMacro,
    });

    let trustDelta =
      (pCC * impactCC.trust +
        pMixed * impactCD.trust +
        pDD * impactDD.trust) *
      MACRO_CYCLE_SCALE;
    let stabilityDelta =
      (pCC * impactCC.stability +
        pMixed * impactCD.stability +
        pDD * impactDD.stability) *
      MACRO_CYCLE_SCALE;
    const concentrationDelta =
      (pCC * impactCC.concentration +
        pMixed * impactCD.concentration +
        pDD * impactDD.concentration) *
      MACRO_CYCLE_SCALE;

    if (currentMacro.concentration >= 75) {
      stabilityDelta -= 0.5;
    }
    if (currentMacro.trust < 30 && trustDelta > 0) {
      trustDelta *= 0.5;
    }

    trustDelta += trustDrift;
    stabilityDelta += stabilityDrift;
    const totalConcentrationDelta = concentrationDelta + concentrationDrift;

    const nextTrust = roundTo1(clampGauge(currentMacro.trust + trustDelta));
    const nextStability = roundTo1(
      clampGauge(currentMacro.stability + stabilityDelta),
    );
    const clampedConcentration = clampGauge(
      currentMacro.concentration + totalConcentrationDelta,
    );
    const nextConcentration = roundTo1(
      hasConcentrationCeiling
        ? Math.min(clampedConcentration, concentrationCeiling)
        : clampedConcentration,
    );

    const nextMacro: MacroGauges = {
      trust: nextTrust,
      stability: nextStability,
      concentration: nextConcentration,
    };

    const nextRegimes = evaluateRegimes(nextMacro);

    for (const regime of REGIME_ORDER) {
      const wasActive = prevRegimes.includes(regime);
      const isActive = nextRegimes.includes(regime);
      if (!wasActive && isActive) {
        tippingEvents.push({
          regime,
          label: getRegimeMeta(regime).label,
          cycle,
          direction: 'triggered',
        });
      } else if (wasActive && !isActive) {
        tippingEvents.push({
          regime,
          label: getRegimeMeta(regime).label,
          cycle,
          direction: 'recovered',
        });
      }
    }

    currentCoopShare = pNext;
    currentMacro = nextMacro;
    prevRegimes = nextRegimes;

    points.push({
      cycle,
      coopShare: currentCoopShare,
      trust: currentMacro.trust,
      stability: currentMacro.stability,
      concentration: currentMacro.concentration,
      activeRegimes: [...nextRegimes],
    });
  }

  const finalPoint = points[points.length - 1];
  const equilibriumLabel = classifyEquilibrium(finalPoint);
  const summary = synthesiseSummary(
    archetype.name,
    cycles,
    finalPoint,
    equilibriumLabel,
  );

  return {
    cycles,
    points,
    finalPoint,
    equilibriumLabel,
    tippingEvents,
    summary,
  };
}
