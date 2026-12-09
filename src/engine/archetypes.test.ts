import { describe, expect, it } from 'vitest';
import {
  ARCHETYPES,
  ARCHETYPE_LIST,
  getArchetype,
  getMedianActionPayoff,
  getParetoOptimalPlayerPayoff,
  getPayoff,
} from './archetypes';
import {
  MODIFIER_DEFINITIONS,
  MODIFIER_LIST,
  applyModifierMacroDelta,
  applyModifierObservation,
  applyModifierPayoffs,
} from './modifiers';
import { createRng } from './prng';
import type { ArchetypeId, ModifierId } from './types';

describe('archetypes', () => {
  it('registers all 7 Wave 2 archetypes', () => {
    expect(ARCHETYPE_LIST.map((a) => a.id)).toEqual([
      'prisoners-dilemma',
      'stag-hunt',
      'public-goods',
      'ultimatum',
      'hawk-dove',
      'signalling',
      'sealed-bid-auction',
    ]);
    expect(Object.keys(ARCHETYPES)).toHaveLength(7);
    expect(getArchetype('prisoners-dilemma').name).toBe("Prisoner's Dilemma");
    expect(getArchetype('stag-hunt').name).toBe('Stag Hunt');
    expect(getArchetype('public-goods').name).toBe('Public Goods');
    expect(getArchetype('ultimatum').name).toBe('Ultimatum Bargaining');
    expect(getArchetype('hawk-dove').name).toBe('Hawk-Dove Brinkmanship');
    expect(getArchetype('signalling').name).toBe('Costly Signalling');
    expect(getArchetype('sealed-bid-auction').name).toBe('Sealed-Bid Auction');
    expect(() => getArchetype('unknown' as ArchetypeId)).toThrow();
  });

  it("verifies Prisoner's Dilemma payoff matrix and macro impacts", () => {
    const pd = getArchetype('prisoners-dilemma');

    expect(getPayoff('prisoners-dilemma', 'cooperate', 'cooperate')).toEqual({
      player: 4,
      opponent: 4,
    });
    expect(getPayoff('prisoners-dilemma', 'cooperate', 'defect')).toEqual({
      player: 0,
      opponent: 6,
    });
    expect(getPayoff('prisoners-dilemma', 'defect', 'cooperate')).toEqual({
      player: 6,
      opponent: 0,
    });
    expect(getPayoff('prisoners-dilemma', 'defect', 'defect')).toEqual({
      player: 2,
      opponent: 2,
    });

    expect(pd.macroImpact('cooperate', 'cooperate')).toEqual({
      trust: 6,
      stability: 4,
      concentration: -2,
    });
    expect(pd.macroImpact('cooperate', 'defect')).toEqual({
      trust: -8,
      stability: -4,
      concentration: 5,
    });
    expect(pd.macroImpact('defect', 'cooperate')).toEqual({
      trust: -8,
      stability: -4,
      concentration: 5,
    });
    expect(pd.macroImpact('defect', 'defect')).toEqual({
      trust: -10,
      stability: -8,
      concentration: 4,
    });
  });

  it('verifies Stag Hunt payoff matrix and macro impacts', () => {
    const sh = getArchetype('stag-hunt');

    expect(getPayoff('stag-hunt', 'hunt-stag', 'hunt-stag')).toEqual({
      player: 6,
      opponent: 6,
    });
    expect(getPayoff('stag-hunt', 'hunt-stag', 'hunt-hare')).toEqual({
      player: 0,
      opponent: 4,
    });
    expect(getPayoff('stag-hunt', 'hunt-hare', 'hunt-stag')).toEqual({
      player: 4,
      opponent: 0,
    });
    expect(getPayoff('stag-hunt', 'hunt-hare', 'hunt-hare')).toEqual({
      player: 3,
      opponent: 3,
    });

    expect(sh.macroImpact('hunt-stag', 'hunt-stag')).toEqual({
      trust: 8,
      stability: 6,
      concentration: -3,
    });
    expect(sh.macroImpact('hunt-stag', 'hunt-hare')).toEqual({
      trust: -7,
      stability: -4,
      concentration: 3,
    });
    expect(sh.macroImpact('hunt-hare', 'hunt-stag')).toEqual({
      trust: -7,
      stability: -4,
      concentration: 3,
    });
    expect(sh.macroImpact('hunt-hare', 'hunt-hare')).toEqual({
      trust: -3,
      stability: -2,
      concentration: 2,
    });
  });

  it('verifies Public Goods 3x3 payoff matrix and macro impacts', () => {
    const pg = getArchetype('public-goods');

    expect(getPayoff('public-goods', 'contribute-full', 'contribute-full')).toEqual({
      player: 6,
      opponent: 6,
    });
    expect(getPayoff('public-goods', 'contribute-full', 'contribute-half')).toEqual({
      player: 4,
      opponent: 6,
    });
    expect(getPayoff('public-goods', 'contribute-full', 'free-ride')).toEqual({
      player: 1,
      opponent: 8,
    });
    expect(getPayoff('public-goods', 'contribute-half', 'contribute-full')).toEqual({
      player: 6,
      opponent: 4,
    });
    expect(getPayoff('public-goods', 'contribute-half', 'contribute-half')).toEqual({
      player: 4,
      opponent: 4,
    });
    expect(getPayoff('public-goods', 'contribute-half', 'free-ride')).toEqual({
      player: 2,
      opponent: 6,
    });
    expect(getPayoff('public-goods', 'free-ride', 'contribute-full')).toEqual({
      player: 8,
      opponent: 1,
    });
    expect(getPayoff('public-goods', 'free-ride', 'contribute-half')).toEqual({
      player: 6,
      opponent: 2,
    });
    expect(getPayoff('public-goods', 'free-ride', 'free-ride')).toEqual({
      player: 2,
      opponent: 2,
    });

    expect(pg.macroImpact('contribute-full', 'contribute-full')).toEqual({
      trust: 8,
      stability: 6,
      concentration: -4,
    });
    expect(pg.macroImpact('contribute-full', 'contribute-half')).toEqual({
      trust: 4,
      stability: 3,
      concentration: -1,
    });
    expect(pg.macroImpact('contribute-half', 'contribute-full')).toEqual({
      trust: 4,
      stability: 3,
      concentration: -1,
    });
    expect(pg.macroImpact('contribute-half', 'contribute-half')).toEqual({
      trust: 1,
      stability: 1,
      concentration: 0,
    });
    expect(pg.macroImpact('contribute-full', 'free-ride')).toEqual({
      trust: -7,
      stability: -5,
      concentration: 4,
    });
    expect(pg.macroImpact('free-ride', 'contribute-half')).toEqual({
      trust: -7,
      stability: -5,
      concentration: 4,
    });
    expect(pg.macroImpact('free-ride', 'free-ride')).toEqual({
      trust: -11,
      stability: -9,
      concentration: 7,
    });

    expect(() => getPayoff('public-goods', 'invalid', 'free-ride')).toThrow();
  });

  it('verifies Ultimatum Bargaining 3x3 payoff matrix and macro impacts', () => {
    const ult = getArchetype('ultimatum');
    expect(ult.actions.map((a) => [a.id, a.category])).toEqual([
      ['fair-split', 'cooperative'],
      ['firm-offer', 'mixed'],
      ['hardball-ultimatum', 'defective'],
    ]);

    expect(getPayoff('ultimatum', 'fair-split', 'fair-split')).toEqual({
      player: 5,
      opponent: 5,
    });
    expect(getPayoff('ultimatum', 'fair-split', 'firm-offer')).toEqual({
      player: 3,
      opponent: 6,
    });
    expect(getPayoff('ultimatum', 'fair-split', 'hardball-ultimatum')).toEqual({
      player: 2,
      opponent: 7,
    });
    expect(getPayoff('ultimatum', 'firm-offer', 'fair-split')).toEqual({
      player: 6,
      opponent: 3,
    });
    expect(getPayoff('ultimatum', 'firm-offer', 'firm-offer')).toEqual({
      player: 4,
      opponent: 4,
    });
    expect(getPayoff('ultimatum', 'firm-offer', 'hardball-ultimatum')).toEqual({
      player: 1,
      opponent: 1,
    });
    expect(getPayoff('ultimatum', 'hardball-ultimatum', 'fair-split')).toEqual({
      player: 7,
      opponent: 2,
    });
    expect(getPayoff('ultimatum', 'hardball-ultimatum', 'firm-offer')).toEqual({
      player: 1,
      opponent: 1,
    });
    expect(getPayoff('ultimatum', 'hardball-ultimatum', 'hardball-ultimatum')).toEqual({
      player: 0,
      opponent: 0,
    });

    expect(ult.macroImpact('fair-split', 'fair-split')).toEqual({
      trust: 7,
      stability: 5,
      concentration: -2,
    });
    expect(ult.macroImpact('fair-split', 'firm-offer')).toEqual({
      trust: 1,
      stability: 1,
      concentration: 2,
    });
    expect(ult.macroImpact('firm-offer', 'fair-split')).toEqual({
      trust: 1,
      stability: 1,
      concentration: 2,
    });
    expect(ult.macroImpact('firm-offer', 'firm-offer')).toEqual({
      trust: -2,
      stability: -1,
      concentration: 2,
    });
    expect(ult.macroImpact('hardball-ultimatum', 'fair-split')).toEqual({
      trust: -7,
      stability: -3,
      concentration: 6,
    });
    expect(ult.macroImpact('fair-split', 'hardball-ultimatum')).toEqual({
      trust: -7,
      stability: -3,
      concentration: 6,
    });
    expect(ult.macroImpact('hardball-ultimatum', 'firm-offer')).toEqual({
      trust: -10,
      stability: -8,
      concentration: 4,
    });
    expect(ult.macroImpact('firm-offer', 'hardball-ultimatum')).toEqual({
      trust: -10,
      stability: -8,
      concentration: 4,
    });
    expect(ult.macroImpact('hardball-ultimatum', 'hardball-ultimatum')).toEqual({
      trust: -10,
      stability: -8,
      concentration: 4,
    });

    expect(() => getPayoff('ultimatum', 'invalid', 'fair-split')).toThrow();
  });

  it('verifies Hawk-Dove Brinkmanship 2x2 payoff matrix and macro impacts', () => {
    const hd = getArchetype('hawk-dove');
    expect(hd.actions.map((a) => [a.id, a.category])).toEqual([
      ['yield-dove', 'cooperative'],
      ['escalate-hawk', 'defective'],
    ]);

    expect(getPayoff('hawk-dove', 'yield-dove', 'yield-dove')).toEqual({
      player: 4,
      opponent: 4,
    });
    expect(getPayoff('hawk-dove', 'yield-dove', 'escalate-hawk')).toEqual({
      player: 1,
      opponent: 7,
    });
    expect(getPayoff('hawk-dove', 'escalate-hawk', 'yield-dove')).toEqual({
      player: 7,
      opponent: 1,
    });
    expect(getPayoff('hawk-dove', 'escalate-hawk', 'escalate-hawk')).toEqual({
      player: 0,
      opponent: 0,
    });

    expect(hd.macroImpact('yield-dove', 'yield-dove')).toEqual({
      trust: 5,
      stability: 5,
      concentration: -2,
    });
    expect(hd.macroImpact('yield-dove', 'escalate-hawk')).toEqual({
      trust: -5,
      stability: -3,
      concentration: 6,
    });
    expect(hd.macroImpact('escalate-hawk', 'yield-dove')).toEqual({
      trust: -5,
      stability: -3,
      concentration: 6,
    });
    expect(hd.macroImpact('escalate-hawk', 'escalate-hawk')).toEqual({
      trust: -12,
      stability: -11,
      concentration: 3,
    });

    expect(() => getPayoff('hawk-dove', 'yield-dove', 'invalid')).toThrow();
  });

  it('verifies Costly Signalling 3x3 payoff matrix and macro impacts', () => {
    const sig = getArchetype('signalling');
    expect(sig.actions.map((a) => [a.id, a.category])).toEqual([
      ['costly-signal', 'cooperative'],
      ['cheap-talk', 'mixed'],
      ['bluff-conceal', 'defective'],
    ]);

    expect(getPayoff('signalling', 'costly-signal', 'costly-signal')).toEqual({
      player: 5,
      opponent: 5,
    });
    expect(getPayoff('signalling', 'costly-signal', 'cheap-talk')).toEqual({
      player: 4,
      opponent: 4,
    });
    expect(getPayoff('signalling', 'costly-signal', 'bluff-conceal')).toEqual({
      player: 3,
      opponent: 2,
    });
    expect(getPayoff('signalling', 'cheap-talk', 'costly-signal')).toEqual({
      player: 4,
      opponent: 4,
    });
    expect(getPayoff('signalling', 'cheap-talk', 'cheap-talk')).toEqual({
      player: 3,
      opponent: 3,
    });
    expect(getPayoff('signalling', 'cheap-talk', 'bluff-conceal')).toEqual({
      player: 1,
      opponent: 7,
    });
    expect(getPayoff('signalling', 'bluff-conceal', 'costly-signal')).toEqual({
      player: 2,
      opponent: 3,
    });
    expect(getPayoff('signalling', 'bluff-conceal', 'cheap-talk')).toEqual({
      player: 7,
      opponent: 1,
    });
    expect(getPayoff('signalling', 'bluff-conceal', 'bluff-conceal')).toEqual({
      player: 1,
      opponent: 1,
    });

    expect(sig.macroImpact('costly-signal', 'costly-signal')).toEqual({
      trust: 8,
      stability: 6,
      concentration: -3,
    });
    expect(sig.macroImpact('costly-signal', 'cheap-talk')).toEqual({
      trust: 4,
      stability: 3,
      concentration: -1,
    });
    expect(sig.macroImpact('cheap-talk', 'costly-signal')).toEqual({
      trust: 4,
      stability: 3,
      concentration: -1,
    });
    expect(sig.macroImpact('costly-signal', 'bluff-conceal')).toEqual({
      trust: -2,
      stability: -1,
      concentration: 2,
    });
    expect(sig.macroImpact('bluff-conceal', 'costly-signal')).toEqual({
      trust: -2,
      stability: -1,
      concentration: 2,
    });
    expect(sig.macroImpact('cheap-talk', 'cheap-talk')).toEqual({
      trust: -1,
      stability: -1,
      concentration: 1,
    });
    expect(sig.macroImpact('cheap-talk', 'bluff-conceal')).toEqual({
      trust: -8,
      stability: -5,
      concentration: 5,
    });
    expect(sig.macroImpact('bluff-conceal', 'cheap-talk')).toEqual({
      trust: -8,
      stability: -5,
      concentration: 5,
    });
    expect(sig.macroImpact('bluff-conceal', 'bluff-conceal')).toEqual({
      trust: -10,
      stability: -8,
      concentration: 5,
    });

    expect(() => getPayoff('signalling', 'invalid', 'cheap-talk')).toThrow();
  });

  it('verifies Sealed-Bid Auction 3x3 payoff matrix and macro impacts', () => {
    const auc = getArchetype('sealed-bid-auction');
    expect(auc.actions.map((a) => [a.id, a.category])).toEqual([
      ['disciplined-bid', 'cooperative'],
      ['market-bid', 'mixed'],
      ['overbid-blitz', 'defective'],
    ]);

    expect(getPayoff('sealed-bid-auction', 'disciplined-bid', 'disciplined-bid')).toEqual({
      player: 5,
      opponent: 5,
    });
    expect(getPayoff('sealed-bid-auction', 'disciplined-bid', 'market-bid')).toEqual({
      player: 3,
      opponent: 6,
    });
    expect(getPayoff('sealed-bid-auction', 'disciplined-bid', 'overbid-blitz')).toEqual({
      player: 1,
      opponent: 6,
    });
    expect(getPayoff('sealed-bid-auction', 'market-bid', 'disciplined-bid')).toEqual({
      player: 6,
      opponent: 3,
    });
    expect(getPayoff('sealed-bid-auction', 'market-bid', 'market-bid')).toEqual({
      player: 4,
      opponent: 4,
    });
    expect(getPayoff('sealed-bid-auction', 'market-bid', 'overbid-blitz')).toEqual({
      player: 2,
      opponent: 5,
    });
    expect(getPayoff('sealed-bid-auction', 'overbid-blitz', 'disciplined-bid')).toEqual({
      player: 6,
      opponent: 1,
    });
    expect(getPayoff('sealed-bid-auction', 'overbid-blitz', 'market-bid')).toEqual({
      player: 5,
      opponent: 2,
    });
    expect(getPayoff('sealed-bid-auction', 'overbid-blitz', 'overbid-blitz')).toEqual({
      player: 1,
      opponent: 1,
    });

    expect(auc.macroImpact('disciplined-bid', 'disciplined-bid')).toEqual({
      trust: 6,
      stability: 6,
      concentration: -2,
    });
    expect(auc.macroImpact('disciplined-bid', 'market-bid')).toEqual({
      trust: 2,
      stability: 2,
      concentration: 1,
    });
    expect(auc.macroImpact('market-bid', 'disciplined-bid')).toEqual({
      trust: 2,
      stability: 2,
      concentration: 1,
    });
    expect(auc.macroImpact('market-bid', 'market-bid')).toEqual({
      trust: 0,
      stability: 0,
      concentration: 2,
    });
    expect(auc.macroImpact('disciplined-bid', 'overbid-blitz')).toEqual({
      trust: -6,
      stability: -5,
      concentration: 6,
    });
    expect(auc.macroImpact('overbid-blitz', 'disciplined-bid')).toEqual({
      trust: -6,
      stability: -5,
      concentration: 6,
    });
    expect(auc.macroImpact('market-bid', 'overbid-blitz')).toEqual({
      trust: -6,
      stability: -5,
      concentration: 6,
    });
    expect(auc.macroImpact('overbid-blitz', 'market-bid')).toEqual({
      trust: -6,
      stability: -5,
      concentration: 6,
    });
    expect(auc.macroImpact('overbid-blitz', 'overbid-blitz')).toEqual({
      trust: -9,
      stability: -10,
      concentration: 5,
    });

    expect(() => getPayoff('sealed-bid-auction', 'market-bid', 'invalid')).toThrow();
  });

  it('computes Pareto-optimal player payoff and median action payoff per archetype', () => {
    expect(getParetoOptimalPlayerPayoff('prisoners-dilemma')).toBe(4);
    expect(getParetoOptimalPlayerPayoff('stag-hunt')).toBe(6);
    expect(getParetoOptimalPlayerPayoff('public-goods')).toBe(6);
    expect(getParetoOptimalPlayerPayoff('ultimatum')).toBe(5);
    expect(getParetoOptimalPlayerPayoff('hawk-dove')).toBe(7);
    expect(getParetoOptimalPlayerPayoff('signalling')).toBe(5);
    expect(getParetoOptimalPlayerPayoff('sealed-bid-auction')).toBe(5);

    expect(getMedianActionPayoff('prisoners-dilemma')).toBe(3);
    expect(getMedianActionPayoff('stag-hunt')).toBe(3.5);
    expect(getMedianActionPayoff('public-goods')).toBe(4);
    expect(getMedianActionPayoff('ultimatum')).toBe(3);
    expect(getMedianActionPayoff('hawk-dove')).toBe(2.5);
    expect(getMedianActionPayoff('signalling')).toBe(3);
    expect(getMedianActionPayoff('sealed-bid-auction')).toBe(4);
  });
});

