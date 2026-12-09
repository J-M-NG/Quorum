import { describe, expect, it } from 'vitest';
import {
  createRunFromSeed,
  getArchetype,
  startPlay,
  stepRound,
  submitCheckpoint,
} from '../engine';
import type { RunState } from '../engine';
import {
  computeNotebookSummary,
  createEmptyNotebook,
  exportNotebookJson,
  FIELD_NOTEBOOK_SCHEMA,
  FIELD_NOTEBOOK_STORAGE_KEY,
  importNotebookJson,
  loadNotebookFromStorage,
  MAX_NOTEBOOK_ENTRIES,
  recordRunToNotebook,
  saveNotebookToStorage,
  type FieldNotebookState,
  type NotebookRunEntry,
} from './fieldNotebook';

function completeSeededRun(seed: string): RunState {
  let run = startPlay(createRunFromSeed(seed));
  const archetype = getArchetype(run.config.scenario.archetype);
  const defaultAction = archetype.actions[0].id;

  while (run.phase !== 'debrief') {
    if (run.phase === 'checkpoint') {
      run = submitCheckpoint(run, {
        submittedAfterRound: run.rounds.length,
        suspectedObjective: run.config.opponentProfile.objective,
        suspectedLens: run.config.opponentProfile.lens,
        predictedNextMove: defaultAction,
        confidence: 75,
      });
    } else if (run.phase === 'playing') {
      run = stepRound(run, defaultAction);
    } else {
      throw new Error(`Unexpected phase "${run.phase}" while completing run.`);
    }
  }

  return run;
}

function makeEntry(overrides: Partial<NotebookRunEntry> = {}): NotebookRunEntry {
  return {
    id: 'QRM-TEST-1|2026-12-09T10:00:00.000Z|24|20|72',
    seed: 'QRM-TEST-1',
    recordedAtIso: '2026-12-09T10:00:00.000Z',
    scenarioId: 'cloud-standards-consortium',
    scenarioTitle: 'Cloud Standards Consortium',
    domain: 'corporate',
    archetype: 'prisoners-dilemma',
    playerTotal: 24,
    opponentTotal: 20,
    mandateHeld: true,
    finalMandate: 72,
    calibrationScore: 80,
    objectiveId: 'reciprocator',
    lensId: 'quarterly-board',
    modifiers: ['noisy-signals'],
    historicalCaseId: 'opec-quotas-1980s',
    historicalCaseTitle: 'OPEC Production Quotas',
    equilibriumLabel: 'Cooperative lock-in',
    ...overrides,
  };
}

