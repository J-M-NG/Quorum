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
      'Honour universal rules and refuse to treat counterparties merely as instruments of short-term leverage.',
    testQuestion:
      'Could this conduct stand as a universal rule if every actor in the system adopted it?',
    alignedCategories: ['cooperative'],
  },
  'greatest-shared-good': {
    id: 'greatest-shared-good',
    label: 'Greatest shared good',
    philosopherId: 'mill',
    tradition: 'Classical Utilitarianism',
    maxim:
      'Pursue the course that yields the largest durable aggregate welfare across all affected parties.',
    testQuestion:
      'Does this move enlarge total shared surplus over the full horizon, or merely shift value onto one ledger?',
    alignedCategories: ['cooperative', 'mixed'],
  },
  'protect-the-vulnerable': {
    id: 'protect-the-vulnerable',
    label: 'Protect the vulnerable',
    philosopherId: 'rawls',
    tradition: 'Justice as Fairness',
    maxim:
      'Guard the worst-off position first and refuse bargains that push exposed parties below a fair floor.',
    testQuestion:
      'Would you endorse this settlement behind a veil of ignorance without knowing which side of the table you occupy?',
    alignedCategories: ['cooperative', 'mixed'],
  },
  'practical-prudence': {
    id: 'practical-prudence',
    label: 'Practical prudence',
    philosopherId: 'machiavelli',
    tradition: 'Political Realism',
    maxim:
      'Protect institutional survival and realistic leverage before offering unilateral concessions.',
    testQuestion:
      'Does this move safeguard your standing against an aggressive counterparty, or expose the mandate to ruin?',
    alignedCategories: ['mixed', 'defective'],
  },
  'relational-harmony': {
    id: 'relational-harmony',
    label: 'Relational harmony',
    philosopherId: 'confucius',
    tradition: 'Confucian Role Ethics',
    maxim:
      'Sustain reciprocal trust and faithful role obligations so long-term institutional order can hold.',
    testQuestion:
      'Does this decision strengthen mutual credibility and honour the duties owed to peers and principals?',
    alignedCategories: ['cooperative', 'mixed'],
  },
  'institutional-responsibility': {
    id: 'institutional-responsibility',
    label: 'Institutional responsibility',
    philosopherId: 'arendt',
    tradition: 'Civic Republicanism & Responsibility',
    maxim:
      'Exercise independent public judgement rather than sheltering behind narrow mandates or procedural routine.',
    testQuestion:
      'Can you defend this choice openly in the public square as your own considered judgement?',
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
    commentary = `Your record matched ${principle.label} (${philosopher.name}) across ${alignedChapters} of ${totalChapters} ${totalChapters === 1 ? 'chapter' : 'chapters'}, holding your line under strategic pressure.`;
  } else if (verdict === 'Pragmatic shift') {
    commentary =
      commitment.socraticStance === 'revised'
        ? `After facing the Socratic challenge, you revised your commitment to ${principle.label} (${philosopher.name}), aligning ${alignedChapters} of ${totalChapters} ${totalChapters === 1 ? 'chapter' : 'chapters'} with your opening maxim.`
        : `Your actions aligned with ${principle.label} (${philosopher.name}) in ${alignedChapters} of ${totalChapters} chapters, adjusting course once the counterparty's incentives came into view.`;
  } else {
    commentary = `You declared ${principle.label} (${philosopher.name}) but acted outside its aligned categories in ${totalChapters === 1 ? 'the opening chapter' : 'both chapters'}, exposing a sharp gap between stated principle and strategic conduct.`;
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
