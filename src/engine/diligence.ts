import type {
  DiligenceFinding,
  DiligenceKind,
  DiligenceState,
  LensId,
  ModifierId,
  ObjectiveId,
  RegimeShiftId,
  RunState,
} from './types';

export type DiligenceRng = (() => number) | { next: () => number };

export interface ExecuteDiligenceInput {
  state: RunState;
  kind: DiligenceKind;
  rng?: DiligenceRng;
}

export interface ExecuteDiligenceResult {
  diligence: DiligenceState;
  finding: DiligenceFinding;
}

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

const LENS_LABELS: Record<LensId, string> = {
  'quarterly-board': 'Quarterly Board',
  'loss-aversion': 'Loss Aversion',
  'regulatory-capture': 'Regulatory Capture',
  overconfidence: 'Overconfidence',
  'institutional-inertia': 'Institutional Inertia',
};

const OBJECTIVE_LABELS: Record<ObjectiveId, string> = {
  utilitarian: 'Utilitarian',
  realist: 'Realist',
  deontologist: 'Deontologist',
  reciprocator: 'Reciprocator',
  rawlsian: 'Rawlsian',
  egoist: 'Egoist',
  'virtue-steward': 'Virtue Steward',
  opportunist: 'Opportunist',
};

const MODIFIER_SUMMARIES: Record<ModifierId, string> = {
  'noisy-signals':
    'Noisy signals can obscure opponent actions and dampen short-term reciprocity.',
  'asymmetric-stakes':
    'Asymmetric stakes heighten downside mandate drag when trailing the counterparty.',
  'reputation-spillover':
    'Reputation spillover links trust erosion to broader strategic penalties.',
  'shadow-of-the-future':
    'Shadow of the future increases patience credit for sustained cooperative trust.',
  'exit-option':
    'Exit option cushions unilateral exploitation drag by preserving a credible walk-away floor.',
  'third-party-audit':
    'Third-party audit penalises defective conduct and rewards verified cooperative compliance.',
  'capital-lock-in':
    'Capital lock-in credits resilient returns while penalising severe stranded-asset losses.',
  'winner-takes-most':
    'Winner-takes-most amplifies mandate swings whenever one side opens a clear payoff lead.',
};

const REGIME_SHIFT_SUMMARIES: Record<RegimeShiftId, string> = {
  'trust-collapse':
    'Trust Collapse penalises cooperative payoffs as counterparties price in default.',
  'systemic-fragility':
    'Systemic Fragility applies payoff drag and -6 player mandate pressure per round.',
  'monopoly-capture':
    'Monopoly Capture rewards unilateral extraction and squeezes cooperative returns.',
};