describe('fieldNotebook', () => {
  it('records a completed run from createRunFromSeed through debrief', () => {
    const completed = completeSeededRun('QRM-NOTEBOOK-101');
    expect(completed.debrief).not.toBeNull();

    const empty = createEmptyNotebook();
    const recordedAt = '2026-12-09T12:00:00.000Z';
    const next = recordRunToNotebook(empty, completed, recordedAt);

    expect(next.version).toBe(1);
    expect(next.entries).toHaveLength(1);

    const entry = next.entries[0];
    expect(entry.seed).toBe('QRM-NOTEBOOK-101');
    expect(entry.recordedAtIso).toBe(recordedAt);
    expect(entry.scenarioId).toBe(completed.config.scenario.id);
    expect(entry.scenarioTitle).toBe(completed.config.scenario.title);
    expect(entry.domain).toBe(completed.config.scenario.domain);
    expect(entry.archetype).toBe(completed.config.scenario.archetype);
    expect(entry.playerTotal).toBe(completed.playerTotal);
    expect(entry.opponentTotal).toBe(completed.opponentTotal);
    expect(entry.mandateHeld).toBe(completed.debrief!.mandateHeld);
    expect(entry.finalMandate).toBe(completed.mandate.score);
    expect(entry.calibrationScore).toBe(
      completed.debrief!.calibration?.totalScore ?? null,
    );
    expect(entry.objectiveId).toBe(completed.config.opponentProfile.objective);
    expect(entry.lensId).toBe(completed.config.opponentProfile.lens);
    expect(entry.modifiers).toEqual(completed.config.modifiers);
    expect(entry.historicalCaseId).toBe(
      completed.debrief!.philosophicalLens.historicalCase.id,
    );
    expect(entry.historicalCaseTitle).toBe(
      completed.debrief!.philosophicalLens.historicalCase.title,
    );
    expect(entry.equilibriumLabel).toBe(
      completed.debrief!.macroProjection.equilibriumLabel,
    );
  });

  it('ignores incomplete runs and deduplicates identical consecutive completions', () => {
    const incomplete = startPlay(createRunFromSeed('QRM-INCOMPLETE-1'));
    expect(incomplete.debrief).toBeNull();

    const empty = createEmptyNotebook();
    const afterIncomplete = recordRunToNotebook(
      empty,
      incomplete,
      '2026-12-09T12:00:00.000Z',
    );
    expect(afterIncomplete).toBe(empty);
    expect(afterIncomplete.entries).toHaveLength(0);

    const completed = completeSeededRun('QRM-DEDUP-202');
    const first = recordRunToNotebook(
      empty,
      completed,
      '2026-12-09T12:05:00.000Z',
    );
    const duplicate = recordRunToNotebook(
      first,
      completed,
      '2026-12-09T12:06:00.000Z',
    );

    expect(duplicate).toBe(first);
    expect(duplicate.entries).toHaveLength(1);
  });

  it('computes summary metrics, calibration trend oldest-to-newest, and unique discoveries', () => {
    const emptySummary = computeNotebookSummary(createEmptyNotebook());
    expect(emptySummary.totalRuns).toBe(0);
    expect(emptySummary.mandateHeldCount).toBe(0);
    expect(emptySummary.mandateSurvivalPct).toBe(0);
    expect(emptySummary.averageCalibration).toBeNull();
    expect(emptySummary.calibrationTrend).toEqual([]);
    expect(emptySummary.discovered).toEqual({
      scenarios: 0,
      totalScenarios: 21,
      archetypes: 0,
      totalArchetypes: 7,
      objectives: 0,
      totalObjectives: 8,
      lenses: 0,
      totalLenses: 5,
      modifiers: 0,
      totalModifiers: 8,
      historicalCases: 0,
      totalHistoricalCases: 14,
      philosophers: 0,
      totalPhilosophers: 9,
    });

    const newest = makeEntry({
      id: 'run-3',
      seed: 'QRM-3',
      recordedAtIso: '2026-12-09T15:00:00.000Z',
      scenarioId: 'scenario-b',
      archetype: 'stag-hunt',
      mandateHeld: true,
      calibrationScore: 91,
      objectiveId: 'utilitarian',
      lensId: 'loss-aversion',
      modifiers: ['noisy-signals', 'exit-option'],
      historicalCaseId: 'case-b',
    });
    const middle = makeEntry({
      id: 'run-2',
      seed: 'QRM-2',
      recordedAtIso: '2026-12-09T14:00:00.000Z',
      scenarioId: 'scenario-a',
      archetype: 'prisoners-dilemma',
      mandateHeld: false,
      calibrationScore: null,
      objectiveId: 'reciprocator',
      lensId: 'quarterly-board',
      modifiers: ['third-party-audit'],
      historicalCaseId: 'case-a',
    });
    const oldest = makeEntry({
      id: 'run-1',
      seed: 'QRM-1',
      recordedAtIso: '2026-12-09T13:00:00.000Z',
      scenarioId: 'scenario-a',
      archetype: 'prisoners-dilemma',
      mandateHeld: true,
      calibrationScore: 60,
      objectiveId: 'reciprocator',
      lensId: 'quarterly-board',
      modifiers: ['noisy-signals'],
      historicalCaseId: 'case-a',
    });

    const notebook: FieldNotebookState = {
      version: 1,
      entries: [newest, middle, oldest],
    };

    const summary = computeNotebookSummary(notebook);
    expect(summary.totalRuns).toBe(3);
    expect(summary.mandateHeldCount).toBe(2);
    expect(summary.mandateSurvivalPct).toBe(67);
    expect(summary.averageCalibration).toBe(76);
    expect(summary.calibrationTrend).toEqual([
      {
        runIndex: 1,
        score: 60,
        seed: 'QRM-1',
        recordedAtIso: '2026-12-09T13:00:00.000Z',
      },
      {
        runIndex: 2,
        score: 91,
        seed: 'QRM-3',
        recordedAtIso: '2026-12-09T15:00:00.000Z',
      },
    ]);
    expect(summary.discovered).toEqual({
      scenarios: 2,
      totalScenarios: 21,
      archetypes: 2,
      totalArchetypes: 7,
      objectives: 2,
      totalObjectives: 8,
      lenses: 2,
      totalLenses: 5,
      modifiers: 3,
      totalModifiers: 8,
      historicalCases: 2,
      totalHistoricalCases: 14,
      philosophers: 0,
      totalPhilosophers: 9,
    });
  });

  it('round-trips JSON export and import in merge and replace modes', () => {
    const entryA = makeEntry({
      id: 'entry-a',
      seed: 'QRM-A',
      recordedAtIso: '2026-12-09T10:00:00.000Z',
    });
    const entryB = makeEntry({
      id: 'entry-b',
      seed: 'QRM-B',
      recordedAtIso: '2026-12-09T12:00:00.000Z',
    });
    const entryC = makeEntry({
      id: 'entry-c',
      seed: 'QRM-C',
      recordedAtIso: '2026-12-09T14:00:00.000Z',
    });

    const existing: FieldNotebookState = {
      version: 1,
      entries: [entryB, entryA],
    };
    const incomingNotebook: FieldNotebookState = {
      version: 1,
      entries: [entryC, entryB],
    };

    const json = exportNotebookJson(
      incomingNotebook,
      '2026-12-09T14:05:00.000Z',
    );
    const parsed = JSON.parse(json) as {
      schema: string;
      version: number;
      exportedAtIso: string;
      entries: NotebookRunEntry[];
    };
    expect(parsed.schema).toBe(FIELD_NOTEBOOK_SCHEMA);
    expect(parsed.version).toBe(1);
    expect(parsed.exportedAtIso).toBe('2026-12-09T14:05:00.000Z');
    expect(parsed.entries).toHaveLength(2);

    const merged = importNotebookJson(json, existing, 'merge');
    expect(merged.ok).toBe(true);
    if (merged.ok) {
      expect(merged.importedCount).toBe(1);
      expect(merged.notebook.entries.map((item) => item.id)).toEqual([
        'entry-c',
        'entry-b',
        'entry-a',
      ]);
    }

    const replaced = importNotebookJson(json, existing, 'replace');
    expect(replaced.ok).toBe(true);
    if (replaced.ok) {
      expect(replaced.importedCount).toBe(2);
      expect(replaced.notebook.entries.map((item) => item.id)).toEqual([
        'entry-c',
        'entry-b',
      ]);
    }
  });

  it('rejects malformed JSON, wrong schema/version, and invalid entry fields', () => {
    const badJson = importNotebookJson('{not valid json');
    expect(badJson.ok).toBe(false);

    const nonObject = importNotebookJson('[]');
    expect(nonObject.ok).toBe(false);

    const wrongSchema = importNotebookJson(
      JSON.stringify({ schema: 'other-schema', version: 1, entries: [] }),
    );
    expect(wrongSchema.ok).toBe(false);

    const wrongVersion = importNotebookJson(
      JSON.stringify({
        schema: FIELD_NOTEBOOK_SCHEMA,
        version: 2,
        entries: [],
      }),
    );
    expect(wrongVersion.ok).toBe(false);

    const nonArrayEntries = importNotebookJson(
      JSON.stringify({
        schema: FIELD_NOTEBOOK_SCHEMA,
        version: 1,
        entries: {},
      }),
    );
    expect(nonArrayEntries.ok).toBe(false);

    const badModifierEntry = importNotebookJson(
      JSON.stringify({
        schema: FIELD_NOTEBOOK_SCHEMA,
        version: 1,
        entries: [
          {
            ...makeEntry(),
            modifiers: ['not-a-real-modifier'],
          },
        ],
      }),
    );
    expect(badModifierEntry.ok).toBe(false);

    const badDomainEntry = importNotebookJson(
      JSON.stringify({
        schema: FIELD_NOTEBOOK_SCHEMA,
        version: 1,
        entries: [
          {
            ...makeEntry(),
            domain: 'unknown-domain',
          },
        ],
      }),
    );
    expect(badDomainEntry.ok).toBe(false);

    const badMandateType = importNotebookJson(
      JSON.stringify({
        schema: FIELD_NOTEBOOK_SCHEMA,
        version: 1,
        entries: [
          {
            ...makeEntry(),
            mandateHeld: 'yes',
          },
        ],
      }),
    );
    expect(badMandateType.ok).toBe(false);
  });

  it('safely loads and saves with storage mocks, corrupted payloads, and throwing storage', () => {
    const store = new Map<string, string>();
    const memoryStorage: Pick<Storage, 'getItem' | 'setItem'> = {
      getItem: (key) => store.get(key) ?? null,
      setItem: (key, value) => {
        store.set(key, value);
      },
    };

    const notebook: FieldNotebookState = {
      version: 1,
      entries: [makeEntry()],
    };

    expect(saveNotebookToStorage(notebook, memoryStorage)).toBe(true);
    expect(store.has(FIELD_NOTEBOOK_STORAGE_KEY)).toBe(true);

    const loaded = loadNotebookFromStorage(memoryStorage);
    expect(loaded).toEqual(notebook);

    // Corrupted JSON falls back cleanly to an empty notebook
    store.set(FIELD_NOTEBOOK_STORAGE_KEY, '{corrupted');
    expect(loadNotebookFromStorage(memoryStorage)).toEqual(
      createEmptyNotebook(),
    );

    // Invalid entry shape falls back cleanly to an empty notebook
    store.set(
      FIELD_NOTEBOOK_STORAGE_KEY,
      JSON.stringify({ version: 1, entries: [{ id: 'broken' }] }),
    );
    expect(loadNotebookFromStorage(memoryStorage)).toEqual(
      createEmptyNotebook(),
    );

    // Throwing storage is handled without throwing
    const throwingStorage: Pick<Storage, 'getItem' | 'setItem'> = {
      getItem: () => {
        throw new Error('Storage denied');
      },
      setItem: () => {
        throw new Error('Quota exceeded');
      },
    };

    expect(loadNotebookFromStorage(throwingStorage)).toEqual(
      createEmptyNotebook(),
    );
    expect(saveNotebookToStorage(notebook, throwingStorage)).toBe(false);

    // Null storage returns safe defaults
    expect(loadNotebookFromStorage(null)).toEqual(createEmptyNotebook());
    expect(saveNotebookToStorage(notebook, null)).toBe(false);
  });

  it('caps stored entries at MAX_NOTEBOOK_ENTRIES', () => {
    const manyEntries: NotebookRunEntry[] = Array.from(
      { length: MAX_NOTEBOOK_ENTRIES + 15 },
      (_, idx) =>
        makeEntry({
          id: `entry-${idx}`,
          seed: `QRM-${idx}`,
          recordedAtIso: `2026-12-09T10:${String(Math.floor(idx / 60)).padStart(2, '0')}:${String(idx % 60).padStart(2, '0')}.000Z`,
        }),
    );

    const raw = JSON.stringify({
      schema: FIELD_NOTEBOOK_SCHEMA,
      version: 1,
      entries: manyEntries,
    });

    const result = importNotebookJson(raw, undefined, 'replace');
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.notebook.entries).toHaveLength(MAX_NOTEBOOK_ENTRIES);
      expect(result.importedCount).toBe(MAX_NOTEBOOK_ENTRIES);
    }
  });
});
