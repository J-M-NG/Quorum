import { getEditorialDispatch } from '../content/editorialDispatches';
import { getArchetype } from '../engine/archetypes';
import {
  evaluateEditorialConsistency,
  OBJECTIVE_TO_PHILOSOPHER,
} from '../engine/editorial';
import type {
  ArchetypeId,
  DomainId,
  EditorialConsistencyResult,
  LensId,
  MacroEquilibriumLabel,
  ModifierId,
  ObjectiveId,
  PhilosopherId,
  PrincipleCommitment,
  PrincipleId,
  RunState,
} from '../engine/types';

export const FIELD_NOTEBOOK_STORAGE_KEY = 'quorum.fieldNotebook.v1';
export const FIELD_NOTEBOOK_SCHEMA = 'quorum-field-notebook-v1';
export const MAX_NOTEBOOK_ENTRIES = 200;

const TOTAL_SCENARIOS = 21;
const TOTAL_ARCHETYPES = 7;
const TOTAL_OBJECTIVES = 8;
const TOTAL_LENSES = 5;
const TOTAL_MODIFIERS = 8;
const TOTAL_HISTORICAL_CASES = 14;
const TOTAL_PHILOSOPHERS = 9;

const VALID_DOMAINS: ReadonlySet<string> = new Set<DomainId>([
  'corporate',
  'policy',
  'frontier',
]);

const VALID_ARCHETYPES: ReadonlySet<string> = new Set<ArchetypeId>([
  'prisoners-dilemma',
  'stag-hunt',
  'public-goods',
  'ultimatum',
  'hawk-dove',
  'signalling',
  'sealed-bid-auction',
]);

const VALID_OBJECTIVES: ReadonlySet<string> = new Set<ObjectiveId>([
  'utilitarian',
  'realist',
  'deontologist',
  'reciprocator',
  'rawlsian',
  'egoist',
  'virtue-steward',
  'opportunist',
]);

const VALID_LENSES: ReadonlySet<string> = new Set<LensId>([
  'quarterly-board',
  'loss-aversion',
  'regulatory-capture',
  'overconfidence',
  'institutional-inertia',
]);

const VALID_MODIFIERS: ReadonlySet<string> = new Set<ModifierId>([
  'noisy-signals',
  'asymmetric-stakes',
  'reputation-spillover',
  'shadow-of-the-future',
  'exit-option',
  'third-party-audit',
  'capital-lock-in',
  'winner-takes-most',
]);

const VALID_EQUILIBRIUM_LABELS: ReadonlySet<string> =
  new Set<MacroEquilibriumLabel>([
    'Cooperative lock-in',
    'Fragile mixed balance',
    'Defection cascade',
    'Captured concentration',
  ]);

const VALID_PRINCIPLES: ReadonlySet<string> = new Set<PrincipleId>([
  'duty-before-outcome',
  'greatest-shared-good',
  'protect-the-vulnerable',
  'practical-prudence',
  'relational-harmony',
  'institutional-responsibility',
]);

const VALID_PHILOSOPHERS: ReadonlySet<string> = new Set<PhilosopherId>([
  'aristotle',
  'kant',
  'mill',
  'rawls',
  'machiavelli',
  'arendt',
  'confucius',
  'zhuangzi',
  'sen',
]);

const VALID_CONSISTENCY_VERDICTS: ReadonlySet<string> = new Set<
  EditorialConsistencyResult['verdict']
>(['Steadfast', 'Pragmatic shift', 'Principled tension']);

export interface NotebookRunEntry {
  id: string;
  seed: string;
  recordedAtIso: string;
  scenarioId: string;
  scenarioTitle: string;
  domain: DomainId;
  archetype: ArchetypeId;
  playerTotal: number;
  opponentTotal: number;
  mandateHeld: boolean;
  finalMandate: number;
  calibrationScore: number | null;
  objectiveId: ObjectiveId;
  lensId: LensId;
  modifiers: ModifierId[];
  historicalCaseId: string;
  historicalCaseTitle: string;
  equilibriumLabel: MacroEquilibriumLabel;
  principleId?: PrincipleId;
  principleLabel?: string;
  consistencyVerdict?: EditorialConsistencyResult['verdict'];
  marginNote?: string;
  philosophersEncountered?: PhilosopherId[];
}