function fnv1a32(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function createMulberry32(seedValue: number): () => number {
  let a = seedValue >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createFloatGenerator(
  state: RunState,
  kind: DiligenceKind,
  rng?: DiligenceRng,
): () => number {
  if (rng !== undefined) {
    return () => (typeof rng === 'function' ? rng() : rng.next());
  }
  const seedHash = fnv1a32(`${state.config.seed}:diligence:${kind}`);
  return createMulberry32(seedHash);
}

export function createInitialDiligence(): DiligenceState {
  return {
    tokensRemaining: 2,
    maxTokens: 2,
    usedKinds: [],
    findings: [],
  };
}

export function canUseDiligence(state: RunState, kind: DiligenceKind): boolean {
  return (
    state.diligence.tokensRemaining > 0 &&
    !state.diligence.usedKinds.includes(kind)
  );
}

function getPressureBand(state: RunState): {
  band: 'Low' | 'Moderate' | 'Elevated' | 'Critical';
  detail: string;
} {
  const { pressure, pressureThreshold, overrideActive } =
    state.opponentPrincipal;
  if (overrideActive || pressure >= pressureThreshold) {
    return {
      band: 'Critical',
      detail: `Override threshold (${pressureThreshold}) has been reached or breached.`,
    };
  }
  if (pressureThreshold - pressure <= 15 || pressure >= pressureThreshold * 0.75) {
    return {
      band: 'Elevated',
      detail: `Sitting within ${pressureThreshold - pressure} points of the override threshold.`,
    };
  }
  if (pressure >= 35) {
    return {
      band: 'Moderate',
      detail: `Meaningful headroom remains before the ${pressureThreshold} override line.`,
    };
  }
  return {
    band: 'Low',
    detail: `Substantial distance below the ${pressureThreshold} override line.`,
  };
}

function buildFilingsCheckFinding(state: RunState): DiligenceFinding {
  const implicatedLens = state.config.opponentProfile.lens;
  const lensName = LENS_LABELS[implicatedLens];
  const { band, detail } = getPressureBand(state);
  const principalName = state.opponentPrincipal.principalLabel;

  return {
    kind: 'filings-check',
    roundUsed: state.currentRound,
    headline: `Filings check flags ${lensName} framing (${band} principal pressure)`,
    evidence: `${principalName} oversight pressure reads ${band}. ${detail} Disclosures and governance memos consistently frame trade-offs through a ${lensName} lens.`,
    implicatedLens,
  };
}

function buildChannelCheckFinding(
  state: RunState,
  nextFloat: () => number,
): DiligenceFinding {
  const trueObjective = state.config.opponentProfile.objective;
  const candidates = ALL_OBJECTIVES.filter((obj) => obj !== trueObjective);

  for (let i = candidates.length - 1; i > 0; i -= 1) {
    const raw = nextFloat();
    const clamped = Math.max(0, Math.min(0.999999999, raw));
    const j = Math.floor(clamped * (i + 1));
    const tmp = candidates[i];
    candidates[i] = candidates[j];
    candidates[j] = tmp;
  }

  const eliminatedObjectives = candidates.slice(0, 4);
  const eliminatedLabels = eliminatedObjectives
    .map((id) => OBJECTIVE_LABELS[id])
    .join(', ');

  let behaviouralClue: string;
  if (state.rounds.length === 0) {
    if (
      trueObjective === 'deontologist' ||
      trueObjective === 'reciprocator' ||
      trueObjective === 'utilitarian' ||
      trueObjective === 'virtue-steward'
    ) {
      behaviouralClue =
        'Counterparty desk briefings emphasise joint durability or baseline conduct norms rather than zero-sum advantage.';
    } else {
      behaviouralClue =
        'Counterparty desk briefings emphasise defensive floors, individual margin, or relative positioning over joint surplus.';
    }
  } else {
    const lastRound = state.rounds[state.rounds.length - 1];
    behaviouralClue = `Recent conduct (${lastRound.observedOpponentAction} observed in round ${lastRound.round}) and back-channel chatter narrow the field.`;
  }

  return {
    kind: 'channel-check',
    roundUsed: state.currentRound,
    headline: 'Channel check rules out 4 strategic objectives',
    evidence: `Eliminated profiles: ${eliminatedLabels}. Behavioural clue: ${behaviouralClue}`,
    eliminatedObjectives,
  };
}

function buildRegulatorySoundingFinding(state: RunState): DiligenceFinding {
  const { trust, stability, concentration } = state.macro;

  const tippingPoints: Array<{
    id: RegimeShiftId;
    label: string;
    distance: number;
    active: boolean;
    detail: string;
  }> = [
    {
      id: 'trust-collapse',
      label: 'Trust Collapse',
      distance: trust < 30 ? 0 : trust - 29,
      active: trust < 30,
      detail:
        trust < 30
          ? `already active (trust at ${trust}, below 30)`
          : `${trust - 29} pts above breach (trust at ${trust}, triggers < 30)`,
    },
    {
      id: 'systemic-fragility',
      label: 'Systemic Fragility',
      distance: stability < 30 ? 0 : stability - 29,
      active: stability < 30,
      detail:
        stability < 30
          ? `already active (stability at ${stability}, below 30)`
          : `${stability - 29} pts above breach (stability at ${stability}, triggers < 30)`,
    },
    {
      id: 'monopoly-capture',
      label: 'Monopoly Capture',
      distance: concentration >= 75 ? 0 : 75 - concentration,
      active: concentration >= 75,
      detail:
        concentration >= 75
          ? `already active (concentration at ${concentration}, >= 75)`
          : `${75 - concentration} pts below breach (concentration at ${concentration}, triggers >= 75)`,
    },
  ];

  const inactive = tippingPoints
    .filter((tp) => !tp.active)
    .sort((a, b) => a.distance - b.distance);
  const activeList = tippingPoints.filter((tp) => tp.active);

  const closest = inactive[0] ?? tippingPoints[0];
  const regimeHint =
    inactive.length > 0
      ? `Closest tipping point: ${closest.label} (${closest.detail}).`
      : 'All three macro tipping points are currently active.';

  const activeShiftText =
    state.activeRegimes.length > 0
      ? state.activeRegimes.map((r) => REGIME_SHIFT_SUMMARIES[r]).join(' ')
      : 'No macro regime shifts have triggered yet.';

  const modifierText =
    state.config.modifiers.length > 0
      ? state.config.modifiers.map((m) => MODIFIER_SUMMARIES[m]).join(' ')
      : 'Standard payoff symmetry applies with no structural modifiers.';

  const activePrefix =
    activeList.length > 0 && inactive.length > 0
      ? `Active regimes (${activeList.map((a) => a.label).join(', ')}). `
      : '';

  return {
    kind: 'regulatory-sounding',
    roundUsed: state.currentRound,
    headline:
      inactive.length > 0
        ? `Regulatory sounding: ${closest.label} is ${closest.distance} pts away`
        : 'Regulatory sounding: all macro tipping points breached',
    evidence: `${activePrefix}${regimeHint} Incentive shift: ${activeShiftText} ${modifierText}`,
    regimeHint,
  };
}

export function executeDiligence(
  input: ExecuteDiligenceInput,
): ExecuteDiligenceResult {
  const { state, kind, rng } = input;

  if (state.diligence.tokensRemaining <= 0) {
    throw new Error('No diligence tokens remaining.');
  }
  if (state.diligence.usedKinds.includes(kind)) {
    throw new Error(`Diligence check "${kind}" has already been used.`);
  }

  const nextFloat = createFloatGenerator(state, kind, rng);

  let finding: DiligenceFinding;
  if (kind === 'filings-check') {
    finding = buildFilingsCheckFinding(state);
  } else if (kind === 'channel-check') {
    finding = buildChannelCheckFinding(state, nextFloat);
  } else {
    finding = buildRegulatorySoundingFinding(state);
  }

  const diligence: DiligenceState = {
    tokensRemaining: state.diligence.tokensRemaining - 1,
    maxTokens: state.diligence.maxTokens,
    usedKinds: [...state.diligence.usedKinds, kind],
    findings: [...state.diligence.findings, finding],
  };

  return {
    diligence,
    finding,
  };
}
