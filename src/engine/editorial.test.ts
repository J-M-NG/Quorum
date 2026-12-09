import { describe, expect, it } from 'vitest';
import { SCENARIOS } from '../content';
import {
  getPhilosopher,
  PHILOSOPHER_LIST,
  PHILOSOPHERS,
} from '../content/philosophers';
import { getArchetype } from './archetypes';
import {
  advanceEditorialChapter1,
  advanceEditorialChapter2,
  evaluateEditorialConsistency,
  OBJECTIVE_TO_PHILOSOPHER,
  PRINCIPLE_DEFINITIONS,
  PRINCIPLE_LIST,
} from './editorial';
import { createRunFromSeed, startPlay } from './simulation';
import type { ObjectiveId, PhilosopherId, PrincipleId } from './types';

const EXPECTED_PHILOSOPHER_IDS: PhilosopherId[] = [
  'aristotle',
  'kant',
  'mill',
  'rawls',
  'machiavelli',
  'arendt',
  'confucius',
  'zhuangzi',
  'sen',
];

const EXPECTED_PRINCIPLE_IDS: PrincipleId[] = [
  'duty-before-outcome',
  'greatest-shared-good',
  'protect-the-vulnerable',
  'practical-prudence',
  'relational-harmony',
  'institutional-responsibility',
];

const EXPECTED_OBJECTIVE_IDS: ObjectiveId[] = [
  'utilitarian',
  'realist',
  'deontologist',
  'reciprocator',
  'rawlsian',
  'egoist',
  'virtue-steward',
  'opportunist',
];

describe('philosophers catalogue', () => {
  it('defines all 9 named Western and Eastern philosophers with clean copy', () => {
    expect(PHILOSOPHER_LIST).toHaveLength(9);
    expect(Object.keys(PHILOSOPHERS).sort()).toEqual(
      [...EXPECTED_PHILOSOPHER_IDS].sort(),
    );

    for (const id of EXPECTED_PHILOSOPHER_IDS) {
      const profile = getPhilosopher(id);
      expect(profile.id).toBe(id);
      expect(profile.name.trim().length).toBeGreaterThan(0);
      expect(profile.era.trim().length).toBeGreaterThan(0);
      expect(profile.tradition.trim().length).toBeGreaterThan(0);
      expect(profile.coreThesis.trim().length).toBeGreaterThan(20);
      expect(profile.keyTension.trim().length).toBeGreaterThan(20);
      expect(profile.signatureQuote.trim().length).toBeGreaterThan(10);
      expect(profile.citation.trim().length).toBeGreaterThan(5);

      const allText = [
        profile.name,
        profile.era,
        profile.tradition,
        profile.coreThesis,
        profile.keyTension,
        profile.signatureQuote,
        profile.citation,
      ].join(' ');
      expect(allText).not.toContain('\u2014');
    }
  });

  it('throws on an unknown philosopher id', () => {
    expect(() => getPhilosopher('unknown' as PhilosopherId)).toThrow(
      /Unknown philosopher id/,
    );
  });
});

describe('editorial principles and objective mapping', () => {
  it('defines all 6 principles linked to valid philosophers with no em dashes', () => {
    expect(PRINCIPLE_LIST).toHaveLength(6);
    expect(Object.keys(PRINCIPLE_DEFINITIONS).sort()).toEqual(
      [...EXPECTED_PRINCIPLE_IDS].sort(),
    );

    for (const id of EXPECTED_PRINCIPLE_IDS) {
      const principle = PRINCIPLE_DEFINITIONS[id];
      expect(principle.id).toBe(id);
      expect(principle.label.trim().length).toBeGreaterThan(0);
      expect(principle.tradition.trim().length).toBeGreaterThan(0);
      expect(principle.maxim.trim().length).toBeGreaterThan(10);
      expect(principle.testQuestion.trim().length).toBeGreaterThan(10);
      expect(principle.alignedCategories.length).toBeGreaterThan(0);
      expect(getPhilosopher(principle.philosopherId).id).toBe(
        principle.philosopherId,
      );

      const allText = [
        principle.label,
        principle.tradition,
        principle.maxim,
        principle.testQuestion,
      ].join(' ');
      expect(allText).not.toContain('\u2014');
    }
  });

  it('maps every ObjectiveId to a valid named philosopher', () => {
    expect(Object.keys(OBJECTIVE_TO_PHILOSOPHER).sort()).toEqual(
      [...EXPECTED_OBJECTIVE_IDS].sort(),
    );

    for (const objectiveId of EXPECTED_OBJECTIVE_IDS) {
      const philosopherId = OBJECTIVE_TO_PHILOSOPHER[objectiveId];
      expect(getPhilosopher(philosopherId).id).toBe(philosopherId);
    }
  });
});