export interface FieldNotebookState {
  version: 1;
  entries: NotebookRunEntry[];
}

export interface NotebookSummary {
  totalRuns: number;
  mandateHeldCount: number;
  mandateSurvivalPct: number;
  averageCalibration: number | null;
  calibrationTrend: Array<{
    runIndex: number;
    score: number;
    seed: string;
    recordedAtIso: string;
  }>;
  discovered: {
    scenarios: number;
    totalScenarios: number;
    archetypes: number;
    totalArchetypes: number;
    objectives: number;
    totalObjectives: number;
    lenses: number;
    totalLenses: number;
    modifiers: number;
    totalModifiers: number;
    historicalCases: number;
    totalHistoricalCases: number;
    philosophers: number;
    totalPhilosophers: number;
  };
}

export type NotebookImportResult =
  | { ok: true; notebook: FieldNotebookState; importedCount: number }
  | { ok: false; error: string };

interface NotebookExportPayload {
  schema: typeof FIELD_NOTEBOOK_SCHEMA;
  version: 1;
  exportedAtIso?: string;
  entries: NotebookRunEntry[];
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function parseNotebookEntry(value: unknown): NotebookRunEntry | null {
  if (!isPlainObject(value)) {
    return null;
  }

  if (
    !isNonEmptyString(value.id) ||
    !isNonEmptyString(value.seed) ||
    !isNonEmptyString(value.recordedAtIso) ||
    !isNonEmptyString(value.scenarioId) ||
    !isNonEmptyString(value.scenarioTitle) ||
    !isNonEmptyString(value.historicalCaseId) ||
    !isNonEmptyString(value.historicalCaseTitle)
  ) {
    return null;
  }

  if (
    typeof value.domain !== 'string' ||
    !VALID_DOMAINS.has(value.domain) ||
    typeof value.archetype !== 'string' ||
    !VALID_ARCHETYPES.has(value.archetype) ||
    typeof value.objectiveId !== 'string' ||
    !VALID_OBJECTIVES.has(value.objectiveId) ||
    typeof value.lensId !== 'string' ||
    !VALID_LENSES.has(value.lensId) ||
    typeof value.equilibriumLabel !== 'string' ||
    !VALID_EQUILIBRIUM_LABELS.has(value.equilibriumLabel)
  ) {
    return null;
  }

  if (
    !isFiniteNumber(value.playerTotal) ||
    !isFiniteNumber(value.opponentTotal) ||
    !isFiniteNumber(value.finalMandate) ||
    typeof value.mandateHeld !== 'boolean'
  ) {
    return null;
  }

  if (
    value.calibrationScore !== null &&
    !isFiniteNumber(value.calibrationScore)
  ) {
    return null;
  }

  if (!Array.isArray(value.modifiers)) {
    return null;
  }

  const modifiers: ModifierId[] = [];
  for (const mod of value.modifiers) {
    if (typeof mod !== 'string' || !VALID_MODIFIERS.has(mod)) {
      return null;
    }
    modifiers.push(mod as ModifierId);
  }

  let principleId: PrincipleId | undefined;
  if (value.principleId !== undefined) {
    if (
      typeof value.principleId !== 'string' ||
      !VALID_PRINCIPLES.has(value.principleId)
    ) {
      return null;
    }
    principleId = value.principleId as PrincipleId;
  }

  let principleLabel: string | undefined;
  if (value.principleLabel !== undefined) {
    if (!isNonEmptyString(value.principleLabel)) {
      return null;
    }
    principleLabel = value.principleLabel;
  }

  let consistencyVerdict: EditorialConsistencyResult['verdict'] | undefined;
  if (value.consistencyVerdict !== undefined) {
    if (
      typeof value.consistencyVerdict !== 'string' ||
      !VALID_CONSISTENCY_VERDICTS.has(value.consistencyVerdict)
    ) {
      return null;
    }
    consistencyVerdict =
      value.consistencyVerdict as EditorialConsistencyResult['verdict'];
  }

  let marginNote: string | undefined;
  if (value.marginNote !== undefined) {
    if (typeof value.marginNote !== 'string') {
      return null;
    }
    marginNote = value.marginNote;
  }

  let philosophersEncountered: PhilosopherId[] | undefined;
  if (value.philosophersEncountered !== undefined) {
    if (!Array.isArray(value.philosophersEncountered)) {
      return null;
    }
    const parsedPhilosophers: PhilosopherId[] = [];
    for (const item of value.philosophersEncountered) {
      if (typeof item !== 'string' || !VALID_PHILOSOPHERS.has(item)) {
        return null;
      }
      parsedPhilosophers.push(item as PhilosopherId);
    }
    philosophersEncountered = parsedPhilosophers;
  }

  return {
    id: value.id,
    seed: value.seed,
    recordedAtIso: value.recordedAtIso,
    scenarioId: value.scenarioId,
    scenarioTitle: value.scenarioTitle,
    domain: value.domain as DomainId,
    archetype: value.archetype as ArchetypeId,
    playerTotal: value.playerTotal,
    opponentTotal: value.opponentTotal,
    mandateHeld: value.mandateHeld,
    finalMandate: value.finalMandate,
    calibrationScore: value.calibrationScore,
    objectiveId: value.objectiveId as ObjectiveId,
    lensId: value.lensId as LensId,
    modifiers,
    historicalCaseId: value.historicalCaseId,
    historicalCaseTitle: value.historicalCaseTitle,
    equilibriumLabel: value.equilibriumLabel as MacroEquilibriumLabel,
    ...(principleId !== undefined ? { principleId } : {}),
    ...(principleLabel !== undefined ? { principleLabel } : {}),
    ...(consistencyVerdict !== undefined ? { consistencyVerdict } : {}),
    ...(marginNote !== undefined ? { marginNote } : {}),
    ...(philosophersEncountered !== undefined
      ? { philosophersEncountered }
      : {}),
  };
}

function compareRecordedAtDesc(a: NotebookRunEntry, b: NotebookRunEntry): number {
  const timeA = Date.parse(a.recordedAtIso);
  const timeB = Date.parse(b.recordedAtIso);
  if (Number.isFinite(timeA) && Number.isFinite(timeB) && timeA !== timeB) {
    return timeB - timeA;
  }
  return b.recordedAtIso.localeCompare(a.recordedAtIso);
}

function resolveDefaultStorage(): Storage | null {
  try {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
      return globalThis.localStorage ?? null;
    }
  } catch {
    return null;
  }
  return null;
}

