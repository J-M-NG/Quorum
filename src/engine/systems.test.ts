import { describe, expect, it } from 'vitest';
import {
  LENS_META,
  OBJECTIVE_META,
  chooseOpponentAction,
} from './agents';
import {
  canUseDiligence,
  createInitialDiligence,
  executeDiligence,
} from './diligence';
import {
  REGIME_META,
  applyMacroTransition,
  clampGauge,
  classifyActionId,
  evaluateRegimes,
  getRegimeMeta,
  getRegimePayoffAdjustment,
} from './macroState';
import {
  evaluateOpponentPrincipalStep,
  evaluatePlayerMandateStep,
} from './principalAgent';
import type {
  ArchetypeDefinition,
  LensId,
  MandateState,
  ObjectiveId,
  OpponentPrincipalState,
  RoundRecord,
  RunState,
} from './types';

const fixturePD: ArchetypeDefinition = {
  id: 'prisoners-dilemma',
  name: 'Prisoners Dilemma Fixture',
  summary: '2x2 tension between mutual cooperation and unilateral defection.',
  actions: [
    { id: 'cooperate', category: 'cooperative', defaultLabel: 'Cooperate' },
    { id: 'defect', category: 'defective', defaultLabel: 'Defect' },
  ],
  payoffMatrix: {
    cooperate: {
      cooperate: { player: 4, opponent: 4 },
      defect: { player: 0, opponent: 7 },
    },
    defect: {
      cooperate: { player: 7, opponent: 0 },
      defect: { player: 2, opponent: 2 },
    },
  },
  macroImpact: (playerAction, opponentAction) => {
    if (playerAction === 'cooperate' && opponentAction === 'cooperate') {
      return { trust: 4, stability: 3, concentration: -2 };
    }
    if (playerAction === 'defect' && opponentAction === 'defect') {
      return { trust: -5, stability: -4, concentration: 2 };
    }
    return { trust: -6, stability: -3, concentration: 3 };
  },
};

const fixtureStagHunt: ArchetypeDefinition = {
  id: 'stag-hunt',
  name: 'Stag Hunt Fixture',
  summary: '2x2 coordination game contrasting risky joint reward with safe solo return.',
  actions: [
    { id: 'stag', category: 'cooperative', defaultLabel: 'Hunt Stag' },
    { id: 'hare', category: 'defective', defaultLabel: 'Hunt Hare' },
  ],
  payoffMatrix: {
    stag: {
      stag: { player: 6, opponent: 6 },
      hare: { player: 0, opponent: 4 },
    },
    hare: {
      stag: { player: 4, opponent: 0 },
      hare: { player: 3, opponent: 3 },
    },
  },
  macroImpact: (playerAction, opponentAction) => {
    if (playerAction === 'stag' && opponentAction === 'stag') {
      return { trust: 5, stability: 4, concentration: -1 };
    }
    if (playerAction === 'hare' && opponentAction === 'hare') {
      return { trust: -1, stability: 0, concentration: 2 };
    }
    return { trust: -3, stability: -2, concentration: 3 };
  },
};

const fixturePublicGoods: ArchetypeDefinition = {
  id: 'public-goods',
  name: 'Public Goods Fixture',
  summary: '3x3 dilemma with full contribution, partial hedge, and free-riding.',
  actions: [
    { id: 'full', category: 'cooperative', defaultLabel: 'Full Contribution' },
    { id: 'partial', category: 'mixed', defaultLabel: 'Partial Hedge' },
    { id: 'free-ride', category: 'defective', defaultLabel: 'Free Ride' },
  ],
  payoffMatrix: {
    full: {
      full: { player: 6, opponent: 6 },
      partial: { player: 4, opponent: 5 },
      'free-ride': { player: 0, opponent: 8 },
    },
    partial: {
      full: { player: 5, opponent: 4 },
      partial: { player: 4, opponent: 4 },
      'free-ride': { player: 2, opponent: 6 },
    },
    'free-ride': {
      full: { player: 8, opponent: 0 },
      partial: { player: 6, opponent: 2 },
      'free-ride': { player: 2, opponent: 2 },
    },
  },
  macroImpact: (playerAction, opponentAction) => {
    if (playerAction === 'full' && opponentAction === 'full') {
      return { trust: 5, stability: 4, concentration: -3 };
    }
    if (playerAction === 'partial' && opponentAction === 'partial') {
      return { trust: 2, stability: 2, concentration: 0 };
    }
    if (playerAction === 'free-ride' && opponentAction === 'free-ride') {
      return { trust: -5, stability: -4, concentration: 4 };
    }
    if (playerAction === 'free-ride' || opponentAction === 'free-ride') {
      return { trust: -6, stability: -4, concentration: 5 };
    }
    return { trust: 1, stability: 1, concentration: 1 };
  },
};

function makeRoundRecord(
  round: number,
  playerAction: string,
  opponentAction: string,
): RoundRecord {
  return {
    round,
    playerAction,
    opponentAction,
    observedOpponentAction: opponentAction,
    signalNoisy: false,
    playerPayoff: 4,
    opponentPayoff: 4,
    paretoOptimalPlayerPayoff: 6,
    mandateBefore: 55,
    mandateAfter: 55,
    mandateDelta: 0,
    mandateReason: 'fixture',
    opponentPrincipalOverride: false,
    macroBefore: { trust: 60, stability: 60, concentration: 40 },
    macroAfter: { trust: 60, stability: 60, concentration: 40 },
    activeRegimes: [],
    newlyTriggeredRegimes: [],
    narrativeNote: 'fixture round',
  };
}