describe('modifiers', () => {
  it('exposes all 8 structural modifiers', () => {
    expect(MODIFIER_LIST.map((m) => m.id)).toEqual([
      'noisy-signals',
      'asymmetric-stakes',
      'reputation-spillover',
      'shadow-of-the-future',
      'exit-option',
      'third-party-audit',
      'capital-lock-in',
      'winner-takes-most',
    ]);
    expect(Object.keys(MODIFIER_DEFINITIONS)).toHaveLength(8);
  });

  it('leaves base payoffs, macro deltas, and observations unchanged when inactive', () => {
    const basePayoff = getPayoff('prisoners-dilemma', 'cooperate', 'cooperate');
    const baseDelta = getArchetype('prisoners-dilemma').macroImpact('cooperate', 'cooperate');

    expect(
      applyModifierPayoffs({
        basePayoff,
        playerAction: 'cooperate',
        opponentAction: 'cooperate',
        archetype: 'prisoners-dilemma',
        modifiers: [],
      }),
    ).toEqual(basePayoff);

    expect(
      applyModifierMacroDelta({
        baseDelta,
        modifiers: [],
      }),
    ).toEqual(baseDelta);

    expect(
      applyModifierObservation({
        actualOpponentAction: 'cooperate',
        archetype: getArchetype('prisoners-dilemma'),
        modifiers: [],
        rng: createRng('unused-when-inactive'),
      }),
    ).toEqual({ observedOpponentAction: 'cooperate', signalNoisy: false });
  });

  it('handles noisy-signals deterministically with ~25% flip rate across 2-action and 3-action games', () => {
    const pd = getArchetype('prisoners-dilemma');
    const rngA = createRng('noisy-check');
    const rngB = createRng('noisy-check');

    let flips = 0;
    const trials = 2000;
    for (let i = 0; i < trials; i += 1) {
      const obsA = applyModifierObservation({
        actualOpponentAction: 'cooperate',
        archetype: pd,
        modifiers: ['noisy-signals'],
        rng: rngA,
      });
      const obsB = applyModifierObservation({
        actualOpponentAction: 'cooperate',
        archetype: pd,
        modifiers: ['noisy-signals'],
        rng: rngB,
      });

      expect(obsA).toEqual(obsB);
      if (obsA.signalNoisy) {
        flips += 1;
        expect(obsA.observedOpponentAction).toBe('defect');
      } else {
        expect(obsA.observedOpponentAction).toBe('cooperate');
      }
    }

    const rate = flips / trials;
    expect(rate).toBeGreaterThan(0.21);
    expect(rate).toBeLessThan(0.29);

    const pg = getArchetype('public-goods');
    const pgRng = createRng('noisy-pg');
    const flippedActions = new Set<string>();
    for (let i = 0; i < 60; i += 1) {
      const result = applyModifierObservation({
        actualOpponentAction: 'contribute-full',
        archetype: pg,
        modifiers: ['noisy-signals'],
        rng: pgRng,
      });
      if (result.signalNoisy) {
        expect(result.observedOpponentAction).not.toBe('contribute-full');
        flippedActions.add(result.observedOpponentAction);
      }
    }
    expect(flippedActions.size).toBe(2);
  });

  it('applies asymmetric-stakes deterministically to payoffs and macro deltas', () => {
    const payoffs = applyModifierPayoffs({
      basePayoff: { player: 4, opponent: 4 },
      playerAction: 'cooperate',
      opponentAction: 'cooperate',
      archetype: 'prisoners-dilemma',
      modifiers: ['asymmetric-stakes'],
    });
    expect(payoffs).toEqual({ player: 3, opponent: 6 });

    const zeroEdge = applyModifierPayoffs({
      basePayoff: { player: 0, opponent: 6 },
      playerAction: 'cooperate',
      opponentAction: 'defect',
      archetype: 'prisoners-dilemma',
      modifiers: ['asymmetric-stakes'],
    });
    expect(zeroEdge).toEqual({ player: 0, opponent: 8 });

    const delta = applyModifierMacroDelta({
      baseDelta: { trust: 6, stability: 4, concentration: -2 },
      modifiers: ['asymmetric-stakes'],
    });
    expect(delta).toEqual({ trust: 5, stability: 4, concentration: 0 });
  });

  it('applies reputation-spillover deterministically across trust levels and macro deltas', () => {
    const highTrustCoop = applyModifierPayoffs({
      basePayoff: { player: 4, opponent: 4 },
      playerAction: 'cooperate',
      opponentAction: 'cooperate',
      archetype: 'prisoners-dilemma',
      modifiers: ['reputation-spillover'],
      macro: { trust: 68, stability: 60, concentration: 35 },
    });
    expect(highTrustCoop).toEqual({ player: 5, opponent: 5 });

    const lowTrustDefect = applyModifierPayoffs({
      basePayoff: { player: 2, opponent: 2 },
      playerAction: 'defect',
      opponentAction: 'defect',
      archetype: 'prisoners-dilemma',
      modifiers: ['reputation-spillover'],
      macro: { trust: 30, stability: 40, concentration: 60 },
    });
    expect(lowTrustDefect).toEqual({ player: 0, opponent: 0 });

    const positiveDelta = applyModifierMacroDelta({
      baseDelta: { trust: 6, stability: 4, concentration: -2 },
      modifiers: ['reputation-spillover'],
    });
    expect(positiveDelta).toEqual({ trust: 9, stability: 5, concentration: -2 });

    const negativeDelta = applyModifierMacroDelta({
      baseDelta: { trust: -7, stability: -4, concentration: 3 },
      modifiers: ['reputation-spillover'],
    });
    expect(negativeDelta).toEqual({ trust: -11, stability: -5, concentration: 3 });
  });

  it('applies shadow-of-the-future differently in early rounds vs endgame', () => {
    const earlyCoop = applyModifierPayoffs({
      basePayoff: { player: 4, opponent: 4 },
      playerAction: 'cooperate',
      opponentAction: 'cooperate',
      archetype: 'prisoners-dilemma',
      modifiers: ['shadow-of-the-future'],
      round: 1,
      totalRounds: 10,
    });
    expect(earlyCoop).toEqual({ player: 6, opponent: 6 });

    const endgameCoop = applyModifierPayoffs({
      basePayoff: { player: 4, opponent: 4 },
      playerAction: 'cooperate',
      opponentAction: 'cooperate',
      archetype: 'prisoners-dilemma',
      modifiers: ['shadow-of-the-future'],
      round: 10,
      totalRounds: 10,
    });
    expect(endgameCoop).toEqual({ player: 4, opponent: 4 });

    const endgameDefect = applyModifierPayoffs({
      basePayoff: { player: 6, opponent: 0 },
      playerAction: 'defect',
      opponentAction: 'cooperate',
      archetype: 'prisoners-dilemma',
      modifiers: ['shadow-of-the-future'],
      round: 10,
      totalRounds: 10,
    });
    expect(endgameDefect).toEqual({ player: 7, opponent: 0 });

    expect(
      applyModifierMacroDelta({
        baseDelta: { trust: 6, stability: 4, concentration: -2 },
        modifiers: ['shadow-of-the-future'],
        round: 1,
        totalRounds: 10,
      }),
    ).toEqual({ trust: 7, stability: 5, concentration: -2 });

    expect(
      applyModifierMacroDelta({
        baseDelta: { trust: -8, stability: -4, concentration: 5 },
        modifiers: ['shadow-of-the-future'],
        round: 10,
        totalRounds: 10,
      }),
    ).toEqual({ trust: -8, stability: -6, concentration: 5 });
  });

  it('applies exit-option walk-away floor, extraction trim, and trust softening', () => {
    expect(
      applyModifierPayoffs({
        playerAction: 'cooperate',
        opponentAction: 'defect',
        archetype: 'prisoners-dilemma',
        modifiers: ['exit-option'],
      }),
    ).toEqual({ player: 2, opponent: 5 });

    expect(
      applyModifierPayoffs({
        playerAction: 'defect',
        opponentAction: 'cooperate',
        archetype: 'prisoners-dilemma',
        modifiers: ['exit-option'],
      }),
    ).toEqual({ player: 5, opponent: 2 });

    expect(
      applyModifierPayoffs({
        playerAction: 'firm-offer',
        opponentAction: 'hardball-ultimatum',
        archetype: 'ultimatum',
        modifiers: ['exit-option'],
      }),
    ).toEqual({ player: 2, opponent: 0 });

    expect(
      applyModifierPayoffs({
        playerAction: 'costly-signal',
        opponentAction: 'bluff-conceal',
        archetype: 'signalling',
        modifiers: ['exit-option'],
      }),
    ).toEqual({ player: 3, opponent: 1 });

    expect(
      applyModifierPayoffs({
        playerAction: 'defect',
        opponentAction: 'defect',
        archetype: 'prisoners-dilemma',
        modifiers: ['exit-option'],
      }),
    ).toEqual({ player: 2, opponent: 2 });

    expect(
      applyModifierMacroDelta({
        baseDelta: { trust: -8, stability: -4, concentration: 5 },
        modifiers: ['exit-option'],
      }),
    ).toEqual({ trust: -6, stability: -4, concentration: 5 });

    expect(
      applyModifierMacroDelta({
        baseDelta: { trust: -1, stability: -1, concentration: 1 },
        modifiers: ['exit-option'],
      }),
    ).toEqual({ trust: 0, stability: -1, concentration: 1 });

    expect(
      applyModifierMacroDelta({
        baseDelta: { trust: 6, stability: 4, concentration: -2 },
        modifiers: ['exit-option'],
      }),
    ).toEqual({ trust: 6, stability: 4, concentration: -2 });
  });

  it('applies third-party-audit payoff penalty, cooperative macro boost, and halves noisy-signals flip rate', () => {
    expect(
      applyModifierPayoffs({
        playerAction: 'defect',
        opponentAction: 'cooperate',
        archetype: 'prisoners-dilemma',
        modifiers: ['third-party-audit'],
      }),
    ).toEqual({ player: 5, opponent: 0 });

    expect(
      applyModifierPayoffs({
        playerAction: 'defect',
        opponentAction: 'defect',
        archetype: 'prisoners-dilemma',
        modifiers: ['third-party-audit'],
      }),
    ).toEqual({ player: 1, opponent: 1 });

    expect(
      applyModifierPayoffs({
        playerAction: 'escalate-hawk',
        opponentAction: 'escalate-hawk',
        archetype: 'hawk-dove',
        modifiers: ['third-party-audit'],
      }),
    ).toEqual({ player: 0, opponent: 0 });

    expect(
      applyModifierMacroDelta({
        baseDelta: { trust: 6, stability: 4, concentration: -2 },
        modifiers: ['third-party-audit'],
        playerAction: 'cooperate',
        opponentAction: 'cooperate',
        archetype: 'prisoners-dilemma',
      }),
    ).toEqual({ trust: 8, stability: 5, concentration: -2 });

    expect(
      applyModifierMacroDelta({
        baseDelta: { trust: -8, stability: -4, concentration: 5 },
        modifiers: ['third-party-audit'],
        playerAction: 'cooperate',
        opponentAction: 'defect',
        archetype: 'prisoners-dilemma',
      }),
    ).toEqual({ trust: -8, stability: -4, concentration: 5 });

    expect(
      applyModifierObservation({
        actualOpponentAction: 'cooperate',
        archetype: 'prisoners-dilemma',
        modifiers: ['third-party-audit'],
        rng: createRng('audit-alone'),
      }),
    ).toEqual({ observedOpponentAction: 'cooperate', signalNoisy: false });

    const pd = getArchetype('prisoners-dilemma');
    const rngAudited = createRng('audited-noisy-check');
    let auditedFlips = 0;
    const trials = 4000;
    for (let i = 0; i < trials; i += 1) {
      const obs = applyModifierObservation({
        actualOpponentAction: 'cooperate',
        archetype: pd,
        modifiers: ['noisy-signals', 'third-party-audit'],
        rng: rngAudited,
      });
      if (obs.signalNoisy) {
        auditedFlips += 1;
        expect(obs.observedOpponentAction).toBe('defect');
      } else {
        expect(obs.observedOpponentAction).toBe('cooperate');
      }
    }
    const auditedRate = auditedFlips / trials;
    expect(auditedRate).toBeGreaterThan(0.1);
    expect(auditedRate).toBeLessThan(0.15);

    const makeThresholdRng = (value: number) => ({
      next: () => value,
      nextInt: () => 0,
      pick: <T,>(items: readonly T[]) => items[0],
      pickDistinct: <T,>(items: readonly T[], count: number) => items.slice(0, count),
      chance: (p: number) => value < p,
    });

    expect(
      applyModifierObservation({
        actualOpponentAction: 'cooperate',
        archetype: pd,
        modifiers: ['noisy-signals', 'third-party-audit'],
        rng: makeThresholdRng(0.124),
      }),
    ).toEqual({ observedOpponentAction: 'defect', signalNoisy: true });

    expect(
      applyModifierObservation({
        actualOpponentAction: 'cooperate',
        archetype: pd,
        modifiers: ['noisy-signals', 'third-party-audit'],
        rng: makeThresholdRng(0.125),
      }),
    ).toEqual({ observedOpponentAction: 'cooperate', signalNoisy: false });
  });

  it('applies capital-lock-in repeat bonus and switch cost from round 2 onwards', () => {
    expect(
      applyModifierPayoffs({
        playerAction: 'cooperate',
        opponentAction: 'cooperate',
        archetype: 'prisoners-dilemma',
        modifiers: ['capital-lock-in'],
        round: 1,
        previousPlayerAction: 'cooperate',
        previousOpponentAction: 'defect',
      }),
    ).toEqual({ player: 4, opponent: 4 });

    expect(
      applyModifierPayoffs({
        playerAction: 'cooperate',
        opponentAction: 'cooperate',
        archetype: 'prisoners-dilemma',
        modifiers: ['capital-lock-in'],
        round: 2,
      }),
    ).toEqual({ player: 4, opponent: 4 });

    expect(
      applyModifierPayoffs({
        playerAction: 'cooperate',
        opponentAction: 'cooperate',
        archetype: 'prisoners-dilemma',
        modifiers: ['capital-lock-in'],
        round: 2,
        previousPlayerAction: 'cooperate',
        previousOpponentAction: 'defect',
      }),
    ).toEqual({ player: 5, opponent: 3 });

    expect(
      applyModifierPayoffs({
        playerAction: 'market-bid',
        opponentAction: 'disciplined-bid',
        archetype: 'sealed-bid-auction',
        modifiers: ['capital-lock-in'],
        round: 4,
        previousPlayerAction: 'disciplined-bid',
        previousOpponentAction: 'disciplined-bid',
      }),
    ).toEqual({ player: 5, opponent: 4 });

    expect(
      applyModifierPayoffs({
        playerAction: 'cooperate',
        opponentAction: 'defect',
        archetype: 'prisoners-dilemma',
        modifiers: ['capital-lock-in'],
        round: 3,
        previousPlayerAction: 'defect',
      }),
    ).toEqual({ player: 0, opponent: 6 });
  });

  it('applies winner-takes-most payoff amplification and concentration boost symmetrically', () => {
    expect(
      applyModifierPayoffs({
        playerAction: 'contribute-half',
        opponentAction: 'contribute-full',
        archetype: 'public-goods',
        modifiers: ['winner-takes-most'],
      }),
    ).toEqual({ player: 8, opponent: 3 });

    expect(
      applyModifierPayoffs({
        playerAction: 'contribute-full',
        opponentAction: 'contribute-half',
        archetype: 'public-goods',
        modifiers: ['winner-takes-most'],
      }),
    ).toEqual({ player: 3, opponent: 8 });

    expect(
      applyModifierPayoffs({
        playerAction: 'defect',
        opponentAction: 'cooperate',
        archetype: 'prisoners-dilemma',
        modifiers: ['winner-takes-most'],
      }),
    ).toEqual({ player: 8, opponent: 0 });

    expect(
      applyModifierPayoffs({
        playerAction: 'costly-signal',
        opponentAction: 'bluff-conceal',
        archetype: 'signalling',
        modifiers: ['winner-takes-most'],
      }),
    ).toEqual({ player: 3, opponent: 2 });

    expect(
      applyModifierMacroDelta({
        baseDelta: { trust: 4, stability: 3, concentration: -1 },
        modifiers: ['winner-takes-most'],
        playerAction: 'contribute-full',
        opponentAction: 'contribute-half',
        archetype: 'public-goods',
      }),
    ).toEqual({ trust: 4, stability: 3, concentration: 2 });

    expect(
      applyModifierMacroDelta({
        baseDelta: { trust: -10, stability: -8, concentration: 4 },
        modifiers: ['winner-takes-most'],
        playerAction: 'firm-offer',
        opponentAction: 'hardball-ultimatum',
        archetype: 'ultimatum',
      }),
    ).toEqual({ trust: -10, stability: -8, concentration: 7 });

    expect(
      applyModifierMacroDelta({
        baseDelta: { trust: -2, stability: -1, concentration: 2 },
        modifiers: ['winner-takes-most'],
        playerAction: 'costly-signal',
        opponentAction: 'bluff-conceal',
        archetype: 'signalling',
      }),
    ).toEqual({ trust: -2, stability: -1, concentration: 5 });

    expect(
      applyModifierMacroDelta({
        baseDelta: { trust: 6, stability: 4, concentration: -2 },
        modifiers: ['winner-takes-most'],
        playerAction: 'cooperate',
        opponentAction: 'cooperate',
        archetype: 'prisoners-dilemma',
      }),
    ).toEqual({ trust: 6, stability: 4, concentration: -2 });

    expect(
      applyModifierMacroDelta({
        baseDelta: { trust: -10, stability: -8, concentration: 4 },
        modifiers: ['winner-takes-most'],
        playerAction: 'defect',
        opponentAction: 'defect',
        archetype: 'prisoners-dilemma',
      }),
    ).toEqual({ trust: -10, stability: -8, concentration: 4 });
  });

  it('is order-independent and deduplicates repeated modifier ids across all 8 modifiers', () => {
    const orderA: ModifierId[] = [
      'winner-takes-most',
      'capital-lock-in',
      'third-party-audit',
      'exit-option',
      'shadow-of-the-future',
      'reputation-spillover',
      'asymmetric-stakes',
      'asymmetric-stakes',
      'noisy-signals',
    ];
    const orderB: ModifierId[] = [
      'noisy-signals',
      'asymmetric-stakes',
      'reputation-spillover',
      'shadow-of-the-future',
      'exit-option',
      'third-party-audit',
      'capital-lock-in',
      'winner-takes-most',
    ];

    const payoffsA = applyModifierPayoffs({
      playerAction: 'hunt-stag',
      opponentAction: 'hunt-hare',
      archetype: 'stag-hunt',
      modifiers: orderA,
      round: 2,
      totalRounds: 10,
      macro: { trust: 65, stability: 60, concentration: 40 },
      previousPlayerAction: 'hunt-stag',
      previousOpponentAction: 'hunt-stag',
    });
    const payoffsB = applyModifierPayoffs({
      playerAction: 'hunt-stag',
      opponentAction: 'hunt-hare',
      archetype: 'stag-hunt',
      modifiers: orderB,
      round: 2,
      totalRounds: 10,
      macro: { trust: 65, stability: 60, concentration: 40 },
      previousPlayerAction: 'hunt-stag',
      previousOpponentAction: 'hunt-stag',
    });

    expect(payoffsA).toEqual(payoffsB);

    const deltaA = applyModifierMacroDelta({
      baseDelta: { trust: -7, stability: -4, concentration: 3 },
      modifiers: orderA,
      playerAction: 'hunt-stag',
      opponentAction: 'hunt-hare',
      archetype: 'stag-hunt',
      round: 2,
      totalRounds: 10,
    });
    const deltaB = applyModifierMacroDelta({
      baseDelta: { trust: -7, stability: -4, concentration: 3 },
      modifiers: orderB,
      playerAction: 'hunt-stag',
      opponentAction: 'hunt-hare',
      archetype: 'stag-hunt',
      round: 2,
      totalRounds: 10,
    });

    expect(deltaA).toEqual(deltaB);
  });
});