export function createEmptyNotebook(): FieldNotebookState {
  return {
    version: 1,
    entries: [],
  };
}

export function recordRunToNotebook(
  notebook: FieldNotebookState,
  run: RunState,
  recordedAtIso: string,
  commitment?: PrincipleCommitment | null,
): FieldNotebookState {
  if (!run.debrief) {
    return notebook;
  }

  const calibrationScore = run.debrief.calibration
    ? run.debrief.calibration.totalScore
    : null;

  const latest = notebook.entries[0];
  if (
    latest &&
    latest.seed === run.config.seed &&
    latest.playerTotal === run.playerTotal &&
    latest.opponentTotal === run.opponentTotal &&
    latest.finalMandate === run.mandate.score &&
    latest.calibrationScore === calibrationScore
  ) {
    return notebook;
  }

  let editorialFields: Pick<
    NotebookRunEntry,
    | 'principleId'
    | 'principleLabel'
    | 'consistencyVerdict'
    | 'marginNote'
    | 'philosophersEncountered'
  > = {};

  if (commitment) {
    const consistency = evaluateEditorialConsistency(
      commitment,
      getArchetype(run.config.scenario.archetype),
    );
    const dispatch = getEditorialDispatch(run.config.scenario);
    const opponentPhilosopher =
      OBJECTIVE_TO_PHILOSOPHER[run.config.opponentProfile.objective];
    const philosophersEncountered = Array.from(
      new Set<PhilosopherId>([
        ...dispatch.leadPhilosophers,
        opponentPhilosopher,
      ]),
    );
    editorialFields = {
      principleId: consistency.principleId,
      principleLabel: consistency.principleLabel,
      consistencyVerdict: consistency.verdict,
      marginNote: commitment.marginNote,
      philosophersEncountered,
    };
  }

  const entry: NotebookRunEntry = {
    id: `${run.config.seed}|${recordedAtIso}|${run.playerTotal}|${run.opponentTotal}|${run.mandate.score}`,
    seed: run.config.seed,
    recordedAtIso,
    scenarioId: run.config.scenario.id,
    scenarioTitle: run.config.scenario.title,
    domain: run.config.scenario.domain,
    archetype: run.config.scenario.archetype,
    playerTotal: run.playerTotal,
    opponentTotal: run.opponentTotal,
    mandateHeld: run.debrief.mandateHeld,
    finalMandate: run.mandate.score,
    calibrationScore,
    objectiveId: run.config.opponentProfile.objective,
    lensId: run.config.opponentProfile.lens,
    modifiers: [...run.config.modifiers],
    historicalCaseId: run.debrief.philosophicalLens.historicalCase.id,
    historicalCaseTitle: run.debrief.philosophicalLens.historicalCase.title,
    equilibriumLabel: run.debrief.macroProjection.equilibriumLabel,
    ...editorialFields,
  };

  return {
    version: 1,
    entries: [entry, ...notebook.entries].slice(0, MAX_NOTEBOOK_ENTRIES),
  };
}