describe('evaluateEditorialConsistency', () => {
  it('returns Steadfast when both chapters align and stance is held', () => {
    const archetype = getArchetype('prisoners-dilemma');
    const result = evaluateEditorialConsistency(
      {
        principleId: 'duty-before-outcome',
        openingAction: 'cooperate',
        socraticStance: 'held',
        decisiveAction: 'cooperate',
        marginNote: 'Hold the rule even under pressure.',
      },
      archetype,
    );

    expect(result.principleId).toBe('duty-before-outcome');
    expect(result.philosopherName).toBe('Immanuel Kant');
    expect(result.alignedChapters).toBe(2);
    expect(result.totalChapters).toBe(2);
    expect(result.consistencyPct).toBe(100);
    expect(result.verdict).toBe('Steadfast');
    expect(result.commentary).not.toContain('\u2014');
  });

  it('returns Steadfast for a single aligned opening chapter before decisive action', () => {
    const archetype = getArchetype('public-goods');
    const result = evaluateEditorialConsistency(
      {
        principleId: 'greatest-shared-good',
        openingAction: 'contribute-half',
        socraticStance: null,
        decisiveAction: null,
        marginNote: '',
      },
      archetype,
    );

    expect(result.alignedChapters).toBe(1);
    expect(result.totalChapters).toBe(1);
    expect(result.consistencyPct).toBe(100);
    expect(result.verdict).toBe('Steadfast');
  });

  it('returns Pragmatic shift when alignment is 50 percent across two chapters', () => {
    const archetype = getArchetype('public-goods');
    const result = evaluateEditorialConsistency(
      {
        principleId: 'protect-the-vulnerable',
        openingAction: 'contribute-full',
        socraticStance: 'held',
        decisiveAction: 'free-ride',
        marginNote: '',
      },
      archetype,
    );

    expect(result.alignedChapters).toBe(1);
    expect(result.totalChapters).toBe(2);
    expect(result.consistencyPct).toBe(50);
    expect(result.verdict).toBe('Pragmatic shift');
    expect(result.philosopherName).toBe('John Rawls');
  });

  it('returns Pragmatic shift when socraticStance is revised even at 100 percent alignment', () => {
    const archetype = getArchetype('ultimatum');
    const result = evaluateEditorialConsistency(
      {
        principleId: 'practical-prudence',
        openingAction: 'firm-offer',
        socraticStance: 'revised',
        decisiveAction: 'hardball-ultimatum',
        marginNote: 'Reconsidered after challenge.',
      },
      archetype,
    );

    expect(result.alignedChapters).toBe(2);
    expect(result.totalChapters).toBe(2);
    expect(result.consistencyPct).toBe(100);
    expect(result.verdict).toBe('Pragmatic shift');
    expect(result.philosopherName).toBe('Niccolo Machiavelli');
  });

  it('returns Principled tension when neither chapter aligns and stance is not revised', () => {
    const archetype = getArchetype('prisoners-dilemma');
    const result = evaluateEditorialConsistency(
      {
        principleId: 'institutional-responsibility',
        openingAction: 'defect',
        socraticStance: 'held',
        decisiveAction: 'defect',
        marginNote: '',
      },
      archetype,
    );

    expect(result.alignedChapters).toBe(0);
    expect(result.totalChapters).toBe(2);
    expect(result.consistencyPct).toBe(0);
    expect(result.verdict).toBe('Principled tension');
    expect(result.philosopherName).toBe('Hannah Arendt');
  });

  it('throws when given an action not belonging to the archetype', () => {
    const archetype = getArchetype('prisoners-dilemma');
    expect(() =>
      evaluateEditorialConsistency(
        {
          principleId: 'relational-harmony',
          openingAction: 'nonexistent-action',
          socraticStance: null,
          decisiveAction: null,
          marginNote: '',
        },
        archetype,
      ),
    ).toThrow(/Invalid action/);
  });
});