function makeFixtureRunState(overrides: Partial<RunState> = {}): RunState {
  const initialMandate: MandateState = {
    score: 55,
    floor: 25,
    principalLabel: 'Board Investment Committee',
    principalBias: 'short-term-returns',
    revoked: false,
    revokedRound: null,
    lastDelta: 0,
    lastReason: 'Initial mandate',
  };

  const initialOpponentPrincipal: OpponentPrincipalState = {
    pressure: 35,
    pressureThreshold: 65,
    principalLabel: 'Counterparty Oversight Board',
    overrideActive: false,
    overrideCount: 0,
  };

  return {
    config: {
      seed: 'quorum-test-seed-01',
      isDailySeed: false,
      totalRounds: 8,
      checkpointAfterRound: 4,
      scenario: {
        id: 'fixture-scenario',
        domain: 'corporate',
        domainLabel: 'Corporate',
        archetype: 'prisoners-dilemma',
        title: 'Fixture Scenario',
        framing: 'Fixture framing',
        playerRole: 'Lead Negotiator',
        counterpartyName: 'Northbridge Holdings',
        counterpartyPublicBrief: 'Fixture brief',
        playerPrincipalLabel: 'Board Investment Committee',
        playerPrincipalBias: 'short-term-returns',
        opponentPrincipalLabel: 'Counterparty Oversight Board',
        actionCopy: {
          cooperate: {
            label: 'Cooperate',
            shortLabel: 'Coop',
            description: 'Cooperative posture',
          },
          defect: {
            label: 'Defect',
            shortLabel: 'Defect',
            description: 'Defective posture',
          },
        },
        diligencePrompts: {
          'filings-check': { label: 'Filings Check', scope: 'Governance' },
          'channel-check': { label: 'Channel Check', scope: 'Operations' },
          'regulatory-sounding': { label: 'Regulatory Sounding', scope: 'Macro' },
        },
      },
      modifiers: ['asymmetric-stakes', 'shadow-of-the-future'],
      opponentProfile: {
        objective: 'reciprocator',
        lens: 'loss-aversion',
        initialPressure: 35,
        pressureThreshold: 65,
      },
      initialMacro: { trust: 55, stability: 50, concentration: 45 },
      initialMandate,
      initialOpponentPrincipal,
    },
    phase: 'playing',
    currentRound: 2,
    playerTotal: 4,
    opponentTotal: 4,
    mandate: initialMandate,
    opponentPrincipal: initialOpponentPrincipal,
    macro: { trust: 36, stability: 48, concentration: 70 },
    activeRegimes: [],
    regimeEvents: [],
    diligence: createInitialDiligence(),
    rounds: [],
    hypothesis: null,
    debrief: null,
    ...overrides,
  };
}

describe('macroState', () => {
  it('exposes metadata for all 3 regime shifts and clamps gauges to 0..100', () => {
    expect(Object.keys(REGIME_META)).toHaveLength(3);
    expect(getRegimeMeta('trust-collapse').label).toBe('Trust Collapse');
    expect(getRegimeMeta('systemic-fragility').label).toBe('Systemic Fragility');
    expect(getRegimeMeta('monopoly-capture').label).toBe('Monopoly Capture');

    expect(clampGauge(-15)).toBe(0);
    expect(clampGauge(0)).toBe(0);
    expect(clampGauge(58)).toBe(58);
    expect(clampGauge(135)).toBe(100);
    expect(clampGauge(Number.NaN)).toBe(0);
  });

  it('evaluates exact tipping point thresholds without off-by-one drift', () => {
    expect(
      evaluateRegimes({ trust: 30, stability: 30, concentration: 74 }),
    ).toEqual([]);

    expect(
      evaluateRegimes({ trust: 29, stability: 30, concentration: 74 }),
    ).toEqual(['trust-collapse']);

    expect(
      evaluateRegimes({ trust: 30, stability: 29, concentration: 74 }),
    ).toEqual(['systemic-fragility']);

    expect(
      evaluateRegimes({ trust: 30, stability: 30, concentration: 75 }),
    ).toEqual(['monopoly-capture']);

    expect(
      evaluateRegimes({ trust: 10, stability: 15, concentration: 90 }),
    ).toEqual(['trust-collapse', 'systemic-fragility', 'monopoly-capture']);
  });

  it('transitions macro gauges and emits RegimeEvents only for newly triggered regimes', () => {
    const first = applyMacroTransition(
      { trust: 34, stability: 50, concentration: 72 },
      { trust: -8, stability: -4, concentration: 5 },
      [],
      3,
    );

    expect(first.macro).toEqual({ trust: 26, stability: 46, concentration: 77 });
    expect(first.activeRegimes).toEqual(['trust-collapse', 'monopoly-capture']);
    expect(first.newlyTriggeredRegimes).toEqual([
      'trust-collapse',
      'monopoly-capture',
    ]);
    expect(first.events).toHaveLength(2);
    expect(first.events[0].round).toBe(3);

    const second = applyMacroTransition(
      first.macro,
      { trust: -2, stability: -20, concentration: 2 },
      first.activeRegimes,
      4,
    );

    expect(second.activeRegimes).toEqual([
      'trust-collapse',
      'systemic-fragility',
      'monopoly-capture',
    ]);
    expect(second.newlyTriggeredRegimes).toEqual(['systemic-fragility']);
    expect(second.events).toHaveLength(1);
    expect(second.events[0].id).toBe('systemic-fragility');
    expect(second.events[0].round).toBe(4);
  });

  it('applies distinct regime payoff adjustments across archetypes', () => {
    expect(
      getRegimePayoffAdjustment([], 'cooperate', 'cooperate', 'prisoners-dilemma'),
    ).toEqual({ player: 0, opponent: 0 });

    expect(
      getRegimePayoffAdjustment(
        ['trust-collapse'],
        'stag',
        'hare',
        'stag-hunt',
      ),
    ).toEqual({ player: -2, opponent: 0 });

    expect(
      getRegimePayoffAdjustment(
        ['monopoly-capture'],
        'cooperate',
        'defect',
        'prisoners-dilemma',
      ),
    ).toEqual({ player: -1, opponent: 1 });

    expect(
      getRegimePayoffAdjustment(
        ['systemic-fragility'],
        'free-ride',
        'free-ride',
        'public-goods',
      ),
    ).toEqual({ player: -2, opponent: -2 });
  });

  it('classifies action IDs accurately across all 7 archetypes and flows them into regime adjustments', () => {
    expect(classifyActionId('cooperate')).toBe('cooperative');
    expect(classifyActionId('defect')).toBe('defective');

    expect(classifyActionId('stag')).toBe('cooperative');
    expect(classifyActionId('hare')).toBe('defective');

    expect(classifyActionId('full')).toBe('cooperative');
    expect(classifyActionId('partial')).toBe('mixed');
    expect(classifyActionId('free-ride')).toBe('defective');

    expect(classifyActionId('fair-split')).toBe('cooperative');
    expect(classifyActionId('firm-offer')).toBe('mixed');
    expect(classifyActionId('hardball-ultimatum')).toBe('defective');

    expect(classifyActionId('yield-dove')).toBe('cooperative');
    expect(classifyActionId('escalate-hawk')).toBe('defective');

    expect(classifyActionId('costly-signal')).toBe('cooperative');
    expect(classifyActionId('cheap-talk')).toBe('mixed');
    expect(classifyActionId('bluff-conceal')).toBe('defective');

    expect(classifyActionId('disciplined-bid')).toBe('cooperative');
    expect(classifyActionId('market-bid')).toBe('mixed');
    expect(classifyActionId('overbid-blitz')).toBe('defective');

    expect(
      getRegimePayoffAdjustment(
        ['monopoly-capture'],
        'fair-split',
        'hardball-ultimatum',
        'ultimatum',
      ),
    ).toEqual({ player: -1, opponent: 1 });

    expect(
      getRegimePayoffAdjustment(
        ['trust-collapse'],
        'yield-dove',
        'escalate-hawk',
        'hawk-dove',
      ),
    ).toEqual({ player: -1, opponent: 0 });

    expect(
      getRegimePayoffAdjustment(
        ['monopoly-capture'],
        'costly-signal',
        'bluff-conceal',
        'signalling',
      ),
    ).toEqual({ player: -1, opponent: 1 });

    expect(
      getRegimePayoffAdjustment(
        ['trust-collapse'],
        'disciplined-bid',
        'overbid-blitz',
        'sealed-bid-auction',
      ),
    ).toEqual({ player: -1, opponent: 0 });

    expect(
      getRegimePayoffAdjustment(
        ['trust-collapse'],
        'firm-offer',
        'cheap-talk',
        'signalling',
      ),
    ).toEqual({ player: 0, opponent: 0 });
  });
});