export function computeNotebookSummary(
  notebook: FieldNotebookState,
): NotebookSummary {
  const totalRuns = notebook.entries.length;
  let mandateHeldCount = 0;

  const scenarios = new Set<string>();
  const archetypes = new Set<ArchetypeId>();
  const objectives = new Set<ObjectiveId>();
  const lenses = new Set<LensId>();
  const modifiers = new Set<ModifierId>();
  const historicalCases = new Set<string>();
  const philosophers = new Set<PhilosopherId>();

  for (const entry of notebook.entries) {
    if (entry.mandateHeld) {
      mandateHeldCount += 1;
    }
    scenarios.add(entry.scenarioId);
    archetypes.add(entry.archetype);
    objectives.add(entry.objectiveId);
    lenses.add(entry.lensId);
    for (const mod of entry.modifiers) {
      modifiers.add(mod);
    }
    historicalCases.add(entry.historicalCaseId);
    if (entry.philosophersEncountered) {
      for (const philosopher of entry.philosophersEncountered) {
        philosophers.add(philosopher);
      }
    }
  }

  const mandateSurvivalPct =
    totalRuns === 0 ? 0 : Math.round((mandateHeldCount / totalRuns) * 100);

  const calibrationTrend: NotebookSummary['calibrationTrend'] = [];
  let calibrationSum = 0;

  for (let i = notebook.entries.length - 1; i >= 0; i -= 1) {
    const entry = notebook.entries[i];
    if (entry.calibrationScore !== null) {
      calibrationSum += entry.calibrationScore;
      calibrationTrend.push({
        runIndex: calibrationTrend.length + 1,
        score: entry.calibrationScore,
        seed: entry.seed,
        recordedAtIso: entry.recordedAtIso,
      });
    }
  }

  const averageCalibration =
    calibrationTrend.length === 0
      ? null
      : Math.round(calibrationSum / calibrationTrend.length);

  return {
    totalRuns,
    mandateHeldCount,
    mandateSurvivalPct,
    averageCalibration,
    calibrationTrend,
    discovered: {
      scenarios: scenarios.size,
      totalScenarios: TOTAL_SCENARIOS,
      archetypes: archetypes.size,
      totalArchetypes: TOTAL_ARCHETYPES,
      objectives: objectives.size,
      totalObjectives: TOTAL_OBJECTIVES,
      lenses: lenses.size,
      totalLenses: TOTAL_LENSES,
      modifiers: modifiers.size,
      totalModifiers: TOTAL_MODIFIERS,
      historicalCases: historicalCases.size,
      totalHistoricalCases: TOTAL_HISTORICAL_CASES,
      philosophers: philosophers.size,
      totalPhilosophers: TOTAL_PHILOSOPHERS,
    },
  };
}

