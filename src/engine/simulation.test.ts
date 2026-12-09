import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { SCENARIOS } from '../content';
import { appReducer, createInitialAppState } from '../state/runReducer';
import {
  ARCHETYPES,
  buildDebriefPyramid,
  createRunFromSeed,
  findSeedForScenario,
  getArchetype,
  resolveRoundStep,
  scoreCalibration,
  spendDiligence,
  startPlay,
  stepRound,
  submitCheckpoint,
} from './index';
import type {
  ActionId,
  ArchetypeId,
  DiligenceKind,
  LensId,
  MidRunHypothesis,
  ModifierId,
  ObjectiveId,
  RunState,
} from './index';

function pickMirroredAction(state: RunState): ActionId {
  const archetype = getArchetype(state.config.scenario.archetype);
  const coop =
    archetype.actions.find((a) => a.category === 'cooperative')?.id ??
    archetype.actions[0].id;
  if (state.rounds.length === 0) {
    return coop;
  }
  const lastObserved =
    state.rounds[state.rounds.length - 1].observedOpponentAction;
  const observedCat =
    archetype.actions.find((a) => a.id === lastObserved)?.category ?? 'mixed';
  return (
    archetype.actions.find((a) => a.category === observedCat)?.id ?? coop
  );
}

describe('simulation engine', () => {
  it('initialises runs deterministically within configured bounds', () => {
    const runA = createRunFromSeed('QRM-20261209', { isDailySeed: true });
    const runB = createRunFromSeed('QRM-20261209', { isDailySeed: true });
    const runC = createRunFromSeed('QRM-20261210', { isDailySeed: true });

    expect(runA).toEqual(runB);
    expect(runA.config.seed).toBe('QRM-20261209');
    expect(runA.config.isDailySeed).toBe(true);
    expect(runA.config.totalRounds).toBe(6);
    expect(runA.config.checkpointAfterRound).toBe(3);
    expect(runA.phase).toBe('briefing');
    expect(runA.currentRound).toBe(1);
    expect(runA.mandate.score).toBe(68);
    expect(runA.mandate.floor).toBe(35);
    expect(runA.opponentPrincipal.pressureThreshold).toBe(65);
    expect(runA.opponentPrincipal.pressure).toBeGreaterThanOrEqual(42);
    expect(runA.opponentPrincipal.pressure).toBeLessThanOrEqual(54);
    expect(runA.macro.trust).toBeGreaterThanOrEqual(56);
    expect(runA.macro.trust).toBeLessThanOrEqual(68);
    expect(runA.macro.stability).toBeGreaterThanOrEqual(58);
    expect(runA.macro.stability).toBeLessThanOrEqual(70);
    expect(runA.macro.concentration).toBeGreaterThanOrEqual(32);
    expect(runA.macro.concentration).toBeLessThanOrEqual(46);
    expect(runA.config.modifiers.length).toBeGreaterThanOrEqual(1);
    expect(runA.config.modifiers.length).toBeLessThanOrEqual(2);
    expect(new Set(runA.config.modifiers).size).toBe(
      runA.config.modifiers.length,
    );
    expect(runA).not.toEqual(runC);
    expect(() => createRunFromSeed('   ')).toThrow();
  });

  it('produces identical full runs for identical seeds', () => {
    const playFull = (seed: string): RunState => {
      let state = createRunFromSeed(seed, { scenarioId: 'corp-cloud-truce' });
      state = startPlay(state);
      state = spendDiligence(state, 'filings-check');
      for (let i = 0; i < 3; i += 1) {
        state = stepRound(state, pickMirroredAction(state));
      }
      if (state.phase === 'checkpoint') {
        state = submitCheckpoint(state, {
          submittedAfterRound: 3,
          suspectedObjective: 'reciprocator',
          suspectedLens: 'loss-aversion',
          predictedNextMove: 'cooperate',
          confidence: 75,
        });
      }
      while (state.phase === 'playing') {
        state = stepRound(state, pickMirroredAction(state));
      }
      return state;
    };

    const first = playFull('determinism-check-alpha');
    const second = playFull('determinism-check-alpha');
    expect(first).toEqual(second);
    expect(first.phase).toBe('debrief');
    expect(first.debrief).not.toBeNull();
  });

  it('completes the full 6-round flow across all 21 scenarios', () => {
    for (const scenario of SCENARIOS) {
      let state = createRunFromSeed('QRM-20261209', {
        scenarioId: scenario.id,
      });
      expect(state.phase).toBe('briefing');
      expect(state.config.scenario.id).toBe(scenario.id);

      state = startPlay(state);
      expect(state.phase).toBe('playing');

      for (let round = 1; round <= 3; round += 1) {
        expect(state.currentRound).toBe(round);
        state = stepRound(state, pickMirroredAction(state));
      }

      expect(state.rounds).toHaveLength(3);
      expect(state.phase).toBe('checkpoint');
      expect(() => stepRound(state, pickMirroredAction(state))).toThrow();

      const archetype = getArchetype(scenario.archetype);
      const hypothesis: MidRunHypothesis = {
        submittedAfterRound: 3,
        suspectedObjective: state.config.opponentProfile.objective,
        suspectedLens: state.config.opponentProfile.lens,
        predictedNextMove: archetype.actions[0].id,
        confidence: 75,
      };
      state = submitCheckpoint(state, hypothesis);
      expect(state.phase).toBe('playing');
      expect(state.currentRound).toBe(4);
      expect(state.hypothesis?.submittedAfterRound).toBe(3);

      for (let round = 4; round <= 6; round += 1) {
        expect(state.currentRound).toBe(round);
        state = stepRound(state, pickMirroredAction(state));
      }

      expect(state.rounds).toHaveLength(6);
      expect(state.phase).toBe('debrief');
      expect(state.mandate.revoked).toBe(false);
      expect(state.debrief).not.toBeNull();
      expect(state.debrief?.mandateHeld).toBe(true);
      expect(state.debrief?.calibration).not.toBeNull();
      expect(state.debrief?.valueLeakage.counterfactuals).toHaveLength(3);
      expect(state.debrief?.macroProjection.points).toHaveLength(51);
      expect(state.debrief?.governingThought).not.toContain('\u2014');
    }
  });

  it('ends the run immediately in debrief when Mandate is revoked early', () => {
    const candidateSeeds = Array.from({ length: 40 }, (_, idx) => `revoke-${idx}`);
    let revokedState: RunState | null = null;

    for (const seed of candidateSeeds) {
      let state = createRunFromSeed(seed, { scenarioId: 'corp-cloud-truce' });
      state = startPlay(state);
      while (state.phase === 'playing' || state.phase === 'checkpoint') {
        if (state.phase === 'checkpoint') {
          state = submitCheckpoint(state, {
            submittedAfterRound: 3,
            suspectedObjective: 'egoist',
            suspectedLens: 'quarterly-board',
            predictedNextMove: 'defect',
            confidence: 90,
          });
        } else {
          state = stepRound(state, 'cooperate');
        }
      }
      if (state.mandate.revoked && (state.mandate.revokedRound ?? 99) < 6) {
        revokedState = state;
        break;
      }
    }

    expect(revokedState).not.toBeNull();
    expect(revokedState!.phase).toBe('debrief');
    expect(revokedState!.mandate.revoked).toBe(true);
    expect(revokedState!.mandate.score).toBeLessThan(
      revokedState!.mandate.floor,
    );
    expect(revokedState!.rounds.length).toBeLessThan(6);
    expect(revokedState!.debrief).not.toBeNull();
    expect(revokedState!.debrief!.mandateHeld).toBe(false);
    expect(revokedState!.debrief!.mandateRevokedRound).toBe(
      revokedState!.mandate.revokedRound,
    );
    expect(() => stepRound(revokedState!, 'cooperate')).toThrow();
  });

  it('increments opponentPrincipal.overrideCount when opponent principal overrides', () => {
    const base = createRunFromSeed('override-seed', {
      scenarioId: 'corp-cloud-truce',
    });
    const step = resolveRoundStep({
      config: base.config,
      round: 1,
      playerAction: 'cooperate',
      macro: base.macro,
      mandate: base.mandate,
      opponentPrincipal: {
        ...base.opponentPrincipal,
        pressure: base.opponentPrincipal.pressureThreshold,
        overrideActive: true,
        overrideCount: 0,
      },
      activeRegimes: [],
      rounds: [],
    });

    expect(step.record.opponentPrincipalOverride).toBe(true);
    expect(step.opponentPrincipal.overrideCount).toBe(1);
  });

  it('enforces the Diligence 2-token cap and rejects duplicate checks', () => {
    let state = createRunFromSeed('diligence-cap-seed');
    state = startPlay(state);

    expect(state.diligence.tokensRemaining).toBe(2);
    expect(state.diligence.maxTokens).toBe(2);

    state = spendDiligence(state, 'filings-check');
    expect(state.diligence.tokensRemaining).toBe(1);
    expect(state.diligence.findings).toHaveLength(1);
    expect(state.diligence.findings[0].implicatedLens).toBe(
      state.config.opponentProfile.lens,
    );

    expect(() => spendDiligence(state, 'filings-check')).toThrow();

    state = spendDiligence(state, 'channel-check');
    expect(state.diligence.tokensRemaining).toBe(0);
    expect(state.diligence.findings).toHaveLength(2);
    expect(state.diligence.findings[1].eliminatedObjectives).toHaveLength(4);
    expect(state.diligence.findings[1].eliminatedObjectives).not.toContain(
      state.config.opponentProfile.objective,
    );

    expect(() => spendDiligence(state, 'regulatory-sounding')).toThrow();

    let regulatoryRun = createRunFromSeed('diligence-reg-seed');
    regulatoryRun = spendDiligence(regulatoryRun, 'regulatory-sounding');
    expect(regulatoryRun.diligence.findings[0].regimeHint).toBeTruthy();

    while (
      regulatoryRun.phase === 'briefing' ||
      regulatoryRun.phase === 'playing' ||
      regulatoryRun.phase === 'checkpoint'
    ) {
      if (regulatoryRun.phase === 'briefing') {
        regulatoryRun = startPlay(regulatoryRun);
      } else if (regulatoryRun.phase === 'checkpoint') {
        const action = getArchetype(regulatoryRun.config.scenario.archetype)
          .actions[0].id;
        regulatoryRun = submitCheckpoint(regulatoryRun, {
          submittedAfterRound: 3,
          suspectedObjective: 'utilitarian',
          suspectedLens: 'loss-aversion',
          predictedNextMove: action,
          confidence: 50,
        });
      } else {
        regulatoryRun = stepRound(
          regulatoryRun,
          pickMirroredAction(regulatoryRun),
        );
      }
    }
    expect(() => spendDiligence(regulatoryRun, 'filings-check')).toThrow();
  });

  it('scores calibration so 90% hit > 50% hit > 90% miss', () => {
    const hit90 = scoreCalibration(
      {
        submittedAfterRound: 3,
        suspectedObjective: 'reciprocator',
        suspectedLens: 'loss-aversion',
        predictedNextMove: 'cooperate',
        confidence: 90,
      },
      'reciprocator',
      'loss-aversion',
      'cooperate',
    );
    const hit50 = scoreCalibration(
      {
        submittedAfterRound: 3,
        suspectedObjective: 'reciprocator',
        suspectedLens: 'loss-aversion',
        predictedNextMove: 'cooperate',
        confidence: 50,
      },
      'reciprocator',
      'loss-aversion',
      'cooperate',
    );
    const miss90 = scoreCalibration(
      {
        submittedAfterRound: 3,
        suspectedObjective: 'egoist',
        suspectedLens: 'quarterly-board',
        predictedNextMove: 'defect',
        confidence: 90,
      },
      'reciprocator',
      'loss-aversion',
      'cooperate',
    );

    expect(hit90.totalScore).toBeGreaterThan(hit50.totalScore);
    expect(hit50.totalScore).toBeGreaterThan(miss90.totalScore);
    expect(hit90.objectiveCorrect).toBe(true);
    expect(hit90.lensCorrect).toBe(true);
    expect(hit90.predictionCorrect).toBe(true);
    expect(miss90.totalScore).toBeGreaterThanOrEqual(0);
    expect(hit90.totalScore).toBeLessThanOrEqual(100);
    expect(hit90.summary).not.toContain('\u2014');

    const partialHit90 = scoreCalibration(
      {
        submittedAfterRound: 3,
        suspectedObjective: 'reciprocator',
        suspectedLens: 'regulatory-capture',
        predictedNextMove: 'cooperate',
        confidence: 90,
      },
      'reciprocator',
      'loss-aversion',
      'cooperate',
    );
    const partialHit50 = scoreCalibration(
      {
        submittedAfterRound: 3,
        suspectedObjective: 'reciprocator',
        suspectedLens: 'regulatory-capture',
        predictedNextMove: 'cooperate',
        confidence: 50,
      },
      'reciprocator',
      'loss-aversion',
      'cooperate',
    );
    expect(partialHit90.totalScore).toBeGreaterThan(partialHit50.totalScore);
  });

  it('replays counterfactual strategies deterministically and matches live Always cooperative play', () => {
    let state = createRunFromSeed('counterfactual-coop-seed', {
      scenarioId: 'policy-grid-compact',
    });
    state = startPlay(state);
    while (state.phase === 'playing' || state.phase === 'checkpoint') {
      if (state.phase === 'checkpoint') {
        state = submitCheckpoint(state, {
          submittedAfterRound: 3,
          suspectedObjective: state.config.opponentProfile.objective,
          suspectedLens: state.config.opponentProfile.lens,
          predictedNextMove: 'hunt-stag',
          confidence: 75,
        });
      } else {
        state = stepRound(state, 'hunt-stag');
      }
    }

    const debriefA = buildDebriefPyramid(state);
    const debriefB = buildDebriefPyramid(state);
    expect(debriefA).toEqual(debriefB);
    expect(debriefA.valueLeakage.counterfactuals.map((c) => c.label)).toEqual([
      'Always cooperative',
      'Conditional reciprocation',
      'Defection-first',
    ]);

    const alwaysCoop = debriefA.valueLeakage.counterfactuals[0];
    expect(alwaysCoop.playerTotal).toBe(state.playerTotal);
    expect(alwaysCoop.opponentTotal).toBe(state.opponentTotal);
    expect(alwaysCoop.finalMandate).toBe(state.mandate.score);
    expect(alwaysCoop.deltaVsActual).toBe(0);

    expect(debriefA.macroProjection.points).toHaveLength(51);
    expect(debriefA.macroProjection.points.map((point) => point.cycle)).toEqual(
      Array.from({ length: 51 }, (_, index) => index),
    );
  });

  it('validates that SCENARIOS actionCopy and diligencePrompts match ARCHETYPES', () => {
    const requiredDiligence: DiligenceKind[] = [
      'filings-check',
      'channel-check',
      'regulatory-sounding',
    ];

    for (const scenario of SCENARIOS) {
      const archetype = ARCHETYPES[scenario.archetype];
      expect(archetype).toBeDefined();

      const scenarioActionIds = Object.keys(scenario.actionCopy).sort();
      const archetypeActionIds = archetype.actions.map((a) => a.id).sort();
      expect(scenarioActionIds).toEqual(archetypeActionIds);

      for (const kind of requiredDiligence) {
        expect(scenario.diligencePrompts[kind]).toBeDefined();
        expect(scenario.diligencePrompts[kind].label.length).toBeGreaterThan(0);
      }
    }
  });

  it('supports view navigation and full run lifecycle through appReducer', () => {
    let app = createInitialAppState('reducer-seed', false);
    expect(app.view).toBe('play');
    expect(app.run.phase).toBe('briefing');

    app = appReducer(app, { type: 'SET_VIEW', view: 'guide' });
    expect(app.view).toBe('guide');

    app = appReducer(app, { type: 'LOAD_SEED', seed: 'QRM-20261209', isDailySeed: true });
    expect(app.view).toBe('play');
    expect(app.run.config.seed).toBe('QRM-20261209');
    expect(app.run.config.isDailySeed).toBe(true);

    app = appReducer(app, { type: 'START_PLAY' });
    expect(app.run.phase).toBe('playing');

    app = appReducer(app, { type: 'USE_DILIGENCE', kind: 'filings-check' });
    expect(app.run.diligence.tokensRemaining).toBe(1);

    const action = pickMirroredAction(app.run);
    app = appReducer(app, { type: 'PLAY_ROUND', action });
    expect(app.run.rounds).toHaveLength(1);

    app = appReducer(app, { type: 'RESTART_SEED' });
    expect(app.run.phase).toBe('briefing');
    expect(app.run.rounds).toHaveLength(0);
    expect(app.run.config.seed).toBe('QRM-20261209');
  });

  it('runs all 21 Balanced Triad scenarios across all 7 archetypes cleanly to debrief', () => {
    expect(SCENARIOS).toHaveLength(21);

    const archetypesSeen = new Set<ArchetypeId>();
    const domainCounts: Record<string, number> = {};

    for (const scenario of SCENARIOS) {
      archetypesSeen.add(scenario.archetype);
      domainCounts[scenario.domain] = (domainCounts[scenario.domain] ?? 0) + 1;

      let state = createRunFromSeed(`wave2-flow-${scenario.id}`, {
        scenarioId: scenario.id,
      });
      state = startPlay(state);

      while (state.phase === 'playing' || state.phase === 'checkpoint') {
        if (state.phase === 'checkpoint') {
          const archetype = getArchetype(scenario.archetype);
          state = submitCheckpoint(state, {
            submittedAfterRound: state.rounds.length,
            suspectedObjective: state.config.opponentProfile.objective,
            suspectedLens: state.config.opponentProfile.lens,
            predictedNextMove: archetype.actions[0].id,
            confidence: 75,
          });
        } else {
          state = stepRound(state, pickMirroredAction(state));
        }
      }

      expect(state.phase).toBe('debrief');
      expect(state.rounds.length).toBeGreaterThanOrEqual(1);
      expect(state.rounds.length).toBeLessThanOrEqual(6);
      expect(state.debrief).not.toBeNull();
      expect(state.debrief?.valueLeakage.counterfactuals).toHaveLength(3);
      expect(state.debrief?.philosophicalLens.archetypeCard.id).toBe(
        scenario.archetype,
      );
      expect(state.debrief?.philosophicalLens.objectiveCard.id).toBe(
        state.config.opponentProfile.objective,
      );
      expect(state.debrief?.philosophicalLens.lensCard.id).toBe(
        state.config.opponentProfile.lens,
      );
      expect(state.debrief?.governingThought).not.toContain('\u2014');
      expect(state.debrief?.framingSummary).not.toContain('\u2014');
    }

    expect(archetypesSeen.size).toBe(7);
    expect(domainCounts).toEqual({
      corporate: 7,
      policy: 7,
      frontier: 7,
    });
  });

  it('resolves a deterministic seed via findSeedForScenario for every scenario', () => {
    for (const scenario of SCENARIOS) {
      const seedA = findSeedForScenario(scenario.id);
      const seedB = findSeedForScenario(scenario.id);
      expect(seedA).toBe(seedB);
      expect(seedA).toMatch(/^QRM-S-\d+$/);

      const run = createRunFromSeed(seedA);
      expect(run.config.scenario.id).toBe(scenario.id);

      const nextSeed = findSeedForScenario(scenario.id, 100);
      expect(nextSeed).toMatch(/^QRM-S-\d+$/);
      expect(Number(nextSeed.replace('QRM-S-', ''))).toBeGreaterThanOrEqual(100);
      expect(createRunFromSeed(nextSeed).config.scenario.id).toBe(scenario.id);
    }

    expect(() => findSeedForScenario('unknown-scenario-id')).toThrow();
  });

  it('rolls all 8 objectives, 5 lenses, and 8 modifiers cleanly across seeds', () => {
    const seenObjectives = new Set<ObjectiveId>();
    const seenLenses = new Set<LensId>();
    const seenModifiers = new Set<ModifierId>();

    for (let i = 1; i <= 250; i += 1) {
      const run = createRunFromSeed(`QRM-ROSTER-${i}`);
      seenObjectives.add(run.config.opponentProfile.objective);
      seenLenses.add(run.config.opponentProfile.lens);
      for (const modifier of run.config.modifiers) {
        seenModifiers.add(modifier);
      }
    }

    expect(seenObjectives).toEqual(
      new Set<ObjectiveId>([
        'utilitarian',
        'realist',
        'deontologist',
        'reciprocator',
        'rawlsian',
        'egoist',
        'virtue-steward',
        'opportunist',
      ]),
    );
    expect(seenLenses).toEqual(
      new Set<LensId>([
        'quarterly-board',
        'loss-aversion',
        'regulatory-capture',
        'overconfidence',
        'institutional-inertia',
      ]),
    );
    expect(seenModifiers).toEqual(
      new Set<ModifierId>([
        'noisy-signals',
        'asymmetric-stakes',
        'reputation-spillover',
        'shadow-of-the-future',
        'exit-option',
        'third-party-audit',
        'capital-lock-in',
        'winner-takes-most',
      ]),
    );
  });

  it('enforces static fs guard: zero Math.random or React/DOM imports in non-test src/engine/*.ts', () => {
    const engineDir = resolve(process.cwd(), 'src/engine');
    const files = readdirSync(engineDir).filter(
      (file) => file.endsWith('.ts') && !file.endsWith('.test.ts'),
    );

    expect(files.length).toBeGreaterThanOrEqual(14);
    expect(files).toContain('counterfactual.ts');
    expect(files).toContain('macroProjection.ts');
    expect(files).toContain('policyEncore.ts');

    for (const file of files) {
      const content = readFileSync(join(engineDir, file), 'utf8');
      expect(content, `${file} must not call Math.random`).not.toMatch(
        /\bMath\.random\b/,
      );
      expect(content, `${file} must not import React`).not.toMatch(
        /from\s+['"]react(?:\/[^'"]*)?['"]/,
      );
      expect(content, `${file} must not import react-dom`).not.toMatch(
        /from\s+['"]react-dom(?:\/[^'"]*)?['"]/,
      );
      expect(content, `${file} must not reference window or document`).not.toMatch(
        /\b(?:window|document|HTMLElement)\b/,
      );
      expect(content, `${file} must not contain em dashes`).not.toContain(
        '\u2014',
      );
    }
  });
});