describe('principalAgent', () => {
  it('differentiates mandate trajectories across principal biases', () => {
    const baseMandate: MandateState = {
      score: 50,
      floor: 25,
      principalLabel: 'Mandate Principal',
      principalBias: 'short-term-returns',
      revoked: false,
      revokedRound: null,
      lastDelta: 0,
      lastReason: '',
    };

    const shortTerm = evaluatePlayerMandateStep({
      mandate: { ...baseMandate, principalBias: 'short-term-returns' },
      playerPayoff: 7,
      opponentPayoff: 0,
      playerAction: 'defect',
      opponentAction: 'cooperate',
      archetype: fixturePD,
      macroDelta: { trust: -6, stability: -3, concentration: 3 },
      activeRegimes: [],
      modifiers: [],
      round: 1,
    });

    const stabilityFirst = evaluatePlayerMandateStep({
      mandate: { ...baseMandate, principalBias: 'stability-first' },
      playerPayoff: 7,
      opponentPayoff: 0,
      playerAction: 'defect',
      opponentAction: 'cooperate',
      archetype: fixturePD,
      macroDelta: { trust: -6, stability: -3, concentration: 3 },
      activeRegimes: [],
      modifiers: [],
      round: 1,
    });

    const marketShare = evaluatePlayerMandateStep({
      mandate: { ...baseMandate, principalBias: 'market-share' },
      playerPayoff: 7,
      opponentPayoff: 0,
      playerAction: 'defect',
      opponentAction: 'cooperate',
      archetype: fixturePD,
      macroDelta: { trust: -6, stability: -3, concentration: 3 },
      activeRegimes: [],
      modifiers: [],
      round: 1,
    });

    expect(shortTerm.lastDelta).toBeGreaterThan(0);
    expect(stabilityFirst.lastDelta).toBeLessThan(0);
    expect(marketShare.lastDelta).toBeGreaterThan(shortTerm.lastDelta);
  });

  it('applies unilateral exploitation drag, systemic-fragility -6 drag, modifier tweaks, and revokes below floor', () => {
    const baseMandate: MandateState = {
      score: 40,
      floor: 25,
      principalLabel: 'Risk Committee',
      principalBias: 'short-term-returns',
      revoked: false,
      revokedRound: null,
      lastDelta: 0,
      lastReason: '',
    };

    const withoutFragility = evaluatePlayerMandateStep({
      mandate: baseMandate,
      playerPayoff: 0,
      opponentPayoff: 7,
      playerAction: 'cooperate',
      opponentAction: 'defect',
      archetype: fixturePD,
      macroDelta: { trust: -6, stability: -3, concentration: 3 },
      activeRegimes: [],
      modifiers: ['asymmetric-stakes'],
      round: 3,
    });

    const withFragility = evaluatePlayerMandateStep({
      mandate: baseMandate,
      playerPayoff: 0,
      opponentPayoff: 7,
      playerAction: 'cooperate',
      opponentAction: 'defect',
      archetype: fixturePD,
      macroDelta: { trust: -6, stability: -3, concentration: 3 },
      activeRegimes: ['systemic-fragility'],
      modifiers: ['asymmetric-stakes'],
      round: 3,
    });

    expect(withFragility.lastDelta - withoutFragility.lastDelta).toBe(-6);
    expect(withFragility.score).toBeLessThan(25);
    expect(withFragility.revoked).toBe(true);
    expect(withFragility.revokedRound).toBe(3);

    const withShadow = evaluatePlayerMandateStep({
      mandate: { ...baseMandate, score: 98, principalBias: 'stability-first' },
      playerPayoff: 4,
      opponentPayoff: 4,
      playerAction: 'cooperate',
      opponentAction: 'cooperate',
      archetype: fixturePD,
      macroDelta: { trust: 4, stability: 3, concentration: -2 },
      activeRegimes: [],
      modifiers: ['shadow-of-the-future'],
      round: 4,
    });
    expect(withShadow.score).toBe(100);
    expect(withShadow.revoked).toBe(false);
  });

  it('applies mandate adjustments for exit-option, third-party-audit, capital-lock-in, and winner-takes-most', () => {
    const baseMandate: MandateState = {
      score: 55,
      floor: 25,
      principalLabel: 'Mandate Principal',
      principalBias: 'short-term-returns',
      revoked: false,
      revokedRound: null,
      lastDelta: 0,
      lastReason: '',
    };

    const exploitedBase = evaluatePlayerMandateStep({
      mandate: baseMandate,
      playerPayoff: 0,
      opponentPayoff: 7,
      playerAction: 'cooperate',
      opponentAction: 'defect',
      archetype: fixturePD,
      macroDelta: { trust: -6, stability: -3, concentration: 3 },
      activeRegimes: [],
      modifiers: [],
      round: 2,
    });
    const exploitedWithExit = evaluatePlayerMandateStep({
      mandate: baseMandate,
      playerPayoff: 0,
      opponentPayoff: 7,
      playerAction: 'cooperate',
      opponentAction: 'defect',
      archetype: fixturePD,
      macroDelta: { trust: -6, stability: -3, concentration: 3 },
      activeRegimes: [],
      modifiers: ['exit-option'],
      round: 2,
    });
    expect(exploitedWithExit.lastDelta - exploitedBase.lastDelta).toBe(4);

    const normalBase = evaluatePlayerMandateStep({
      mandate: baseMandate,
      playerPayoff: 4,
      opponentPayoff: 4,
      playerAction: 'cooperate',
      opponentAction: 'cooperate',
      archetype: fixturePD,
      macroDelta: { trust: 4, stability: 3, concentration: -2 },
      activeRegimes: [],
      modifiers: [],
      round: 2,
    });
    const normalWithExit = evaluatePlayerMandateStep({
      mandate: baseMandate,
      playerPayoff: 4,
      opponentPayoff: 4,
      playerAction: 'cooperate',
      opponentAction: 'cooperate',
      archetype: fixturePD,
      macroDelta: { trust: 4, stability: 3, concentration: -2 },
      activeRegimes: [],
      modifiers: ['exit-option'],
      round: 2,
    });
    expect(normalWithExit.lastDelta - normalBase.lastDelta).toBe(0);

    const auditCoop = evaluatePlayerMandateStep({
      mandate: baseMandate,
      playerPayoff: 4,
      opponentPayoff: 4,
      playerAction: 'cooperate',
      opponentAction: 'cooperate',
      archetype: fixturePD,
      macroDelta: { trust: 4, stability: 3, concentration: -2 },
      activeRegimes: [],
      modifiers: ['third-party-audit'],
      round: 2,
    });
    expect(auditCoop.lastDelta - normalBase.lastDelta).toBe(1);

    const defectBase = evaluatePlayerMandateStep({
      mandate: baseMandate,
      playerPayoff: 2,
      opponentPayoff: 2,
      playerAction: 'defect',
      opponentAction: 'defect',
      archetype: fixturePD,
      macroDelta: { trust: -5, stability: -4, concentration: 2 },
      activeRegimes: [],
      modifiers: [],
      round: 2,
    });
    const auditDefect = evaluatePlayerMandateStep({
      mandate: baseMandate,
      playerPayoff: 2,
      opponentPayoff: 2,
      playerAction: 'defect',
      opponentAction: 'defect',
      archetype: fixturePD,
      macroDelta: { trust: -5, stability: -4, concentration: 2 },
      activeRegimes: [],
      modifiers: ['third-party-audit'],
      round: 2,
    });
    expect(auditDefect.lastDelta - defectBase.lastDelta).toBe(-2);

    const mixedBase = evaluatePlayerMandateStep({
      mandate: baseMandate,
      playerPayoff: 4,
      opponentPayoff: 4,
      playerAction: 'partial',
      opponentAction: 'partial',
      archetype: fixturePublicGoods,
      macroDelta: { trust: 2, stability: 2, concentration: 0 },
      activeRegimes: [],
      modifiers: [],
      round: 2,
    });
    const auditMixed = evaluatePlayerMandateStep({
      mandate: baseMandate,
      playerPayoff: 4,
      opponentPayoff: 4,
      playerAction: 'partial',
      opponentAction: 'partial',
      archetype: fixturePublicGoods,
      macroDelta: { trust: 2, stability: 2, concentration: 0 },
      activeRegimes: [],
      modifiers: ['third-party-audit'],
      round: 2,
    });
    expect(auditMixed.lastDelta - mixedBase.lastDelta).toBe(0);

    const lockInHigh = evaluatePlayerMandateStep({
      mandate: baseMandate,
      playerPayoff: 4,
      opponentPayoff: 4,
      playerAction: 'cooperate',
      opponentAction: 'cooperate',
      archetype: fixturePD,
      macroDelta: { trust: 4, stability: 3, concentration: -2 },
      activeRegimes: [],
      modifiers: ['capital-lock-in'],
      round: 2,
    });
    expect(lockInHigh.lastDelta - normalBase.lastDelta).toBe(1);

    const lockInMid = evaluatePlayerMandateStep({
      mandate: baseMandate,
      playerPayoff: 2,
      opponentPayoff: 2,
      playerAction: 'defect',
      opponentAction: 'defect',
      archetype: fixturePD,
      macroDelta: { trust: -5, stability: -4, concentration: 2 },
      activeRegimes: [],
      modifiers: ['capital-lock-in'],
      round: 2,
    });
    expect(lockInMid.lastDelta - defectBase.lastDelta).toBe(0);

    const lockInLow = evaluatePlayerMandateStep({
      mandate: baseMandate,
      playerPayoff: 1,
      opponentPayoff: 5,
      playerAction: 'cooperate',
      opponentAction: 'defect',
      archetype: fixturePD,
      macroDelta: { trust: -6, stability: -3, concentration: 3 },
      activeRegimes: [],
      modifiers: ['capital-lock-in'],
      round: 2,
    });
    const lowBase = evaluatePlayerMandateStep({
      mandate: baseMandate,
      playerPayoff: 1,
      opponentPayoff: 5,
      playerAction: 'cooperate',
      opponentAction: 'defect',
      archetype: fixturePD,
      macroDelta: { trust: -6, stability: -3, concentration: 3 },
      activeRegimes: [],
      modifiers: [],
      round: 2,
    });
    expect(lockInLow.lastDelta - lowBase.lastDelta).toBe(-1);

    const leadBase = evaluatePlayerMandateStep({
      mandate: baseMandate,
      playerPayoff: 7,
      opponentPayoff: 0,
      playerAction: 'defect',
      opponentAction: 'cooperate',
      archetype: fixturePD,
      macroDelta: { trust: -6, stability: -3, concentration: 3 },
      activeRegimes: [],
      modifiers: [],
      round: 2,
    });
    const wtmLead = evaluatePlayerMandateStep({
      mandate: baseMandate,
      playerPayoff: 7,
      opponentPayoff: 0,
      playerAction: 'defect',
      opponentAction: 'cooperate',
      archetype: fixturePD,
      macroDelta: { trust: -6, stability: -3, concentration: 3 },
      activeRegimes: [],
      modifiers: ['winner-takes-most'],
      round: 2,
    });
    expect(wtmLead.lastDelta - leadBase.lastDelta).toBe(2);

    const wtmTrail = evaluatePlayerMandateStep({
      mandate: baseMandate,
      playerPayoff: 1,
      opponentPayoff: 5,
      playerAction: 'cooperate',
      opponentAction: 'defect',
      archetype: fixturePD,
      macroDelta: { trust: -6, stability: -3, concentration: 3 },
      activeRegimes: [],
      modifiers: ['winner-takes-most'],
      round: 2,
    });
    expect(wtmTrail.lastDelta - lowBase.lastDelta).toBe(-2);

    const wtmEven = evaluatePlayerMandateStep({
      mandate: baseMandate,
      playerPayoff: 4,
      opponentPayoff: 4,
      playerAction: 'cooperate',
      opponentAction: 'cooperate',
      archetype: fixturePD,
      macroDelta: { trust: 4, stability: 3, concentration: -2 },
      activeRegimes: [],
      modifiers: ['winner-takes-most'],
      round: 2,
    });
    expect(wtmEven.lastDelta - normalBase.lastDelta).toBe(0);
  });

  it('updates opponent principal pressure, triggers overrideActive at threshold, and preserves overrideCount', () => {
    const initialPrincipal: OpponentPrincipalState = {
      pressure: 45,
      pressureThreshold: 65,
      principalLabel: 'Oversight Board',
      overrideActive: false,
      overrideCount: 2,
    };

    const escalated = evaluateOpponentPrincipalStep({
      principal: initialPrincipal,
      playerPayoff: 7,
      opponentPayoff: 0,
      macro: { trust: 25, stability: 25, concentration: 50 },
      activeRegimes: ['trust-collapse', 'systemic-fragility'],
      round: 5,
    });

    expect(escalated.pressure).toBeGreaterThanOrEqual(65);
    expect(escalated.pressure).toBeLessThanOrEqual(100);
    expect(escalated.overrideActive).toBe(true);
    expect(escalated.overrideCount).toBe(2);

    const cooled = evaluateOpponentPrincipalStep({
      principal: escalated,
      playerPayoff: 0,
      opponentPayoff: 7,
      macro: { trust: 75, stability: 75, concentration: 40 },
      activeRegimes: [],
      round: 6,
    });

    expect(cooled.pressure).toBeLessThan(escalated.pressure);
    expect(cooled.overrideCount).toBe(2);
  });
});

