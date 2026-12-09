import { describe, expect, it } from 'vitest';
import { SCENARIOS } from '../content';
import { appReducer, createInitialAppState } from '../state/runReducer';
import {
  createRunFromSeed,
  getArchetype,
  MAX_POLICY_LEVERS,
  POLICY_LEVER_LIST,
  POLICY_LEVERS,
  simulatePolicyEncore,
  startPlay,
  stepRound,
  submitCheckpoint,
} from './index';
import type {
  ActionId,
  ArchetypeId,
  LensId,
  ModifierId,
  ObjectiveId,
  PolicyLeverId,
  RunState,
} from './index';

function playCompletedRun(params: {
  seed: string;
  scenarioId: string;
  actionChooser?: (state: RunState) => ActionId;
}): RunState {
  const { seed, scenarioId, actionChooser } = params;
  let state = createRunFromSeed(seed, { scenarioId });
  const archetype = getArchetype(state.config.scenario.archetype);
  const defaultCoop =
    archetype.actions.find((a) => a.category === 'cooperative')?.id ??
    archetype.actions[0].id;

  state = startPlay(state);
  while (state.phase === 'playing' || state.phase === 'checkpoint') {
    if (state.phase === 'checkpoint') {
      state = submitCheckpoint(state, {
        submittedAfterRound: state.rounds.length,
        suspectedObjective: state.config.opponentProfile.objective,
        suspectedLens: state.config.opponentProfile.lens,
        predictedNextMove: defaultCoop,
        confidence: 75,
      });
    } else {
      const action = actionChooser ? actionChooser(state) : defaultCoop;
      state = stepRound(state, action);
    }
  }
  return state;
}

function buildControlledDebriefRun(overrides: {
  archetype?: ArchetypeId;
  objective?: ObjectiveId;
  lens?: LensId;
  modifiers?: ModifierId[];
  initialConcentration?: number;
  initialTrust?: number;
  initialStability?: number;
  initialMandateScore?: number;
  playerActions?: ActionId[];
}): RunState {
  const archetypeId = overrides.archetype ?? 'prisoners-dilemma';
  const scenario = SCENARIOS.find((item) => item.archetype === archetypeId);
  if (!scenario) {
    throw new Error(`Missing scenario for archetype "${archetypeId}".`);
  }

  let base = createRunFromSeed(`ENCORE-TEST-${archetypeId}`, {
    scenarioId: scenario.id,
  });

  base = {
    ...base,
    config: {
      ...base.config,
      modifiers: overrides.modifiers ?? [],
      opponentProfile: {
        ...base.config.opponentProfile,
        objective: overrides.objective ?? 'reciprocator',
        lens: overrides.lens ?? 'loss-aversion',
      },
      initialMacro: {
        trust: overrides.initialTrust ?? 60,
        stability: overrides.initialStability ?? 60,
        concentration: overrides.initialConcentration ?? 40,
      },
      initialMandate: {
        ...base.config.initialMandate,
        score: overrides.initialMandateScore ?? 68,
      },
    },
    macro: {
      trust: overrides.initialTrust ?? 60,
      stability: overrides.initialStability ?? 60,
      concentration: overrides.initialConcentration ?? 40,
    },
    mandate: {
      ...base.mandate,
      score: overrides.initialMandateScore ?? 68,
    },
  };

  const archetype = getArchetype(archetypeId);
  const coopAction =
    archetype.actions.find((a) => a.category === 'cooperative')?.id ??
    archetype.actions[0].id;

  let state = startPlay(base);
  let idx = 0;
  while (state.phase === 'playing' || state.phase === 'checkpoint') {
    if (state.phase === 'checkpoint') {
      state = submitCheckpoint(state, {
        submittedAfterRound: state.rounds.length,
        suspectedObjective: state.config.opponentProfile.objective,
        suspectedLens: state.config.opponentProfile.lens,
        predictedNextMove: coopAction,
        confidence: 75,
      });
    } else {
      const action = overrides.playerActions?.[idx] ?? coopAction;
      idx += 1;
      state = stepRound(state, action);
    }
  }
  return state;
}

