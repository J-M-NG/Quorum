import { getScenarioById, SCENARIOS } from '../content';
import { getArchetype } from './archetypes';
import { buildDebriefPyramid, resolveRoundStep } from './debriefPyramid';
import { createInitialDiligence, executeDiligence } from './diligence';
import { evaluateRegimes } from './macroState';
import { deriveRng } from './prng';
import type {
  ActionId,
  DiligenceKind,
  LensId,
  MacroGauges,
  MandateState,
  MidRunHypothesis,
  ModifierId,
  ObjectiveId,
  OpponentPrincipalState,
  RunConfig,
  RunState,
} from './types';

export interface CreateRunOptions {
  isDailySeed?: boolean;
  scenarioId?: string;
}

const ALL_MODIFIERS: readonly ModifierId[] = [
  'noisy-signals',
  'asymmetric-stakes',
  'reputation-spillover',
  'shadow-of-the-future',
  'exit-option',
  'third-party-audit',
  'capital-lock-in',
  'winner-takes-most',
];

const ALL_OBJECTIVES: readonly ObjectiveId[] = [
  'utilitarian',
  'realist',
  'deontologist',
  'reciprocator',
  'rawlsian',
  'egoist',
  'virtue-steward',
  'opportunist',
];

const ALL_LENSES: readonly LensId[] = [
  'quarterly-board',
  'loss-aversion',
  'regulatory-capture',
  'overconfidence',
  'institutional-inertia',
];

const TOTAL_ROUNDS = 6;
const CHECKPOINT_AFTER_ROUND = 3;
const INITIAL_MANDATE_SCORE = 68;
const INITIAL_MANDATE_FLOOR = 35;
const OPPONENT_PRESSURE_THRESHOLD = 65;
const MAX_SCENARIO_SEED_SEARCH_ATTEMPTS = 5000;

/**
 * Finds the first deterministic QRM-S-<n> seed starting at startNonce whose
 * scenario stream resolves to the requested scenarioId.
 */
export function findSeedForScenario(scenarioId: string, startNonce = 1): string {
  if (!getScenarioById(scenarioId)) {
    throw new Error(`Unknown scenarioId "${scenarioId}".`);
  }

  const baseNonce = Number.isFinite(startNonce)
    ? Math.max(1, Math.floor(startNonce))
    : 1;

  for (let offset = 0; offset < MAX_SCENARIO_SEED_SEARCH_ATTEMPTS; offset += 1) {
    const candidate = `QRM-S-${baseNonce + offset}`;
    if (deriveRng(candidate, 'scenario').pick(SCENARIOS).id === scenarioId) {
      return candidate;
    }
  }

  throw new Error(
    `Unable to find deterministic seed for scenarioId "${scenarioId}" within ${MAX_SCENARIO_SEED_SEARCH_ATTEMPTS} attempts.`,
  );
}

/**
 * Deterministically initialises a complete RunState from a seed string.
 */
export function createRunFromSeed(
  seed: string,
  options?: CreateRunOptions,
): RunState {
  const normalizedSeed = seed.trim();
  if (normalizedSeed.length === 0) {
    throw new Error('Cannot create a run from an empty seed.');
  }

  const scenarioRng = deriveRng(normalizedSeed, 'scenario');
  const modifiersRng = deriveRng(normalizedSeed, 'modifiers');
  const opponentRng = deriveRng(normalizedSeed, 'opponent');
  const macroRng = deriveRng(normalizedSeed, 'macro');

  const scenario = options?.scenarioId
    ? (() => {
        const matched = getScenarioById(options.scenarioId);
        if (!matched) {
          throw new Error(`Unknown scenarioId "${options.scenarioId}".`);
        }
        return matched;
      })()
    : scenarioRng.pick(SCENARIOS);

  const modifierCount = modifiersRng.nextInt(1, 2);
  const modifiers = modifiersRng.pickDistinct(ALL_MODIFIERS, modifierCount);

  const objective = opponentRng.pick(ALL_OBJECTIVES);
  const lens = opponentRng.pick(ALL_LENSES);
  const initialPressure = opponentRng.nextInt(42, 54);

  const initialMacro: MacroGauges = {
    trust: macroRng.nextInt(56, 68),
    stability: macroRng.nextInt(58, 70),
    concentration: macroRng.nextInt(32, 46),
  };

  const initialMandate: MandateState = {
    score: INITIAL_MANDATE_SCORE,
    floor: INITIAL_MANDATE_FLOOR,
    principalLabel: scenario.playerPrincipalLabel,
    principalBias: scenario.playerPrincipalBias,
    revoked: false,
    revokedRound: null,
    lastDelta: 0,
    lastReason: 'Initial mandate established.',
  };

  const initialOpponentPrincipal: OpponentPrincipalState = {
    pressure: initialPressure,
    pressureThreshold: OPPONENT_PRESSURE_THRESHOLD,
    principalLabel: scenario.opponentPrincipalLabel,
    overrideActive: initialPressure >= OPPONENT_PRESSURE_THRESHOLD,
    overrideCount: 0,
  };

  const config: RunConfig = {
    seed: normalizedSeed,
    isDailySeed: options?.isDailySeed ?? false,
    totalRounds: TOTAL_ROUNDS,
    checkpointAfterRound: CHECKPOINT_AFTER_ROUND,
    scenario,
    modifiers,
    opponentProfile: {
      objective,
      lens,
      initialPressure,
      pressureThreshold: OPPONENT_PRESSURE_THRESHOLD,
    },
    initialMacro,
    initialMandate,
    initialOpponentPrincipal,
  };

  return {
    config,
    phase: 'briefing',
    currentRound: 1,
    playerTotal: 0,
    opponentTotal: 0,
    mandate: { ...initialMandate },
    opponentPrincipal: { ...initialOpponentPrincipal },
    macro: { ...initialMacro },
    activeRegimes: evaluateRegimes(initialMacro),
    regimeEvents: [],
    diligence: createInitialDiligence(),
    rounds: [],
    hypothesis: null,
    debrief: null,
  };
}

