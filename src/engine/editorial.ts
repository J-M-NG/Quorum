import { getPhilosopher } from '../content/philosophers';
import { startPlay, stepRound, submitCheckpoint } from './simulation';
import type {
  ActionId,
  ArchetypeDefinition,
  EditorialConsistencyResult,
  ObjectiveId,
  PhilosopherId,
  PrincipleCommitment,
  PrincipleDefinition,
  PrincipleId,
  RunState,
} from './types';

export const PRINCIPLE_DEFINITIONS: Record<PrincipleId, PrincipleDefinition> = {
  'duty-before-outcome': {
    id: 'duty-before-outcome',
    label: 'Duty before outcome',
    philosopherId: 'kant',
    tradition: 'Deontological Ethics',
    maxim:
      'Stick to rules that apply to everyone, and do not treat people as tools for quick gain.',
    testQuestion:
      'Would this choice still hold up if everyone followed the same rule?',
    alignedCategories: ['cooperative'],
  },
  'greatest-shared-good': {
    id: 'greatest-shared-good',
    label: 'Greatest shared good',
    philosopherId: 'mill',
    tradition: 'Classical Utilitarianism',
    maxim:
      'Back the choice that brings the biggest lasting gain for everyone affected.',
    testQuestion:
      'Does this move grow the shared pie over time, or just take from one side to pay the other?',
    alignedCategories: ['cooperative', 'mixed'],
  },
  'protect-the-vulnerable': {
    id: 'protect-the-vulnerable',
    label: 'Protect the vulnerable',
    philosopherId: 'rawls',
    tradition: 'Justice as Fairness',
    maxim:
      'Protect the worst-off side first, and reject deals that leave exposed people below a fair floor.',
    testQuestion:
      'Would you still back this deal if you did not know which side of the table you would sit on?',
    alignedCategories: ['cooperative', 'mixed'],
  },
  'practical-prudence': {
    id: 'practical-prudence',
    label: 'Practical prudence',
    philosopherId: 'machiavelli',
    tradition: 'Political Realism',
    maxim:
      'Protect your own survival and real leverage before giving ground on your own.',
    testQuestion:
      'Does this move protect your position against a tough rival, or leave your mandate exposed?',
    alignedCategories: ['mixed', 'defective'],
  },
  'relational-harmony': {
    id: 'relational-harmony',
    label: 'Relational harmony',
    philosopherId: 'confucius',
    tradition: 'Confucian Role Ethics',
    maxim:
      'Keep trust and shared obligations intact so long-term partnerships can hold.',
    testQuestion:
      'Does this choice build mutual trust and honour what you owe to partners and bosses?',
    alignedCategories: ['cooperative', 'mixed'],
  },
  'institutional-responsibility': {
    id: 'institutional-responsibility',
    label: 'Institutional responsibility',
    philosopherId: 'arendt',
    tradition: 'Civic Republicanism & Responsibility',
    maxim:
      'Use your own public judgement instead of hiding behind a narrow brief or routine rules.',
    testQuestion:
      'Could you stand up in public and defend this choice as your own considered call?',
    alignedCategories: ['cooperative'],
  },
};

export const PRINCIPLE_LIST: PrincipleDefinition[] = [
  PRINCIPLE_DEFINITIONS['duty-before-outcome'],
  PRINCIPLE_DEFINITIONS['greatest-shared-good'],
  PRINCIPLE_DEFINITIONS['protect-the-vulnerable'],
  PRINCIPLE_DEFINITIONS['practical-prudence'],
  PRINCIPLE_DEFINITIONS['relational-harmony'],
  PRINCIPLE_DEFINITIONS['institutional-responsibility'],
];

export const OBJECTIVE_TO_PHILOSOPHER: Record<ObjectiveId, PhilosopherId> = {
  utilitarian: 'mill',
  realist: 'machiavelli',
  deontologist: 'kant',
  reciprocator: 'confucius',
  rawlsian: 'rawls',
  egoist: 'machiavelli',
  'virtue-steward': 'aristotle',
  opportunist: 'zhuangzi',
};

function isActionAlignedWithPrinciple(
  actionId: ActionId,
  principle: PrincipleDefinition,
  archetype: ArchetypeDefinition,
): boolean {
  const meta = archetype.actions.find((item) => item.id === actionId);
  if (!meta) {
    throw new Error(
      `Invalid action "${actionId}" for archetype "${archetype.id}".`,
    );
  }
  return principle.alignedCategories.includes(meta.category);
}

/**
 * Evaluates whether the player's opening and decisive editorial choices match
 * their stated philosophical principle and Socratic stance.
 */
