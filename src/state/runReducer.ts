import {
  advanceEditorialChapter1,
  advanceEditorialChapter2,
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
  PrincipleCommitment,
  PrincipleId,
  RunState,
} from '../engine';

export type AppView = 'intro' | 'play' | 'notebook' | 'guide';

export interface AppState {
  view: AppView;
  run: RunState;
  commitment: PrincipleCommitment | null;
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
  | { type: 'RESTART_SEED'; seed?: string; isDailySeed?: boolean; scenarioId?: string }
  | { type: 'COMMIT_CHAPTER_1'; action: ActionId; principleId: PrincipleId; marginNote: string }
  | { type: 'COMMIT_CHAPTER_2'; action: ActionId; socraticStance: 'held' | 'revised'; marginNote?: string };

/**
 * Builds the initial application state for a given seed.
 */
export function createInitialAppState(
  seed: string,
  isDailySeed: boolean,
  initialView: AppView = 'play',
): AppState {
  return {
    view: initialView,
    run: createRunFromSeed(seed, { isDailySeed }),
    commitment: null,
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
        commitment: null,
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
        commitment: null,
      };
    }

    case 'COMMIT_CHAPTER_1':
      if (state.run.phase !== 'briefing' && state.run.phase !== 'playing') {
        return state;
      }
      return {
        ...state,
        run: advanceEditorialChapter1(state.run, action.action),
        commitment: {
          principleId: action.principleId,
          openingAction: action.action,
          socraticStance: null,
          decisiveAction: null,
          marginNote: action.marginNote.trim(),
        },
      };

    case 'COMMIT_CHAPTER_2': {
      if (state.run.phase === 'debrief' || state.run.phase === 'encore') {
        return state;
      }
      const nextCommitment: PrincipleCommitment | null = state.commitment
        ? {
            ...state.commitment,
            socraticStance: action.socraticStance,
            decisiveAction: action.action,
            marginNote:
              action.marginNote !== undefined
                ? action.marginNote.trim()
                : state.commitment.marginNote,
          }
        : null;
      return {
        ...state,
        run: advanceEditorialChapter2(state.run, action.action),
        commitment: nextCommitment,
      };
    }
  }
}
