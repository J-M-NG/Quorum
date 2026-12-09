import { describe, expect, it } from 'vitest';
import { SCENARIOS } from '../content';
import { ARCHETYPE_LIST } from './archetypes';
import { projectMacroTrajectory } from './macroProjection';
import type {
  ActionId,
  ArchetypeId,
  MacroGauges,
  ModifierId,
  RoundRecord,
  RunConfig,
} from './types';

function makeRunConfig(
  archetype: ArchetypeId,
  modifiers: ModifierId[] = [],
): RunConfig {
  const scenario = SCENARIOS.find((item) => item.archetype === archetype);
  if (!scenario) {
    throw new Error(`Missing scenario fixture for archetype "${archetype}".`);
  }

  return {
    seed: `TEST-${archetype}`,
    isDailySeed: false,
    totalRounds: 6,
    checkpointAfterRound: 3,
    scenario,
    modifiers,
    opponentProfile: {
      objective: 'reciprocator',
      lens: 'institutional-inertia',
      initialPressure: 48,
      pressureThreshold: 65,
    },
    initialMacro: { trust: 60, stability: 60, concentration: 40 },
    initialMandate: {
      score: 68,
      floor: 35,
      principalLabel: scenario.playerPrincipalLabel,
      principalBias: scenario.playerPrincipalBias,
      revoked: false,
      revokedRound: null,
      lastDelta: 0,
      lastReason: 'Initial mandate.',
    },
    initialOpponentPrincipal: {
      pressure: 48,
      pressureThreshold: 65,
      principalLabel: scenario.opponentPrincipalLabel,
      overrideActive: false,
      overrideCount: 0,
    },
  };
}

function makeRoundRecord(
  round: number,
  playerAction: ActionId,
  opponentAction: ActionId,
  macro: MacroGauges = { trust: 50, stability: 50, concentration: 50 },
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
    mandateBefore: 68,
    mandateAfter: 68,
    mandateDelta: 0,
    mandateReason: 'Steady.',
    opponentPrincipalOverride: false,
    macroBefore: { ...macro },
    macroAfter: { ...macro },
    activeRegimes: [],
    newlyTriggeredRegimes: [],
    narrativeNote: 'Test round.',
  };
}