describe('3-chapter editorial run progression', () => {
  it('progresses from briefing through Chapter 1 and Chapter 2 to debrief across multiple scenarios', () => {
    const sampleScenarios = SCENARIOS.slice(0, 4);
    expect(sampleScenarios.length).toBeGreaterThanOrEqual(4);

    for (let index = 0; index < sampleScenarios.length; index += 1) {
      const scenario = sampleScenarios[index];
      const archetype = getArchetype(scenario.archetype);
      const openingAction = archetype.actions[0].id;
      const decisiveAction = archetype.actions[archetype.actions.length - 1].id;

      const initial = createRunFromSeed(`QRM-EDIT-${index + 1}`, {
        scenarioId: scenario.id,
      });
      expect(initial.phase).toBe('briefing');
      expect(initial.rounds).toHaveLength(0);

      const afterChapter1 = advanceEditorialChapter1(initial, openingAction);
      if (afterChapter1.mandate.revoked) {
        expect(afterChapter1.phase).toBe('debrief');
        expect(afterChapter1.rounds.length).toBeLessThanOrEqual(2);
      } else {
        expect(afterChapter1.phase).toBe('playing');
        expect(afterChapter1.rounds).toHaveLength(2);
        expect(afterChapter1.currentRound).toBe(3);
        expect(afterChapter1.rounds.every((r) => r.playerAction === openingAction)).toBe(true);
      }

      const afterChapter2 = advanceEditorialChapter2(afterChapter1, decisiveAction);
      expect(afterChapter2.phase).toBe('debrief');
      expect(afterChapter2.debrief).not.toBeNull();

      if (!afterChapter2.mandate.revoked) {
        expect(afterChapter2.rounds).toHaveLength(initial.config.totalRounds);
        expect(afterChapter2.hypothesis).toEqual({
          submittedAfterRound: initial.config.checkpointAfterRound,
          suspectedObjective: 'reciprocator',
          suspectedLens: 'quarterly-board',
          predictedNextMove: decisiveAction,
          confidence: 50,
        });
        const chapter2Rounds = afterChapter2.rounds.slice(2);
        expect(chapter2Rounds.every((r) => r.playerAction === decisiveAction)).toBe(true);
      }
    }
  });

  it('allows advanceEditorialChapter1 to start from an already-playing state', () => {
    const scenario = SCENARIOS[0];
    const archetype = getArchetype(scenario.archetype);
    const openingAction = archetype.actions[0].id;

    const playing = startPlay(
      createRunFromSeed('QRM-EDIT-PLAYING', { scenarioId: scenario.id }),
    );
    expect(playing.phase).toBe('playing');

    const afterChapter1 = advanceEditorialChapter1(playing, openingAction);
    expect(afterChapter1.rounds.length).toBeGreaterThanOrEqual(1);
    expect(afterChapter1.rounds.length).toBeLessThanOrEqual(2);
  });

  it('returns the state unchanged if advanceEditorialChapter2 is called on debrief', () => {
    const scenario = SCENARIOS[0];
    const archetype = getArchetype(scenario.archetype);
    const action = archetype.actions[0].id;

    const initial = createRunFromSeed('QRM-EDIT-IDEMPOTENT', {
      scenarioId: scenario.id,
    });
    const completed = advanceEditorialChapter2(
      advanceEditorialChapter1(initial, action),
      action,
    );
    expect(completed.phase).toBe('debrief');

    const repeated = advanceEditorialChapter2(completed, action);
    expect(repeated).toBe(completed);
  });
});