describe('diligence', () => {
  it('enforces the 2-token cap and rejects duplicate checks', () => {
    let state = makeFixtureRunState();
    expect(state.diligence.maxTokens).toBe(2);
    expect(state.diligence.tokensRemaining).toBe(2);
    expect(canUseDiligence(state, 'filings-check')).toBe(true);

    const first = executeDiligence({ state, kind: 'filings-check' });
    expect(first.diligence.tokensRemaining).toBe(1);
    expect(first.finding.implicatedLens).toBe('loss-aversion');
    expect(first.finding.evidence).toContain('Moderate');

    const nearThresholdState = makeFixtureRunState({
      opponentPrincipal: {
        ...state.opponentPrincipal,
        pressure: 55,
      },
    });
    const elevatedCheck = executeDiligence({
      state: nearThresholdState,
      kind: 'filings-check',
    });
    expect(elevatedCheck.finding.evidence).toContain('Elevated');

    state = { ...state, diligence: first.diligence };
    expect(canUseDiligence(state, 'filings-check')).toBe(false);
    expect(() =>
      executeDiligence({ state, kind: 'filings-check' }),
    ).toThrowError();

    const second = executeDiligence({ state, kind: 'regulatory-sounding' });
    expect(second.diligence.tokensRemaining).toBe(0);
    expect(second.finding.regimeHint).toContain('Monopoly Capture');
    expect(second.finding.evidence).toContain('Asymmetric stakes');

    state = { ...state, diligence: second.diligence };
    expect(canUseDiligence(state, 'channel-check')).toBe(false);
    expect(() =>
      executeDiligence({ state, kind: 'channel-check' }),
    ).toThrowError();
  });

  it('never eliminates the true opponent objective across all 8 profiles and remains deterministic', () => {
    const objectives: ObjectiveId[] = [
      'utilitarian',
      'realist',
      'deontologist',
      'reciprocator',
      'rawlsian',
      'egoist',
      'virtue-steward',
      'opportunist',
    ];

    for (const objective of objectives) {
      const state = makeFixtureRunState();
      state.config.seed = `seed-${objective}`;
      state.config.opponentProfile = {
        ...state.config.opponentProfile,
        objective,
      };

      const resA = executeDiligence({ state, kind: 'channel-check' });
      const resB = executeDiligence({ state, kind: 'channel-check' });

      expect(resA.finding.headline).toBe(
        'Channel check rules out 4 strategic objectives',
      );
      expect(resA.finding.eliminatedObjectives).toEqual(
        resB.finding.eliminatedObjectives,
      );
      const eliminated = resA.finding.eliminatedObjectives ?? [];
      expect(eliminated).toHaveLength(4);
      expect(new Set(eliminated).size).toBe(4);
      expect(eliminated).not.toContain(objective);
    }

    const virtueState = makeFixtureRunState();
    virtueState.config.opponentProfile = {
      ...virtueState.config.opponentProfile,
      objective: 'virtue-steward',
    };
    const virtueCheck = executeDiligence({
      state: virtueState,
      kind: 'channel-check',
    });
    expect(virtueCheck.finding.evidence).toContain(
      'joint durability or baseline conduct norms',
    );

    const customRngState = makeFixtureRunState();
    const withCustomRng = executeDiligence({
      state: customRngState,
      kind: 'channel-check',
      rng: () => 0.25,
    });
    expect(withCustomRng.finding.eliminatedObjectives).toHaveLength(4);
    expect(withCustomRng.finding.eliminatedObjectives).not.toContain(
      customRngState.config.opponentProfile.objective,
    );
  });

  it('supports new lenses and modifiers in filings-check and regulatory-sounding', () => {
    const state = makeFixtureRunState();
    state.config.opponentProfile = {
      ...state.config.opponentProfile,
      lens: 'institutional-inertia',
    };
    state.config.modifiers = [
      'exit-option',
      'third-party-audit',
      'capital-lock-in',
      'winner-takes-most',
    ];

    const filings = executeDiligence({ state, kind: 'filings-check' });
    expect(filings.finding.headline).toContain('Institutional Inertia');
    expect(filings.finding.implicatedLens).toBe('institutional-inertia');

    const sounding = executeDiligence({ state, kind: 'regulatory-sounding' });
    expect(sounding.finding.evidence).toContain('Exit option');
    expect(sounding.finding.evidence).toContain('Third-party audit');
    expect(sounding.finding.evidence).toContain('Capital lock-in');
    expect(sounding.finding.evidence).toContain('Winner-takes-most');
  });
});