describe('policyEncore engine', () => {
  it('exports all 6 policy levers and enforces the 2-lever cap and duplicate rejection', () => {
    expect(MAX_POLICY_LEVERS).toBe(2);
    expect(POLICY_LEVER_LIST).toHaveLength(6);

    const expectedIds: PolicyLeverId[] = [
      'mandatory-disclosure',
      'defection-levy',
      'shared-escrow',
      'mandate-horizon-extension',
      'concentration-cap',
      'public-backstop',
    ];
    expect(POLICY_LEVER_LIST.map((l) => l.id)).toEqual(expectedIds);
    for (const id of expectedIds) {
      expect(POLICY_LEVERS[id].id).toBe(id);
      expect(POLICY_LEVERS[id].name.length).toBeGreaterThan(5);
      expect(POLICY_LEVERS[id].mechanismSummary).not.toContain('\u2014');
      expect(POLICY_LEVERS[id].tradeoffHint).not.toContain('\u2014');
    }

    const run = playCompletedRun({
      seed: 'encore-cap-seed',
      scenarioId: 'corp-cloud-truce',
    });

    expect(() =>
      simulatePolicyEncore(run, [
        'mandatory-disclosure',
        'defection-levy',
        'shared-escrow',
      ]),
    ).toThrow(/more than 2/i);

    expect(() =>
      simulatePolicyEncore(run, ['defection-levy', 'defection-levy']),
    ).toThrow(/duplicate/i);
  });

  it('guarantees exact 0-lever parity with baseline across full and early-revoked runs', () => {
    const mixedRun = playCompletedRun({
      seed: 'parity-full-seed',
      scenarioId: 'corp-cloud-truce',
      actionChooser: (s) => (s.rounds.length % 2 === 0 ? 'cooperate' : 'defect'),
    });

    const encore = simulatePolicyEncore(mixedRun, [], 'actual');
    expect(encore.selectedLevers).toEqual([]);
    expect(encore.posture).toBe('actual');
    expect(encore.unintendedConsequences).toEqual([]);
    expect(encore.reformed.rounds).toEqual(mixedRun.rounds);
    expect(encore.reformed.playerTotal).toBe(encore.baseline.playerTotal);
    expect(encore.reformed.opponentTotal).toBe(encore.baseline.opponentTotal);
    expect(encore.reformed.deltaPlayerTotal).toBe(0);
    expect(encore.reformed.finalMandate).toBe(encore.baseline.finalMandate);
    expect(encore.reformed.mandateHeld).toBe(encore.baseline.mandateHeld);
    expect(encore.reformed.revokedRound).toBe(mixedRun.mandate.revokedRound);
    expect(encore.reformed.overrideCount).toBe(encore.baseline.overrideCount);
    expect(encore.reformed.finalMacro).toEqual(mixedRun.macro);
    expect(encore.reformed.finalRegimes).toEqual(encore.baseline.finalRegimes);
    expect(encore.reformed.projection).toEqual(encore.baseline.projection);
    expect(encore.verdictHeadline).not.toContain('\u2014');
    expect(encore.verdictSummary).not.toContain('\u2014');

    let revokedRun: RunState | null = null;
    for (let i = 0; i < 40; i += 1) {
      const candidate = playCompletedRun({
        seed: `revoke-${i}`,
        scenarioId: 'corp-cloud-truce',
      });
      if (candidate.mandate.revoked && (candidate.mandate.revokedRound ?? 99) < 6) {
        revokedRun = candidate;
        break;
      }
    }
    expect(revokedRun).not.toBeNull();

    const revokedParity = simulatePolicyEncore(revokedRun!, [], 'actual');
    expect(revokedParity.reformed.rounds).toEqual(revokedRun!.rounds);
    expect(revokedParity.reformed.mandateHeld).toBe(false);
    expect(revokedParity.reformed.revokedRound).toBe(
      revokedRun!.mandate.revokedRound,
    );
    expect(revokedParity.reformed.playerTotal).toBe(
      revokedParity.baseline.playerTotal,
    );
    expect(revokedParity.reformed.projection).toEqual(
      revokedParity.baseline.projection,
    );

    const coopPosture = simulatePolicyEncore(mixedRun, [], 'cooperative');
    expect(coopPosture.posture).toBe('cooperative');
    expect(coopPosture.reformed.rounds.every((r) => r.playerAction === 'cooperate')).toBe(
      true,
    );
    expect(coopPosture.reformed.playerTotal).not.toBe(
      mixedRun.playerTotal,
    );
  });

  it('applies all 6 policy levers deterministically with expected payoff, macro, mandate, and projection shifts', () => {
    // 1. mandatory-disclosure removes signal noise and lifts projection trust
    const noisyState = buildControlledDebriefRun({
      archetype: 'prisoners-dilemma',
      objective: 'reciprocator',
      lens: 'quarterly-board',
      modifiers: ['noisy-signals'],
    });
    const disclosure = simulatePolicyEncore(noisyState, ['mandatory-disclosure']);
    expect(disclosure.reformed.rounds.every((r) => !r.signalNoisy)).toBe(true);
    expect(disclosure.reformed.projection.finalPoint.trust).toBeGreaterThanOrEqual(
      disclosure.baseline.projection.finalPoint.trust,
    );

    // 2. defection-levy penalises defective payoffs by 2 (floor 0) and boosts mutual coop stability
    const defectState = buildControlledDebriefRun({
      archetype: 'prisoners-dilemma',
      objective: 'egoist',
      lens: 'quarterly-board',
      initialTrust: 70,
      initialStability: 70,
      initialConcentration: 35,
      playerActions: ['cooperate', 'defect', 'cooperate', 'defect', 'cooperate', 'defect'],
    });
    const levy = simulatePolicyEncore(defectState, ['defection-levy']);
    expect(levy.reformed.playerTotal).toBeLessThan(levy.baseline.playerTotal);
    expect(levy.reformed.opponentTotal).toBeLessThan(levy.baseline.opponentTotal);
    expect(levy.reformed.projection.finalPoint.coopShare).toBeGreaterThan(
      levy.baseline.projection.finalPoint.coopShare,
    );

    const coopState = buildControlledDebriefRun({
      archetype: 'prisoners-dilemma',
      objective: 'deontologist',
      lens: 'loss-aversion',
      initialStability: 50,
    });
    const levyOnCoop = simulatePolicyEncore(coopState, ['defection-levy']);
    expect(levyOnCoop.reformed.finalMacro.stability).toBeGreaterThan(
      coopState.macro.stability,
    );

    // 3. shared-escrow boosts mutual coop (+2 each), transfers on unilateral defection, and adds +4 concentration (+2 with concentration-cap)
    const escrowCoop = simulatePolicyEncore(coopState, ['shared-escrow']);
    expect(escrowCoop.reformed.playerTotal).toBe(coopState.playerTotal + 12);
    expect(escrowCoop.reformed.opponentTotal).toBe(coopState.opponentTotal + 12);
    expect(escrowCoop.reformed.finalMacro.concentration).toBe(
      Math.min(100, coopState.macro.concentration + 24),
    );

    const escrowWithCap = simulatePolicyEncore(coopState, [
      'shared-escrow',
      'concentration-cap',
    ]);
    expect(escrowWithCap.reformed.finalMacro.concentration).toBeLessThan(
      escrowCoop.reformed.finalMacro.concentration,
    );

    const unilateralState = buildControlledDebriefRun({
      archetype: 'prisoners-dilemma',
      objective: 'egoist',
      lens: 'quarterly-board',
      playerActions: Array(6).fill('cooperate'),
    });
    const escrowTransfer = simulatePolicyEncore(unilateralState, ['shared-escrow']);
    expect(escrowTransfer.reformed.playerTotal).toBeGreaterThan(
      escrowTransfer.baseline.playerTotal,
    );
    expect(escrowTransfer.reformed.opponentTotal).toBeLessThan(
      escrowTransfer.baseline.opponentTotal,
    );

    // 4. mandate-horizon-extension lowers floor to 25, lifts starting mandate +6, and rescues revoked mandates
    const fragileMandateState = buildControlledDebriefRun({
      archetype: 'prisoners-dilemma',
      objective: 'reciprocator',
      lens: 'loss-aversion',
      initialMandateScore: 44,
      playerActions: ['defect', 'cooperate', 'cooperate', 'cooperate', 'cooperate', 'cooperate'],
    });
    expect(fragileMandateState.mandate.revoked).toBe(true);
    const horizon = simulatePolicyEncore(fragileMandateState, [
      'mandate-horizon-extension',
    ]);
    expect(horizon.baseline.mandateHeld).toBe(false);
    expect(horizon.reformed.mandateHeld).toBe(true);
    expect(horizon.reformed.rounds.length).toBe(6);
    expect(horizon.reformed.rounds.length).toBeGreaterThan(
      fragileMandateState.rounds.length,
    );
    expect(horizon.reformed.finalMandate).toBeGreaterThanOrEqual(25);
    expect(horizon.reformed.finalMandate).toBeGreaterThan(
      horizon.baseline.finalMandate,
    );

    // 5. concentration-cap drops winner-takes-most, caps concentration <= 64 in projection, and trims Stag Hunt mutual coop by -1
    const stagCoopState = buildControlledDebriefRun({
      archetype: 'stag-hunt',
      objective: 'deontologist',
      lens: 'loss-aversion',
      modifiers: ['winner-takes-most'],
      initialConcentration: 62,
    });
    const capResult = simulatePolicyEncore(stagCoopState, ['concentration-cap']);
    expect(capResult.reformed.playerTotal).toBe(stagCoopState.playerTotal - 6);
    expect(capResult.reformed.finalMacro.concentration).toBeLessThan(
      stagCoopState.macro.concentration,
    );
    for (const point of capResult.reformed.projection.points.slice(1)) {
      expect(point.concentration).toBeLessThanOrEqual(64);
    }

    // 6. public-backstop cushions systemic-fragility drag (+4) and adds moral hazard drag (+3 conc, -2 stability) on egoist/opportunist/overconfidence defection
    const fragilityState = buildControlledDebriefRun({
      archetype: 'prisoners-dilemma',
      objective: 'reciprocator',
      lens: 'loss-aversion',
      initialStability: 15,
      initialTrust: 55,
      initialMandateScore: 45,
      playerActions: Array(6).fill('cooperate'),
    });
    const backstopCushion = simulatePolicyEncore(fragilityState, ['public-backstop']);
    expect(backstopCushion.reformed.finalMandate).toBeGreaterThan(
      backstopCushion.baseline.finalMandate,
    );

    const moralHazardState = buildControlledDebriefRun({
      archetype: 'prisoners-dilemma',
      objective: 'egoist',
      lens: 'quarterly-board',
      initialStability: 55,
      initialConcentration: 40,
      playerActions: Array(6).fill('cooperate'),
    });
    const backstopHazard = simulatePolicyEncore(moralHazardState, ['public-backstop']);
    expect(backstopHazard.reformed.finalMacro.concentration).toBeGreaterThan(
      moralHazardState.macro.concentration,
    );
    expect(backstopHazard.reformed.finalMacro.stability).toBeLessThan(
      moralHazardState.macro.stability,
    );
  });

  it('triggers all 6 unintended consequences only when their exact conditions hold', () => {
    // 1. Goodhart's Law ('goodhart-compliance')
    const goodhartLens = buildControlledDebriefRun({
      lens: 'regulatory-capture',
    });
    expect(
      simulatePolicyEncore(goodhartLens, ['mandatory-disclosure'])
        .unintendedConsequences.map((c) => c.id),
    ).toContain('goodhart-compliance');

    const goodhartPaired = buildControlledDebriefRun({
      lens: 'quarterly-board',
      objective: 'reciprocator',
    });
    expect(
      simulatePolicyEncore(goodhartPaired, [
        'mandatory-disclosure',
        'defection-levy',
      ]).unintendedConsequences.map((c) => c.id),
    ).toContain('goodhart-compliance');

    expect(
      simulatePolicyEncore(goodhartPaired, ['mandatory-disclosure'])
        .unintendedConsequences.map((c) => c.id),
    ).not.toContain('goodhart-compliance');

    // 2. Cobra Effect ('cobra-arbitrage')
    const cobraTrigger = buildControlledDebriefRun({
      archetype: 'hawk-dove',
      objective: 'reciprocator',
      lens: 'loss-aversion',
    });
    expect(
      simulatePolicyEncore(cobraTrigger, ['defection-levy'])
        .unintendedConsequences.map((c) => c.id),
    ).toContain('cobra-arbitrage');

    const cobraAbsent = buildControlledDebriefRun({
      archetype: 'prisoners-dilemma',
      objective: 'reciprocator',
      lens: 'loss-aversion',
    });
    expect(
      simulatePolicyEncore(cobraAbsent, ['defection-levy'])
        .unintendedConsequences.map((c) => c.id),
    ).not.toContain('cobra-arbitrage');

    // 3. Club Capture ('club-capture')
    const clubByConc = buildControlledDebriefRun({
      initialConcentration: 44,
      modifiers: [],
    });
    expect(
      simulatePolicyEncore(clubByConc, ['shared-escrow'])
        .unintendedConsequences.map((c) => c.id),
    ).toContain('club-capture');

    const clubAbsent = buildControlledDebriefRun({
      archetype: 'stag-hunt',
      objective: 'deontologist',
      lens: 'loss-aversion',
      initialConcentration: 20,
      modifiers: [],
    });
    expect(
      simulatePolicyEncore(clubAbsent, ['shared-escrow'])
        .unintendedConsequences.map((c) => c.id),
    ).not.toContain('club-capture');

    const clubByWinnerTakesMost = buildControlledDebriefRun({
      archetype: 'stag-hunt',
      objective: 'deontologist',
      lens: 'loss-aversion',
      initialConcentration: 20,
      modifiers: ['winner-takes-most'],
    });
    expect(
      simulatePolicyEncore(clubByWinnerTakesMost, ['shared-escrow'])
        .unintendedConsequences.map((c) => c.id),
    ).toContain('club-capture');
    // Paired with concentration-cap drops winner-takes-most and keeps concentration < 55
    expect(
      simulatePolicyEncore(clubByWinnerTakesMost, [
        'shared-escrow',
        'concentration-cap',
      ]).unintendedConsequences.map((c) => c.id),
    ).not.toContain('club-capture');

    // 4. Accountability Drift ('accountability-drift')
    const driftTrigger = buildControlledDebriefRun({
      lens: 'institutional-inertia',
    });
    expect(
      simulatePolicyEncore(driftTrigger, ['mandate-horizon-extension'])
        .unintendedConsequences.map((c) => c.id),
    ).toContain('accountability-drift');

    const driftAbsent = buildControlledDebriefRun({
      lens: 'loss-aversion',
    });
    expect(
      simulatePolicyEncore(driftAbsent, ['mandate-horizon-extension'])
        .unintendedConsequences.map((c) => c.id),
    ).not.toContain('accountability-drift');

    // 5. Coordination Chill ('coordination-chill')
    const chillTrigger = buildControlledDebriefRun({
      archetype: 'public-goods',
    });
    expect(
      simulatePolicyEncore(chillTrigger, ['concentration-cap'])
        .unintendedConsequences.map((c) => c.id),
    ).toContain('coordination-chill');

    const chillAbsent = buildControlledDebriefRun({
      archetype: 'prisoners-dilemma',
    });
    expect(
      simulatePolicyEncore(chillAbsent, ['concentration-cap'])
        .unintendedConsequences.map((c) => c.id),
    ).not.toContain('coordination-chill');

    // 6. Moral Hazard ('moral-hazard')
    const hazardTrigger = buildControlledDebriefRun({
      objective: 'opportunist',
      lens: 'loss-aversion',
    });
    expect(
      simulatePolicyEncore(hazardTrigger, ['public-backstop'])
        .unintendedConsequences.map((c) => c.id),
    ).toContain('moral-hazard');

    const hazardAbsent = buildControlledDebriefRun({
      objective: 'reciprocator',
      lens: 'loss-aversion',
    });
    expect(
      simulatePolicyEncore(hazardAbsent, ['public-backstop'])
        .unintendedConsequences.map((c) => c.id),
    ).not.toContain('moral-hazard');
  });

  it('diverges reformed vs baseline 50-cycle macro projections cleanly', () => {
    const trapped = buildControlledDebriefRun({
      archetype: 'prisoners-dilemma',
      objective: 'reciprocator',
      lens: 'quarterly-board',
      initialTrust: 45,
      initialStability: 48,
      initialConcentration: 52,
      playerActions: Array(6).fill('defect'),
    });

    const encore = simulatePolicyEncore(
      trapped,
      ['defection-levy', 'mandatory-disclosure'],
      'cooperative',
    );

    expect(encore.baseline.projection.points).toHaveLength(51);
    expect(encore.reformed.projection.points).toHaveLength(51);
    expect(encore.reformed.projection.finalPoint.coopShare).toBeGreaterThan(
      encore.baseline.projection.finalPoint.coopShare,
    );
    expect(encore.reformed.projection.finalPoint.trust).toBeGreaterThan(
      encore.baseline.projection.finalPoint.trust,
    );
  });

  it('handles ENTER_ENCORE, RETURN_TO_DEBRIEF, and USE_DILIGENCE guards in appReducer', () => {
    let app = createInitialAppState('QRM-20261209', true);

    // Ignored before debrief
    expect(appReducer(app, { type: 'ENTER_ENCORE' }).run.phase).toBe('briefing');
    expect(appReducer(app, { type: 'RETURN_TO_DEBRIEF' }).run.phase).toBe(
      'briefing',
    );

    app = appReducer(app, { type: 'START_PLAY' });
    const archetype = getArchetype(app.run.config.scenario.archetype);
    const coop =
      archetype.actions.find((a) => a.category === 'cooperative')?.id ??
      archetype.actions[0].id;

    while (app.run.phase === 'playing' || app.run.phase === 'checkpoint') {
      if (app.run.phase === 'checkpoint') {
        app = appReducer(app, {
          type: 'SUBMIT_CHECKPOINT',
          hypothesis: {
            submittedAfterRound: app.run.rounds.length,
            suspectedObjective: app.run.config.opponentProfile.objective,
            suspectedLens: app.run.config.opponentProfile.lens,
            predictedNextMove: coop,
            confidence: 75,
          },
        });
      } else {
        app = appReducer(app, { type: 'PLAY_ROUND', action: coop });
      }
    }

    expect(app.run.phase).toBe('debrief');

    // Return is ignored from debrief
    expect(appReducer(app, { type: 'RETURN_TO_DEBRIEF' })).toBe(app);

    // Enter encore from debrief
    app = appReducer(app, { type: 'ENTER_ENCORE' });
    expect(app.run.phase).toBe('encore');

    // Diligence is blocked during encore
    const tokensBefore = app.run.diligence.tokensRemaining;
    const afterDiligence = appReducer(app, {
      type: 'USE_DILIGENCE',
      kind: 'filings-check',
    });
    expect(afterDiligence).toBe(app);
    expect(afterDiligence.run.diligence.tokensRemaining).toBe(tokensBefore);

    // Return to debrief from encore
    app = appReducer(app, { type: 'RETURN_TO_DEBRIEF' });
    expect(app.run.phase).toBe('debrief');
  });
});