describe('projectMacroTrajectory', () => {
  it('returns exact cycles + 1 points (51 by default) and deterministic outputs', () => {
    const config = makeRunConfig('prisoners-dilemma', ['reputation-spillover']);
    const rounds = [
      makeRoundRecord(1, 'cooperate', 'cooperate'),
      makeRoundRecord(2, 'cooperate', 'defect'),
      makeRoundRecord(3, 'defect', 'defect'),
    ];
    const macro: MacroGauges = { trust: 54, stability: 56, concentration: 44 };

    const first = projectMacroTrajectory({ config, rounds, macro });
    const second = projectMacroTrajectory({ config, rounds, macro });

    expect(first.cycles).toBe(50);
    expect(first.points).toHaveLength(51);
    expect(first.points.map((point) => point.cycle)).toEqual(
      Array.from({ length: 51 }, (_, index) => index),
    );
    expect(first.finalPoint).toEqual(first.points[50]);
    expect(first).toEqual(second);

    const customLength = projectMacroTrajectory({
      config,
      rounds,
      macro,
      cycles: 12,
    });
    expect(customLength.cycles).toBe(12);
    expect(customLength.points).toHaveLength(13);
    expect(customLength.finalPoint.cycle).toBe(12);

    const zeroLength = projectMacroTrajectory({
      config,
      rounds,
      macro,
      cycles: 0,
    });
    expect(zeroLength.cycles).toBe(0);
    expect(zeroLength.points).toHaveLength(1);
    expect(zeroLength.finalPoint.cycle).toBe(0);
  });

  it('computes and clamps initial coopShare from rounds or defaults to 0.5 when empty', () => {
    const emptyResult = projectMacroTrajectory({
      config: makeRunConfig('prisoners-dilemma'),
      rounds: [],
      macro: { trust: 50, stability: 50, concentration: 50 },
      cycles: 0,
    });
    expect(emptyResult.points[0].coopShare).toBe(0.5);

    const allCoopResult = projectMacroTrajectory({
      config: makeRunConfig('prisoners-dilemma'),
      rounds: [
        makeRoundRecord(1, 'cooperate', 'cooperate'),
        makeRoundRecord(2, 'cooperate', 'cooperate'),
      ],
      macro: { trust: 60, stability: 60, concentration: 40 },
      cycles: 0,
    });
    expect(allCoopResult.points[0].coopShare).toBe(0.85);

    const allDefectResult = projectMacroTrajectory({
      config: makeRunConfig('prisoners-dilemma'),
      rounds: [
        makeRoundRecord(1, 'defect', 'defect'),
        makeRoundRecord(2, 'defect', 'defect'),
      ],
      macro: { trust: 40, stability: 40, concentration: 50 },
      cycles: 0,
    });
    expect(allDefectResult.points[0].coopShare).toBe(0.15);

    const mixedPublicGoods = projectMacroTrajectory({
      config: makeRunConfig('public-goods'),
      rounds: [makeRoundRecord(1, 'contribute-full', 'contribute-half')],
      macro: { trust: 55, stability: 55, concentration: 40 },
      cycles: 0,
    });
    expect(mixedPublicGoods.points[0].coopShare).toBe(0.75);
  });

  it('keeps coopShare in [0, 1] and macro gauges in [0, 100] across all archetypes and extreme drifts', () => {
    for (const archetype of ARCHETYPE_LIST) {
      const coop = archetype.actions.find((a) => a.category === 'cooperative')!.id;
      const defect = archetype.actions.find((a) => a.category === 'defective')!.id;
      const result = projectMacroTrajectory({
        config: makeRunConfig(archetype.id, ['asymmetric-stakes', 'exit-option']),
        rounds: [makeRoundRecord(1, coop, defect)],
        macro: { trust: 115, stability: -10, concentration: 50 },
        overrides: {
          trustDriftPerCycle: 5,
          stabilityDriftPerCycle: -5,
          concentrationDriftPerCycle: 5,
        },
      });

      for (const point of result.points) {
        expect(point.coopShare).toBeGreaterThanOrEqual(0);
        expect(point.coopShare).toBeLessThanOrEqual(1);
        expect(point.trust).toBeGreaterThanOrEqual(0);
        expect(point.trust).toBeLessThanOrEqual(100);
        expect(point.stability).toBeGreaterThanOrEqual(0);
        expect(point.stability).toBeLessThanOrEqual(100);
        expect(point.concentration).toBeGreaterThanOrEqual(0);
        expect(point.concentration).toBeLessThanOrEqual(100);
      }
      expect(result.summary).not.toContain('\u2014');
      expect(result.summary.length).toBeGreaterThan(20);
    }
  });

  it('diverges Stag Hunt cooperative opening into Cooperative lock-in vs low-trust defection into Defection cascade', () => {
    const config = makeRunConfig('stag-hunt');

    const cooperativeOpening = projectMacroTrajectory({
      config,
      rounds: [
        makeRoundRecord(1, 'hunt-stag', 'hunt-stag'),
        makeRoundRecord(2, 'hunt-stag', 'hunt-stag'),
        makeRoundRecord(3, 'hunt-stag', 'hunt-stag'),
      ],
      macro: { trust: 62, stability: 64, concentration: 38 },
    });

    const lowTrustDefection = projectMacroTrajectory({
      config,
      rounds: [
        makeRoundRecord(1, 'hunt-hare', 'hunt-hare'),
        makeRoundRecord(2, 'hunt-hare', 'hunt-hare'),
        makeRoundRecord(3, 'hunt-hare', 'hunt-hare'),
      ],
      macro: { trust: 24, stability: 26, concentration: 45 },
    });

    expect(cooperativeOpening.equilibriumLabel).toBe('Cooperative lock-in');
    expect(cooperativeOpening.finalPoint.coopShare).toBeGreaterThanOrEqual(0.9);
    expect(cooperativeOpening.finalPoint.trust).toBeGreaterThanOrEqual(80);
    expect(cooperativeOpening.finalPoint.stability).toBeGreaterThanOrEqual(80);

    expect(lowTrustDefection.equilibriumLabel).toBe('Defection cascade');
    expect(lowTrustDefection.finalPoint.coopShare).toBeLessThanOrEqual(0.05);
    expect(lowTrustDefection.finalPoint.trust).toBeLessThan(30);
    expect(lowTrustDefection.finalPoint.stability).toBeLessThan(30);
  });

  it('applies overrides (defectPayoffShift and concentrationCeiling) to lift cooperation share and enforce ceiling', () => {
    const config = makeRunConfig('prisoners-dilemma');
    const macro: MacroGauges = { trust: 50, stability: 50, concentration: 55 };

    const baseline = projectMacroTrajectory({
      config,
      rounds: [],
      macro,
    });

    const reformed = projectMacroTrajectory({
      config,
      rounds: [],
      macro,
      overrides: {
        defectPayoffShift: -2,
        concentrationCeiling: 60,
      },
    });

    expect(baseline.finalPoint.coopShare).toBeLessThan(0.05);
    expect(baseline.finalPoint.concentration).toBeGreaterThan(75);
    expect(baseline.equilibriumLabel).toBe('Captured concentration');

    expect(reformed.finalPoint.coopShare).toBeGreaterThan(
      baseline.finalPoint.coopShare,
    );
    expect(reformed.finalPoint.concentration).toBeLessThanOrEqual(60);
    for (const point of reformed.points.slice(1)) {
      expect(point.concentration).toBeLessThanOrEqual(60);
    }

    const fragileMixed = projectMacroTrajectory({
      config,
      rounds: [],
      macro: { trust: 55, stability: 55, concentration: 40 },
      overrides: {
        defectPayoffShift: -2,
        trustDriftPerCycle: 0.7,
        stabilityDriftPerCycle: 0.5,
      },
    });
    expect(fragileMixed.finalPoint.coopShare).toBe(0.5);
    expect(fragileMixed.equilibriumLabel).toBe('Fragile mixed balance');
  });

  it('records triggered and recovered tipping events at exact regime transition cycles', () => {
    const triggeredRun = projectMacroTrajectory({
      config: makeRunConfig('prisoners-dilemma'),
      rounds: [
        makeRoundRecord(1, 'defect', 'defect'),
        makeRoundRecord(2, 'defect', 'defect'),
      ],
      macro: { trust: 31, stability: 31, concentration: 74 },
    });

    const triggeredRegimes = triggeredRun.tippingEvents.filter(
      (event) => event.direction === 'triggered',
    );
    expect(triggeredRegimes.map((event) => event.regime)).toEqual(
      expect.arrayContaining([
        'trust-collapse',
        'systemic-fragility',
        'monopoly-capture',
      ]),
    );

    for (const event of triggeredRegimes) {
      const prevPoint = triggeredRun.points[event.cycle - 1];
      const currPoint = triggeredRun.points[event.cycle];
      expect(prevPoint.activeRegimes).not.toContain(event.regime);
      expect(currPoint.activeRegimes).toContain(event.regime);
    }

    const trustTrigger = triggeredRegimes.find(
      (event) => event.regime === 'trust-collapse',
    );
    const fragilityTrigger = triggeredRegimes.find(
      (event) => event.regime === 'systemic-fragility',
    );
    const captureTrigger = triggeredRegimes.find(
      (event) => event.regime === 'monopoly-capture',
    );
    expect(trustTrigger?.cycle).toBe(1);
    expect(fragilityTrigger?.cycle).toBe(2);
    expect(captureTrigger?.cycle).toBe(2);

    const recoveredRun = projectMacroTrajectory({
      config: makeRunConfig('stag-hunt'),
      rounds: [
        makeRoundRecord(1, 'hunt-stag', 'hunt-stag'),
        makeRoundRecord(2, 'hunt-stag', 'hunt-stag'),
      ],
      macro: { trust: 28, stability: 28, concentration: 76 },
      overrides: {
        coopPayoffShift: 2,
        trustDriftPerCycle: 0.4,
        stabilityDriftPerCycle: 0.4,
        concentrationDriftPerCycle: -0.4,
      },
    });

    const recoveredEvents = recoveredRun.tippingEvents.filter(
      (event) => event.direction === 'recovered',
    );
    expect(recoveredEvents.map((event) => event.regime)).toEqual(
      expect.arrayContaining([
        'trust-collapse',
        'systemic-fragility',
        'monopoly-capture',
      ]),
    );

    for (const event of recoveredEvents) {
      const prevPoint = recoveredRun.points[event.cycle - 1];
      const currPoint = recoveredRun.points[event.cycle];
      expect(prevPoint.activeRegimes).toContain(event.regime);
      expect(currPoint.activeRegimes).not.toContain(event.regime);
    }
  });
});