export function evaluateEditorialConsistency(
  commitment: PrincipleCommitment,
  archetype: ArchetypeDefinition,
): EditorialConsistencyResult {
  const principle = PRINCIPLE_DEFINITIONS[commitment.principleId];
  if (!principle) {
    throw new Error(`Unknown principle id: "${String(commitment.principleId)}"`);
  }
  const philosopher = getPhilosopher(principle.philosopherId);

  const openingAligned = isActionAlignedWithPrinciple(
    commitment.openingAction,
    principle,
    archetype,
  );
  const hasDecisiveAction = commitment.decisiveAction !== null;
  const decisiveAligned =
    hasDecisiveAction && commitment.decisiveAction !== null
      ? isActionAlignedWithPrinciple(
          commitment.decisiveAction,
          principle,
          archetype,
        )
      : false;

  const totalChapters = hasDecisiveAction ? 2 : 1;
  const alignedChapters =
    (openingAligned ? 1 : 0) + (hasDecisiveAction && decisiveAligned ? 1 : 0);
  const consistencyPct = Math.round((alignedChapters / totalChapters) * 100);

  let verdict: EditorialConsistencyResult['verdict'];
  if (consistencyPct === 100 && commitment.socraticStance !== 'revised') {
    verdict = 'Steadfast';
  } else if (commitment.socraticStance === 'revised' || consistencyPct === 50) {
    verdict = 'Pragmatic shift';
  } else {
    verdict = 'Principled tension';
  }

  let commentary: string;
  if (verdict === 'Steadfast') {
    commentary = `Your choices matched ${principle.label} (${philosopher.name}) in ${alignedChapters} of ${totalChapters} ${totalChapters === 1 ? 'chapter' : 'chapters'}. You held your line under pressure.`;
  } else if (verdict === 'Pragmatic shift') {
    commentary =
      commitment.socraticStance === 'revised'
        ? `After the challenge, you changed your stance on ${principle.label} (${philosopher.name}), matching your opening rule in ${alignedChapters} of ${totalChapters} ${totalChapters === 1 ? 'chapter' : 'chapters'}.`
        : `Your choices matched ${principle.label} (${philosopher.name}) in ${alignedChapters} of ${totalChapters} chapters. You changed course once the other side's motives became clear.`;
  } else {
    commentary = `You picked ${principle.label} (${philosopher.name}) but acted against it in ${totalChapters === 1 ? 'the opening chapter' : 'both chapters'}, leaving a clear gap between your words and your moves.`;
  }

  return {
    principleId: principle.id,
    principleLabel: principle.label,
    philosopherName: philosopher.name,
    alignedChapters,
    totalChapters,
    consistencyPct,
    verdict,
    commentary,
  };
}

/**
 * Advances Chapter 1 of the 3-chapter editorial flow by entering play from
 * briefing (if needed) and stepping Rounds 1 and 2 with the opening action.
 * Stops early if mandate revocation sends the run directly to debrief.
 */
export function advanceEditorialChapter1(
  state: RunState,
  openingAction: ActionId,
): RunState {
  if (state.phase !== 'briefing' && state.phase !== 'playing') {
    throw new Error(
      `Cannot advance editorial Chapter 1 from phase "${state.phase}".`,
    );
  }

  let next = state.phase === 'briefing' ? startPlay(state) : state;

  for (let step = 0; step < 2; step += 1) {
    if (next.phase !== 'playing') {
      break;
    }
    next = stepRound(next, openingAction);
  }

  return next;
}

/**
 * Advances Chapter 2 of the 3-chapter editorial flow by stepping all remaining
 * rounds with the decisive action until debrief is reached. Automatically
 * resolves the internal Round 3 checkpoint with a neutral hypothesis so the
 * underlying 6-round simulation completes seamlessly.
 */
export function advanceEditorialChapter2(
  state: RunState,
  decisiveAction: ActionId,
): RunState {
  if (state.phase === 'debrief') {
    return state;
  }

  let next = state.phase === 'briefing' ? startPlay(state) : state;
  const maxSteps = state.config.totalRounds + 3;

  for (let guard = 0; guard < maxSteps; guard += 1) {
    if (next.phase === 'debrief') {
      break;
    }
    if (next.phase === 'checkpoint') {
      next = submitCheckpoint(next, {
        submittedAfterRound: next.rounds.length,
        suspectedObjective: 'reciprocator',
        suspectedLens: 'quarterly-board',
        predictedNextMove: decisiveAction,
        confidence: 50,
      });
      continue;
    }
    if (next.phase === 'playing') {
      next = stepRound(next, decisiveAction);
      continue;
    }
    throw new Error(
      `Cannot advance editorial Chapter 2 from phase "${next.phase}".`,
    );
  }

  return next;
}