/**
 * Transitions a newly seeded run from briefing into active round play.
 */
export function startPlay(state: RunState): RunState {
  if (state.phase !== 'briefing') {
    throw new Error(`Cannot start play from phase "${state.phase}".`);
  }
  return {
    ...state,
    phase: 'playing',
  };
}

/**
 * Spends one diligence token (max 2, no duplicates) during active pre-debrief phases.
 */
export function spendDiligence(state: RunState, kind: DiligenceKind): RunState {
  if (state.phase === 'debrief') {
    throw new Error('Cannot spend diligence tokens once the run is in debrief.');
  }
  const rng = deriveRng(state.config.seed, `diligence:${kind}`);
  const { diligence } = executeDiligence({ state, kind, rng });
  return {
    ...state,
    diligence,
  };
}

/**
 * Advances the simulation by one round for the given player action and resolves
 * mandate revocation, mid-run checkpoint entry, or final debrief generation.
 */
export function stepRound(state: RunState, playerAction: ActionId): RunState {
  if (state.phase !== 'playing') {
    throw new Error(`Cannot play a round during phase "${state.phase}".`);
  }
  if (state.mandate.revoked) {
    throw new Error('Cannot play a round after mandate revocation.');
  }
  if (state.currentRound > state.config.totalRounds) {
    throw new Error('All configured rounds have already been completed.');
  }

  const round = state.currentRound;
  const step = resolveRoundStep({
    config: state.config,
    round,
    playerAction,
    macro: state.macro,
    mandate: state.mandate,
    opponentPrincipal: state.opponentPrincipal,
    activeRegimes: state.activeRegimes,
    rounds: state.rounds,
  });

  const nextStateBase: RunState = {
    ...state,
    playerTotal: state.playerTotal + step.record.playerPayoff,
    opponentTotal: state.opponentTotal + step.record.opponentPayoff,
    mandate: step.mandate,
    opponentPrincipal: step.opponentPrincipal,
    macro: step.macro,
    activeRegimes: step.activeRegimes,
    regimeEvents: [...state.regimeEvents, ...step.newRegimeEvents],
    rounds: [...state.rounds, step.record],
  };

  if (step.mandate.revoked) {
    return {
      ...nextStateBase,
      phase: 'debrief',
      debrief: buildDebriefPyramid(nextStateBase),
    };
  }

  if (
    round === state.config.checkpointAfterRound &&
    state.hypothesis === null
  ) {
    return {
      ...nextStateBase,
      phase: 'checkpoint',
    };
  }

  if (round >= state.config.totalRounds) {
    return {
      ...nextStateBase,
      phase: 'debrief',
      debrief: buildDebriefPyramid(nextStateBase),
    };
  }

  return {
    ...nextStateBase,
    phase: 'playing',
    currentRound: round + 1,
  };
}

/**
 * Records the player's mid-run hypothesis at the checkpoint and resumes play.
 */
export function submitCheckpoint(
  state: RunState,
  hypothesis: MidRunHypothesis,
): RunState {
  if (state.phase !== 'checkpoint') {
    throw new Error(`Cannot submit checkpoint during phase "${state.phase}".`);
  }

  const archetype = getArchetype(state.config.scenario.archetype);
  if (!archetype.actions.some((item) => item.id === hypothesis.predictedNextMove)) {
    throw new Error(
      `Invalid predictedNextMove "${hypothesis.predictedNextMove}" for archetype "${archetype.id}".`,
    );
  }
  if (
    hypothesis.confidence !== 50 &&
    hypothesis.confidence !== 75 &&
    hypothesis.confidence !== 90
  ) {
    throw new Error(
      `Invalid confidence level "${String(hypothesis.confidence)}". Expected 50, 75, or 90.`,
    );
  }

  const recordedHypothesis: MidRunHypothesis = {
    ...hypothesis,
    submittedAfterRound: state.rounds.length,
  };

  const nextStateBase: RunState = {
    ...state,
    hypothesis: recordedHypothesis,
  };

  if (state.rounds.length >= state.config.totalRounds) {
    return {
      ...nextStateBase,
      phase: 'debrief',
      debrief: buildDebriefPyramid(nextStateBase),
    };
  }

  return {
    ...nextStateBase,
    phase: 'playing',
    currentRound: state.rounds.length + 1,
  };
}
