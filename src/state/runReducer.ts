import {
  canUseDiligence,
  createRunFromSeed,
  spendDiligence,
  startPlay,
  stepRound,
  submitCheckpoint,
} from '../engine';
import type {
  ActionId,
  DiligenceKind,
  MidRunHypothesis,
  RunState,
} from '../engine';

export type AppView = 'play' | 'notebook' | 'guide';

export interface AppState {
  view: AppView;
  run: RunState;
}

export type RunAction =
  | { type: 'SET_VIEW'; view: AppView }
  | { type: 'LOAD_SEED'; seed: string; isDailySeed?: boolean; scenarioId?: string }
  | { type: 'START_PLAY' }
  | { type: 'USE_DILIGENCE'; kind: DiligenceKind }
  | { type: 'PLAY_ROUND'; action: ActionId }
  | { type: 'SUBMIT_CHECKPOINT'; hypothesis: MidRunHypothesis }
  | { type: 'ENTER_ENCORE' }
  | { type: 'RETURN_TO_DEBRIEF' }
  | { type: 'RESTART_SEED'; seed?: string; isDailySeed?: boolean; scenarioId?: string };

/**
 * Builds the initial application state for a given seed.
 */
export function createInitialAppState(
  seed: string,
  isDailySeed: boolean,
): AppState {
  return {
    view: 'play',
    run: createRunFromSeed(seed, { isDailySeed }),
  };
}

/**
 * Pure state reducer driving view navigation and simulation transitions.
 */
export function appReducer(state: AppState, action: RunAction): AppState {
  switch (action.type) {
    case 'SET_VIEW':
      return {
        ...state,
        view: action.view,
      };

    case 'LOAD_SEED':
      return {
        view: 'play',
        run: createRunFromSeed(action.seed, {
          isDailySeed: action.isDailySeed ?? false,
          scenarioId: action.scenarioId,
        }),
      };

    case 'START_PLAY':
      if (state.run.phase !== 'briefing') {
        return state;
      }
      return {
        ...state,
        run: startPlay(state.run),
      };

    case 'USE_DILIGENCE':
      if (
        state.run.phase === 'debrief' ||
        state.run.phase === 'encore' ||
        !canUseDiligence(state.run, action.kind)
      ) {
        return state;
      }
      return {
        ...state,
        run: spendDiligence(state.run, action.kind),
      };

    case 'PLAY_ROUND':
      if (state.run.phase !== 'playing') {
        return state;
      }
      return {
        ...state,
        run: stepRound(state.run, action.action),
      };

    case 'SUBMIT_CHECKPOINT':
      if (state.run.phase !== 'checkpoint') {
        return state;
      }
      return {
        ...state,
        run: submitCheckpoint(state.run, action.hypothesis),
      };

    case 'ENTER_ENCORE':
      if (state.run.phase !== 'debrief') {
        return state;
      }
      return {
        ...state,
        run: {
          ...state.run,
          phase: 'encore',
        },
      };

    case 'RETURN_TO_DEBRIEF':
      if (state.run.phase !== 'encore') {
        return state;
      }
      return {
        ...state,
        run: {
          ...state.run,
          phase: 'debrief',
        },
      };

    case 'RESTART_SEED': {
      const nextSeed = action.seed ?? state.run.config.seed;
      const nextDaily =
        action.seed !== undefined
          ? (action.isDailySeed ?? false)
          : (action.isDailySeed ?? state.run.config.isDailySeed);
      const nextScenarioId =
        action.seed !== undefined
          ? action.scenarioId
          : (action.scenarioId ?? state.run.config.scenario.id);

      return {
        view: 'play',
        run: createRunFromSeed(nextSeed, {
          isDailySeed: nextDaily,
          scenarioId: nextScenarioId,
        }),
      };
    }
  }
}
