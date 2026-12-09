import { describe, expect, it } from 'vitest';
import {
  buildPresetActionPlan,
  createRunFromSeed,
  getArchetype,
  simulateCustomCounterfactual,
  spendDiligence,
  startPlay,
  stepRound,
  submitCheckpoint,
} from './index';
import type { ActionId, RunState } from './index';

function playScriptedRun(
  seed: string,
  scenarioId: string,
  plan: ActionId[],
): RunState {
  let state = createRunFromSeed(seed, { scenarioId });
  state = startPlay(state);
  state = spendDiligence(state, 'filings-check');

  let index = 0;
  while (state.phase === 'playing' || state.phase === 'checkpoint') {
    if (state.phase === 'checkpoint') {
      const archetype = getArchetype(state.config.scenario.archetype);
      state = submitCheckpoint(state, {
        submittedAfterRound: state.rounds.length,
        suspectedObjective: state.config.opponentProfile.objective,
        suspectedLens: state.config.opponentProfile.lens,
        predictedNextMove: archetype.actions[0].id,
        confidence: 75,
      });
    } else {
      const action = plan[index] ?? plan[plan.length - 1];
      index += 1;
      state = stepRound(state, action);
    }
  }
  return state;
}

function findCompleted6RoundRun(): RunState {
  const plan: ActionId[] = [
    'hunt-stag',
    'hunt-stag',
    'hunt-hare',
    'hunt-stag',
    'hunt-hare',
    'hunt-stag',
  ];

  for (let i = 0; i < 60; i += 1) {
    const run = playScriptedRun(
      `cf-completed-${i}`,
      'policy-grid-compact',
      plan,
    );
    if (run.rounds.length === 6 && !run.mandate.revoked) {
      return run;
    }
  }
  throw new Error('Failed to locate a completed 6-round run for counterfactual parity test.');
}