export function exportNotebookJson(
  notebook: FieldNotebookState,
  exportedAtIso?: string,
): string {
  const payload: NotebookExportPayload = {
    schema: FIELD_NOTEBOOK_SCHEMA,
    version: 1,
    ...(exportedAtIso !== undefined ? { exportedAtIso } : {}),
    entries: notebook.entries,
  };
  return JSON.stringify(payload, null, 2);
}

export function importNotebookJson(
  rawJson: string,
  existing?: FieldNotebookState,
  mode: 'merge' | 'replace' = 'merge',
): NotebookImportResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { ok: false, error: 'Invalid JSON syntax.' };
  }

  if (!isPlainObject(parsed)) {
    return { ok: false, error: 'Notebook payload must be a JSON object.' };
  }

  if (parsed.schema !== FIELD_NOTEBOOK_SCHEMA) {
    return {
      ok: false,
      error: `Unsupported notebook schema. Expected "${FIELD_NOTEBOOK_SCHEMA}".`,
    };
  }

  if (parsed.version !== 1) {
    return {
      ok: false,
      error: 'Unsupported notebook version. Expected version 1.',
    };
  }

  if (!Array.isArray(parsed.entries)) {
    return { ok: false, error: 'Notebook entries must be an array.' };
  }

  const validatedEntries: NotebookRunEntry[] = [];
  for (let i = 0; i < parsed.entries.length; i += 1) {
    const entry = parseNotebookEntry(parsed.entries[i]);
    if (!entry) {
      return {
        ok: false,
        error: `Malformed notebook entry at index ${i}.`,
      };
    }
    validatedEntries.push(entry);
  }

  if (mode === 'replace') {
    const replaced = validatedEntries.slice(0, MAX_NOTEBOOK_ENTRIES);
    return {
      ok: true,
      notebook: {
        version: 1,
        entries: replaced,
      },
      importedCount: replaced.length,
    };
  }

  const byId = new Map<string, NotebookRunEntry>();
  for (const entry of existing?.entries ?? []) {
    byId.set(entry.id, entry);
  }

  let importedCount = 0;
  for (const entry of validatedEntries) {
    if (!byId.has(entry.id)) {
      byId.set(entry.id, entry);
      importedCount += 1;
    }
  }

  const merged = Array.from(byId.values())
    .sort(compareRecordedAtDesc)
    .slice(0, MAX_NOTEBOOK_ENTRIES);

  return {
    ok: true,
    notebook: {
      version: 1,
      entries: merged,
    },
    importedCount,
  };
}

export function loadNotebookFromStorage(
  storage?: Pick<Storage, 'getItem'> | null,
): FieldNotebookState {
  const target = storage === undefined ? resolveDefaultStorage() : storage;
  if (!target) {
    return createEmptyNotebook();
  }

  try {
    const raw = target.getItem(FIELD_NOTEBOOK_STORAGE_KEY);
    if (!raw) {
      return createEmptyNotebook();
    }

    const parsed: unknown = JSON.parse(raw);
    if (
      !isPlainObject(parsed) ||
      parsed.version !== 1 ||
      !Array.isArray(parsed.entries)
    ) {
      return createEmptyNotebook();
    }

    const validatedEntries: NotebookRunEntry[] = [];
    for (const item of parsed.entries) {
      const entry = parseNotebookEntry(item);
      if (!entry) {
        return createEmptyNotebook();
      }
      validatedEntries.push(entry);
    }

    return {
      version: 1,
      entries: validatedEntries.slice(0, MAX_NOTEBOOK_ENTRIES),
    };
  } catch {
    return createEmptyNotebook();
  }
}

export function saveNotebookToStorage(
  notebook: FieldNotebookState,
  storage?: Pick<Storage, 'setItem'> | null,
): boolean {
  const target = storage === undefined ? resolveDefaultStorage() : storage;
  if (!target) {
    return false;
  }

  try {
    const sanitised: FieldNotebookState = {
      version: 1,
      entries: notebook.entries.slice(0, MAX_NOTEBOOK_ENTRIES),
    };
    target.setItem(FIELD_NOTEBOOK_STORAGE_KEY, JSON.stringify(sanitised));
    return true;
  } catch {
    return false;
  }
}