describe('compound agents (8 objectives x 5 lenses)', () => {
  it('defines metadata for all 8 objectives and 5 lenses', () => {
    expect(Object.keys(OBJECTIVE_META)).toHaveLength(8);
    expect(Object.keys(LENS_META)).toHaveLength(5);
    expect(OBJECTIVE_META['virtue-steward'].name).toBe('Virtue Steward');
    expect(OBJECTIVE_META.opportunist.name).toBe('Opportunist');
    expect(LENS_META.overconfidence.name).toBe('Overconfidence');
    expect(LENS_META['institutional-inertia'].name).toBe('Institutional Inertia');
  });

  it('produces distinct choices across objectives on both 2x2 and 3x3 archetypes', () => {
    const basePrincipal: OpponentPrincipalState = {
      pressure: 25,
      pressureThreshold: 70,
      principalLabel: 'Oversight',
      overrideActive: false,
      overrideCount: 0,
    };

    const pdRoundAfterDefection = [makeRoundRecord(1, 'defect', 'cooperate')];

    const deontologistPD = chooseOpponentAction({
      archetype: fixturePD,
      profile: {
        objective: 'deontologist',
        lens: 'regulatory-capture',
        initialPressure: 25,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: pdRoundAfterDefection,
      round: 2,
    });

    const reciprocatorPD = chooseOpponentAction({
      archetype: fixturePD,
      profile: {
        objective: 'reciprocator',
        lens: 'regulatory-capture',
        initialPressure: 25,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: pdRoundAfterDefection,
      round: 2,
    });

    const utilitarianPD = chooseOpponentAction({
      archetype: fixturePD,
      profile: {
        objective: 'utilitarian',
        lens: 'regulatory-capture',
        initialPressure: 25,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: pdRoundAfterDefection,
      round: 2,
    });

    const rawlsianPD = chooseOpponentAction({
      archetype: fixturePD,
      profile: {
        objective: 'rawlsian',
        lens: 'regulatory-capture',
        initialPressure: 25,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: pdRoundAfterDefection,
      round: 2,
    });

    expect(deontologistPD.action).toBe('cooperate');
    expect(utilitarianPD.action).toBe('cooperate');
    expect(reciprocatorPD.action).toBe('defect');
    expect(rawlsianPD.action).toBe('defect');

    const egoistStag = chooseOpponentAction({
      archetype: fixtureStagHunt,
      profile: {
        objective: 'egoist',
        lens: 'quarterly-board',
        initialPressure: 25,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [],
      round: 1,
    });

    const realistStag = chooseOpponentAction({
      archetype: fixtureStagHunt,
      profile: {
        objective: 'realist',
        lens: 'quarterly-board',
        initialPressure: 25,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [],
      round: 1,
    });

    expect(egoistStag.action).toBe('stag');
    expect(realistStag.action).toBe('hare');

    const pgUtilitarian = chooseOpponentAction({
      archetype: fixturePublicGoods,
      profile: {
        objective: 'utilitarian',
        lens: 'regulatory-capture',
        initialPressure: 25,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [],
      round: 1,
    });

    const pgRawlsian = chooseOpponentAction({
      archetype: fixturePublicGoods,
      profile: {
        objective: 'rawlsian',
        lens: 'regulatory-capture',
        initialPressure: 25,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [],
      round: 1,
    });

    const pgEgoist = chooseOpponentAction({
      archetype: fixturePublicGoods,
      profile: {
        objective: 'egoist',
        lens: 'regulatory-capture',
        initialPressure: 25,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [],
      round: 1,
    });

    expect(pgUtilitarian.action).toBe('full');
    expect(pgRawlsian.action).toBe('partial');
    expect(pgEgoist.action).toBe('free-ride');
  });

  it('produces distinct choices across all 3 lenses on 2x2 and 3x3 archetypes', () => {
    const basePrincipal: OpponentPrincipalState = {
      pressure: 20,
      pressureThreshold: 70,
      principalLabel: 'Oversight',
      overrideActive: false,
      overrideCount: 0,
    };

    const lenses: LensId[] = [
      'regulatory-capture',
      'loss-aversion',
      'quarterly-board',
    ];

    const pgChoices = lenses.map((lens) =>
      chooseOpponentAction({
        archetype: fixturePublicGoods,
        profile: {
          objective: 'utilitarian',
          lens,
          initialPressure: 20,
          pressureThreshold: 70,
        },
        principal: basePrincipal,
        modifiers: [],
        activeRegimes: [],
        rounds: [],
        round: 1,
      }).action,
    );

    expect(pgChoices).toEqual(['full', 'partial', 'free-ride']);

    const pdRegCap = chooseOpponentAction({
      archetype: fixturePD,
      profile: {
        objective: 'utilitarian',
        lens: 'regulatory-capture',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [],
      round: 1,
    });

    const pdBoard = chooseOpponentAction({
      archetype: fixturePD,
      profile: {
        objective: 'utilitarian',
        lens: 'quarterly-board',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [],
      round: 1,
    });

    expect(pdRegCap.action).toBe('cooperate');
    expect(pdBoard.action).toBe('defect');
  });

  it('overrides toward defensive or extractive action when principal.overrideActive is true', () => {
    const activeOverridePrincipal: OpponentPrincipalState = {
      pressure: 80,
      pressureThreshold: 65,
      principalLabel: 'Oversight Board',
      overrideActive: true,
      overrideCount: 1,
    };

    const pdOverride = chooseOpponentAction({
      archetype: fixturePD,
      profile: {
        objective: 'deontologist',
        lens: 'loss-aversion',
        initialPressure: 30,
        pressureThreshold: 65,
      },
      principal: activeOverridePrincipal,
      modifiers: ['shadow-of-the-future'],
      activeRegimes: [],
      rounds: [makeRoundRecord(1, 'cooperate', 'cooperate')],
      round: 2,
    });

    const pgOverride = chooseOpponentAction({
      archetype: fixturePublicGoods,
      profile: {
        objective: 'deontologist',
        lens: 'regulatory-capture',
        initialPressure: 30,
        pressureThreshold: 65,
      },
      principal: activeOverridePrincipal,
      modifiers: ['shadow-of-the-future'],
      activeRegimes: [],
      rounds: [makeRoundRecord(1, 'full', 'full')],
      round: 2,
    });

    expect(pdOverride.principalOverrode).toBe(true);
    expect(pdOverride.action).toBe('defect');
    expect(pgOverride.principalOverrode).toBe(true);
    expect(pgOverride.action).toBe('free-ride');
  });

  it('executes virtue-steward with systemic legitimacy and proportional restraint', () => {
    const basePrincipal: OpponentPrincipalState = {
      pressure: 20,
      pressureThreshold: 70,
      principalLabel: 'Oversight',
      overrideActive: false,
      overrideCount: 0,
    };

    const pdVirtue = chooseOpponentAction({
      archetype: fixturePD,
      profile: {
        objective: 'virtue-steward',
        lens: 'quarterly-board',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [],
      round: 1,
    });
    expect(pdVirtue.action).toBe('cooperate');

    const pgVirtueCoop = chooseOpponentAction({
      archetype: fixturePublicGoods,
      profile: {
        objective: 'virtue-steward',
        lens: 'regulatory-capture',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [],
      round: 1,
    });
    expect(pgVirtueCoop.action).toBe('full');

    const pgVirtueRestrained = chooseOpponentAction({
      archetype: fixturePublicGoods,
      profile: {
        objective: 'virtue-steward',
        lens: 'loss-aversion',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [],
      round: 1,
    });
    expect(pgVirtueRestrained.action).toBe('partial');

    const pgVirtueAfterDefection = chooseOpponentAction({
      archetype: fixturePublicGoods,
      profile: {
        objective: 'virtue-steward',
        lens: 'regulatory-capture',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [makeRoundRecord(1, 'free-ride', 'full')],
      round: 2,
    });
    expect(pgVirtueAfterDefection.action).not.toBe('free-ride');
  });

  it('executes opportunist with early cooperation and sharp late-round or repeated-cooperation pivot', () => {
    const basePrincipal: OpponentPrincipalState = {
      pressure: 20,
      pressureThreshold: 70,
      principalLabel: 'Oversight',
      overrideActive: false,
      overrideCount: 0,
    };

    const earlyRound1 = chooseOpponentAction({
      archetype: fixturePD,
      profile: {
        objective: 'opportunist',
        lens: 'regulatory-capture',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [],
      round: 1,
    });
    expect(earlyRound1.action).toBe('cooperate');

    const earlyRound2 = chooseOpponentAction({
      archetype: fixturePD,
      profile: {
        objective: 'opportunist',
        lens: 'regulatory-capture',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [makeRoundRecord(1, 'cooperate', 'cooperate')],
      round: 2,
    });
    expect(earlyRound2.action).toBe('cooperate');

    const repeatedCoopPivot = chooseOpponentAction({
      archetype: fixturePD,
      profile: {
        objective: 'opportunist',
        lens: 'regulatory-capture',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [
        makeRoundRecord(1, 'cooperate', 'cooperate'),
        makeRoundRecord(2, 'cooperate', 'cooperate'),
      ],
      round: 3,
    });
    expect(repeatedCoopPivot.action).toBe('defect');

    const lateRoundPivotPD = chooseOpponentAction({
      archetype: fixturePD,
      profile: {
        objective: 'opportunist',
        lens: 'regulatory-capture',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [
        makeRoundRecord(1, 'defect', 'cooperate'),
        makeRoundRecord(2, 'cooperate', 'cooperate'),
        makeRoundRecord(3, 'defect', 'cooperate'),
      ],
      round: 4,
    });
    expect(lateRoundPivotPD.action).toBe('defect');

    const lateRoundPivotPG = chooseOpponentAction({
      archetype: fixturePublicGoods,
      profile: {
        objective: 'opportunist',
        lens: 'loss-aversion',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [],
      round: 4,
    });
    expect(lateRoundPivotPG.action).toBe('free-ride');
  });

  it('executes overconfidence lens by favouring best-case upside and assertive plays', () => {
    const basePrincipal: OpponentPrincipalState = {
      pressure: 20,
      pressureThreshold: 70,
      principalLabel: 'Oversight',
      overrideActive: false,
      overrideCount: 0,
    };

    const pdOverconfident = chooseOpponentAction({
      archetype: fixturePD,
      profile: {
        objective: 'utilitarian',
        lens: 'overconfidence',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [],
      round: 1,
    });
    expect(pdOverconfident.action).toBe('defect');

    const pgOverconfident = chooseOpponentAction({
      archetype: fixturePublicGoods,
      profile: {
        objective: 'utilitarian',
        lens: 'overconfidence',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [],
      round: 1,
    });
    expect(pgOverconfident.action).toBe('free-ride');

    const fixtureHawkDove: ArchetypeDefinition = {
      id: 'hawk-dove',
      name: 'Hawk-Dove Fixture',
      summary: 'Brinkmanship between yielding and escalation.',
      actions: [
        { id: 'yield-dove', category: 'cooperative', defaultLabel: 'Yield' },
        { id: 'escalate-hawk', category: 'defective', defaultLabel: 'Escalate' },
      ],
      payoffMatrix: {
        'yield-dove': {
          'yield-dove': { player: 4, opponent: 4 },
          'escalate-hawk': { player: 1, opponent: 7 },
        },
        'escalate-hawk': {
          'yield-dove': { player: 7, opponent: 1 },
          'escalate-hawk': { player: 0, opponent: 0 },
        },
      },
      macroImpact: (playerAction, opponentAction) => {
        if (playerAction === 'yield-dove' && opponentAction === 'yield-dove') {
          return { trust: 3, stability: 3, concentration: 0 };
        }
        if (playerAction === 'escalate-hawk' && opponentAction === 'escalate-hawk') {
          return { trust: -6, stability: -6, concentration: 2 };
        }
        return { trust: -3, stability: -2, concentration: 3 };
      },
    };

    const hdLossAverse = chooseOpponentAction({
      archetype: fixtureHawkDove,
      profile: {
        objective: 'utilitarian',
        lens: 'loss-aversion',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [],
      round: 1,
    });
    const hdOverconfident = chooseOpponentAction({
      archetype: fixtureHawkDove,
      profile: {
        objective: 'utilitarian',
        lens: 'overconfidence',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [],
      round: 1,
    });

    expect(hdLossAverse.action).toBe('yield-dove');
    expect(hdOverconfident.action).toBe('escalate-hawk');
  });

  it('executes institutional-inertia by repeating the prior opponent action unless principal override is active', () => {
    const basePrincipal: OpponentPrincipalState = {
      pressure: 20,
      pressureThreshold: 70,
      principalLabel: 'Oversight',
      overrideActive: false,
      overrideCount: 0,
    };

    const pdRepeatDefect = chooseOpponentAction({
      archetype: fixturePD,
      profile: {
        objective: 'utilitarian',
        lens: 'institutional-inertia',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [makeRoundRecord(1, 'cooperate', 'defect')],
      round: 2,
    });
    expect(pdRepeatDefect.action).toBe('defect');
    expect(pdRepeatDefect.principalOverrode).toBe(false);

    const pgRepeatPartial = chooseOpponentAction({
      archetype: fixturePublicGoods,
      profile: {
        objective: 'utilitarian',
        lens: 'institutional-inertia',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: [],
      activeRegimes: [],
      rounds: [makeRoundRecord(1, 'full', 'partial')],
      round: 2,
    });
    expect(pgRepeatPartial.action).toBe('partial');

    const overriddenHabit = chooseOpponentAction({
      archetype: fixturePD,
      profile: {
        objective: 'utilitarian',
        lens: 'institutional-inertia',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: { ...basePrincipal, pressure: 75, overrideActive: true },
      modifiers: [],
      activeRegimes: [],
      rounds: [makeRoundRecord(1, 'cooperate', 'cooperate')],
      round: 2,
    });
    expect(overriddenHabit.principalOverrode).toBe(true);
    expect(overriddenHabit.action).toBe('defect');
  });

  it('adjusts agent context scoring for the 4 new modifiers', () => {
    const basePrincipal: OpponentPrincipalState = {
      pressure: 20,
      pressureThreshold: 70,
      principalLabel: 'Oversight',
      overrideActive: false,
      overrideCount: 0,
    };

    const underAudit = chooseOpponentAction({
      archetype: fixturePublicGoods,
      profile: {
        objective: 'utilitarian',
        lens: 'overconfidence',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: ['third-party-audit'],
      activeRegimes: [],
      rounds: [],
      round: 1,
    });
    expect(underAudit.action).toBe('full');

    const underCapitalLockIn = chooseOpponentAction({
      archetype: fixturePublicGoods,
      profile: {
        objective: 'utilitarian',
        lens: 'overconfidence',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: ['capital-lock-in'],
      activeRegimes: [],
      rounds: [],
      round: 1,
    });
    expect(underCapitalLockIn.action).toBe('full');

    const underExitOption = chooseOpponentAction({
      archetype: fixturePD,
      profile: {
        objective: 'utilitarian',
        lens: 'regulatory-capture',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: ['exit-option'],
      activeRegimes: [],
      rounds: [],
      round: 1,
    });
    expect(['cooperate', 'defect']).toContain(underExitOption.action);

    const underWinnerTakesMost = chooseOpponentAction({
      archetype: fixturePD,
      profile: {
        objective: 'utilitarian',
        lens: 'regulatory-capture',
        initialPressure: 20,
        pressureThreshold: 70,
      },
      principal: basePrincipal,
      modifiers: ['winner-takes-most'],
      activeRegimes: [],
      rounds: [],
      round: 1,
    });
    expect(underWinnerTakesMost.action).toBe('defect');
  });
});