describe('counterfactual engine', () => {
  it('achieves exact parity when replaying actual play on a completed 6-round run', () => {
    const run = findCompleted6RoundRun();
    expect(run.phase).toBe('debrief');
    expect(run.rounds).toHaveLength(6);
    expect(run.mandate.revoked).toBe(false);

    const actualPlan = buildPresetActionPlan(run.config, run.rounds, 'actual');
    expect(actualPlan).toEqual(run.rounds.map((r) => r.playerAction));

    const replay = simulateCustomCounterfactual(
      run.config,
      actualPlan,
      run.playerTotal,
    );

    expect(replay.playerTotal).toBe(run.playerTotal);
    expect(replay.opponentTotal).toBe(run.opponentTotal);
    expect(replay.deltaVsActual).toBe(0);
    expect(replay.finalMandate).toBe(run.mandate.score);
    expect(replay.mandateHeld).toBe(true);
    expect(replay.revokedRound).toBeNull();
    expect(replay.rounds).toEqual(run.rounds);
    expect(replay.finalMacro).toEqual(run.macro);
    expect(replay.finalRegimes).toEqual(run.activeRegimes);
  });

  it('maintains exact parity under capital-lock-in across multi-round category switches', () => {
    let lockInRun: RunState | null = null;
    const plan: ActionId[] = [
      'fair-split',
      'fair-split',
      'firm-offer',
      'firm-offer',
      'fair-split',
      'hardball-ultimatum',
    ];

    for (let i = 0; i < 120; i += 1) {
      const candidate = createRunFromSeed(`cf-lockin-${i}`, {
        scenarioId: 'corp-pharma-licensing',
      });
      if (candidate.config.modifiers.includes('capital-lock-in')) {
        const played = playScriptedRun(
          `cf-lockin-${i}`,
          'corp-pharma-licensing',
          plan,
        );
        if (played.rounds.length >= 2) {
          lockInRun = played;
          break;
        }
      }
    }

    expect(lockInRun).not.toBeNull();
    const run = lockInRun!;
    const actualPlan = buildPresetActionPlan(run.config, run.rounds, 'actual');
    const replay = simulateCustomCounterfactual(
      run.config,
      actualPlan,
      run.playerTotal,
    );

    expect(replay.playerTotal).toBe(run.playerTotal);
    expect(replay.finalMandate).toBe(run.mandate.score);
    expect(replay.rounds).toEqual(run.rounds);
  });

  it('is strictly deterministic across repeated calls', () => {
    const run = findCompleted6RoundRun();
    const customPlan: ActionId[] = [
      'hunt-hare',
      'hunt-stag',
      'hunt-hare',
      'hunt-hare',
      'hunt-stag',
      'hunt-stag',
    ];

    const first = simulateCustomCounterfactual(
      run.config,
      customPlan,
      run.playerTotal,
    );
    const second = simulateCustomCounterfactual(
      run.config,
      customPlan,
      run.playerTotal,
    );

    expect(first).toEqual(second);
    expect(first.playerActionPlan).toEqual(customPlan);
  });

  it('builds pivot-after-round-3 preserving Rounds 1 to 3 and flipping Rounds 4 to 6', () => {
    const coopMajorityRun = playScriptedRun(
      'cf-pivot-coop',
      'corp-cloud-truce',
      ['cooperate', 'cooperate', 'defect', 'cooperate', 'cooperate', 'cooperate'],
    );
    const pivotFromCoop = buildPresetActionPlan(
      coopMajorityRun.config,
      coopMajorityRun.rounds,
      'pivot-after-round-3',
    );
    expect(pivotFromCoop).toEqual([
      'cooperate',
      'cooperate',
      'defect',
      'defect',
      'defect',
      'defect',
    ]);

    const defectMajorityRun = playScriptedRun(
      'cf-pivot-defect',
      'corp-cloud-truce',
      ['defect', 'defect', 'cooperate', 'defect', 'defect', 'defect'],
    );
    const pivotFromDefect = buildPresetActionPlan(
      defectMajorityRun.config,
      defectMajorityRun.rounds,
      'pivot-after-round-3',
    );
    expect(pivotFromDefect).toEqual([
      'defect',
      'defect',
      'cooperate',
      'cooperate',
      'cooperate',
      'cooperate',
    ]);

    expect(
      buildPresetActionPlan(
        coopMajorityRun.config,
        coopMajorityRun.rounds,
        'always-cooperative',
      ),
    ).toEqual([
      'cooperate',
      'cooperate',
      'cooperate',
      'cooperate',
      'cooperate',
      'cooperate',
    ]);

    expect(
      buildPresetActionPlan(
        coopMajorityRun.config,
        coopMajorityRun.rounds,
        'defection-first',
      ),
    ).toEqual(['defect', 'defect', 'defect', 'defect', 'defect', 'defect']);

    // Short actual history pads missing rounds with cooperative action
    const shortActual = coopMajorityRun.rounds.slice(0, 2);
    const paddedActual = buildPresetActionPlan(
      coopMajorityRun.config,
      shortActual,
      'actual',
    );
    expect(paddedActual).toEqual([
      'cooperate',
      'cooperate',
      'cooperate',
      'cooperate',
      'cooperate',
      'cooperate',
    ]);

    const paddedPivot = buildPresetActionPlan(
      defectMajorityRun.config,
      defectMajorityRun.rounds.slice(0, 2),
      'pivot-after-round-3',
    );
    expect(paddedPivot).toEqual([
      'defect',
      'defect',
      'cooperate',
      'cooperate',
      'cooperate',
      'cooperate',
    ]);
  });

  it('stops counterfactual simulation cleanly on early Mandate revocation', () => {
    let revokedResult = null;
    let totalRounds = 6;

    for (let i = 0; i < 80; i += 1) {
      const base = createRunFromSeed(`cf-revoke-${i}`, {
        scenarioId: 'corp-cloud-truce',
      });
      const plan = buildPresetActionPlan(base.config, [], 'always-cooperative');
      const sim = simulateCustomCounterfactual(base.config, plan, 20);
      if (!sim.mandateHeld && sim.rounds.length < base.config.totalRounds) {
        revokedResult = sim;
        totalRounds = base.config.totalRounds;
        break;
      }
    }

    expect(revokedResult).not.toBeNull();
    expect(revokedResult!.rounds.length).toBeLessThan(totalRounds);
    expect(revokedResult!.mandateHeld).toBe(false);
    expect(revokedResult!.revokedRound).toBe(revokedResult!.rounds.length);
    expect(revokedResult!.finalMandate).toBeLessThan(35);
    expect(revokedResult!.deltaVsActual).toBe(revokedResult!.playerTotal - 20);
  });

  it('rejects empty plans and invalid action IDs', () => {
    const run = createRunFromSeed('cf-invalid-actions', {
      scenarioId: 'corp-cloud-truce',
    });

    expect(() => simulateCustomCounterfactual(run.config, [], 0)).toThrow();
    expect(() =>
      simulateCustomCounterfactual(
        run.config,
        ['cooperate', 'not-a-valid-action'],
        0,
      ),
    ).toThrow();
    expect(() =>
      simulateCustomCounterfactual(
        run.config,
        ['hunt-stag', 'cooperate'],
        0,
      ),
    ).toThrow();
  });
});
