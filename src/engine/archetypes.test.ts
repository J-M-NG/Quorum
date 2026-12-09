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
  it('registers all 3 foundational archetypes', () => {
    expect(ARCHETYPE_LIST.map((a) => a.id)).toEqual([
      'prisoners-dilemma',
      'stag-hunt',
      'public-goods',
    ]);
    expect(Object.keys(ARCHETYPES)).toHaveLength(3);
    expect(getArchetype('prisoners-dilemma').name).toBe("Prisoner's Dilemma");
    expect(getArchetype('stag-hunt').name).toBe('Stag Hunt');
    expect(getArchetype('public-goods').name).toBe('Public Goods');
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

  it('computes Pareto-optimal player payoff and median action payoff per archetype', () => {
    expect(getParetoOptimalPlayerPayoff('prisoners-dilemma')).toBe(4);
    expect(getParetoOptimalPlayerPayoff('stag-hunt')).toBe(6);
    expect(getParetoOptimalPlayerPayoff('public-goods')).toBe(6);

    expect(getMedianActionPayoff('prisoners-dilemma')).toBe(3);
    expect(getMedianActionPayoff('stag-hunt')).toBe(3.5);
    expect(getMedianActionPayoff('public-goods')).toBe(4);
  });
});

describe('modifiers', () => {
  it('exposes all 4 structural modifiers', () => {
    expect(MODIFIER_LIST.map((m) => m.id)).toEqual([
      'noisy-signals',
      'asymmetric-stakes',
      'reputation-spillover',
      'shadow-of-the-future',
    ]);
    expect(Object.keys(MODIFIER_DEFINITIONS)).toHaveLength(4);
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

  it('is order-independent and deduplicates repeated modifier ids', () => {
    const orderA: ModifierId[] = [
      'shadow-of-the-future',
      'reputation-spillover',
      'asymmetric-stakes',
      'asymmetric-stakes',
    ];
    const orderB: ModifierId[] = [
      'asymmetric-stakes',
      'reputation-spillover',
      'shadow-of-the-future',
    ];

    const payoffsA = applyModifierPayoffs({
      playerAction: 'hunt-stag',
      opponentAction: 'hunt-stag',
      archetype: 'stag-hunt',
      modifiers: orderA,
      round: 2,
      totalRounds: 10,
      macro: { trust: 65, stability: 60, concentration: 40 },
    });
    const payoffsB = applyModifierPayoffs({
      playerAction: 'hunt-stag',
      opponentAction: 'hunt-stag',
      archetype: 'stag-hunt',
      modifiers: orderB,
      round: 2,
      totalRounds: 10,
      macro: { trust: 65, stability: 60, concentration: 40 },
    });

    expect(payoffsA).toEqual(payoffsB);

    const deltaA = applyModifierMacroDelta({
      baseDelta: { trust: 8, stability: 6, concentration: -3 },
      modifiers: orderA,
      round: 2,
      totalRounds: 10,
    });
    const deltaB = applyModifierMacroDelta({
      baseDelta: { trust: 8, stability: 6, concentration: -3 },
      modifiers: orderB,
      round: 2,
      totalRounds: 10,
    });

    expect(deltaA).toEqual(deltaB);
  });
});
