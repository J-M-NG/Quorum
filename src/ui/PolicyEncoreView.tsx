import { useState } from 'react';
import {
  MAX_POLICY_LEVERS,
  POLICY_LEVER_LIST,
  simulatePolicyEncore,
} from '../engine/policyEncore';
import type {
  PolicyEncorePosture,
  PolicyLeverId,
  RunState,
} from '../engine/types';
import { MacroProjectionChart } from './MacroProjectionChart';

export type PolicyEncoreViewProps = {
  run: RunState;
  onReturnToDebrief: () => void;
  onNextRandomSeed: () => void;
  onReplaySeed: () => void;
};

function clampPercent(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.max(0, Math.min(100, value));
}

function formatSignedNumber(value: number): string {
  const clean = Number.isFinite(value) ? Number(value.toFixed(2)) : 0;
  if (clean > 0) {
    return `+${clean}`;
  }
  return String(clean);
}

export function PolicyEncoreView({
  run,
  onReturnToDebrief,
  onNextRandomSeed,
  onReplaySeed,
}: PolicyEncoreViewProps) {
  const [selectedLevers, setSelectedLevers] = useState<PolicyLeverId[]>([]);
  const [posture, setPosture] = useState<PolicyEncorePosture>('actual');

  const result = simulatePolicyEncore(run, selectedLevers, posture);
  const { config } = run;
  const { scenario } = config;

  const toggleLever = (leverId: PolicyLeverId) => {
    setSelectedLevers((previous) => {
      if (previous.includes(leverId)) {
        return previous.filter((id) => id !== leverId);
      }
      if (previous.length >= MAX_POLICY_LEVERS) {
        return previous;
      }
      return [...previous, leverId];
    });
  };

  const hasErrorFlag = result.unintendedConsequences.some(
    (flag) => flag.severity === 'error',
  );

  const cycleCount =
    result.reformed.projection.cycles > 0
      ? result.reformed.projection.cycles
      : 50;

  const reformedCoopPct = Math.round(
    clampPercent(result.reformed.projection.finalPoint.coopShare * 100),
  );
  const baselineCoopPct = Math.round(
    clampPercent(result.baseline.projection.finalPoint.coopShare * 100),
  );
  const coopDeltaPct = reformedCoopPct - baselineCoopPct;

  const reformedStability = Math.round(
    clampPercent(result.reformed.projection.finalPoint.stability),
  );
  const baselineStability = Math.round(
    clampPercent(result.baseline.projection.finalPoint.stability),
  );
  const stabilityDelta = reformedStability - baselineStability;

  return (
    <div className="jm-stack jm-stack--loose">
      <div className="jm-stack jm-stack--tight">
        <ul className="jm-meta" aria-label="Institutional ethics epilogue metadata">
          <li>Institutional ethics epilogue</li>
          <li>{scenario.domainLabel}</li>
          <li>
            Seed <code className="jm-seed-code">{config.seed}</code>
          </li>
          <li>
            {selectedLevers.length} / {MAX_POLICY_LEVERS} levers active
          </li>
        </ul>
        <h1>Rewrite the charter</h1>
        <p className="jm-editorial-deck">
          You have a {MAX_POLICY_LEVERS}-lever reform budget to reshape the
          institutional charter and test how a rational counterparty adapts to
          your new constraints.
        </p>
      </div>

      <section
        className="jm-section jm-stack"
        aria-label="Institutional reform controls"
      >
        <fieldset className="jm-fieldset">
          <legend className="jm-label jm-label--large">
            Choose up to {MAX_POLICY_LEVERS} institutional policy levers
          </legend>
          <div className="jm-encore-levers">
            {POLICY_LEVER_LIST.map((lever) => {
              const isSelected = selectedLevers.includes(lever.id);
              const isDisabled =
                !isSelected && selectedLevers.length >= MAX_POLICY_LEVERS;

              return (
                <label
                  key={lever.id}
                  className="jm-encore-lever"
                  data-selected={isSelected ? 'true' : undefined}
                  data-disabled={isDisabled ? 'true' : undefined}
                >
                  <input
                    type="checkbox"
                    className="jm-encore-lever__input"
                    checked={isSelected}
                    disabled={isDisabled}
                    onChange={() => toggleLever(lever.id)}
                  />
                  <span className="jm-encore-lever__body">
                    <span className="jm-encore-lever__title">{lever.name}</span>
                    <span className="jm-encore-lever__hint">
                      {lever.mechanismSummary}
                    </span>
                    <span className="jm-encore-lever__hint">
                      Trade-off: {lever.tradeoffHint}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="jm-stack jm-stack--tight">
          <span className="jm-label" id="encore-posture-label">
            Action posture
          </span>
          <div
            className="jm-cf-sim__presets"
            role="group"
            aria-labelledby="encore-posture-label"
          >
            <button
              type="button"
              className="jm-button jm-button--secondary"
              aria-pressed={posture === 'actual'}
              onClick={() => setPosture('actual')}
            >
              Your actual moves
            </button>
            <button
              type="button"
              className="jm-button jm-button--secondary"
              aria-pressed={posture === 'cooperative'}
              onClick={() => setPosture('cooperative')}
            >
              Cooperative norm
            </button>
          </div>
        </div>
      </section>

      {result.unintendedConsequences.length > 0 ? (
        <div
          className={
            hasErrorFlag
              ? 'jm-banner jm-banner--error'
              : 'jm-banner jm-banner--warning'
          }
          role="alert"
        >
          <p className="jm-banner__title">
            {result.unintendedConsequences.length === 1
              ? 'Unintended consequence triggered'
              : `${result.unintendedConsequences.length} unintended consequences triggered`}
          </p>
          {result.unintendedConsequences.map((flag) => (
            <p key={flag.id}>
              <strong>
                {flag.mechanism}: {flag.title}.
              </strong>{' '}
              {flag.explanation}
            </p>
          ))}
        </div>
      ) : null}

      <section
        className="jm-section jm-encore-compare"
        aria-label="Reformed versus baseline comparison"
      >
        <div className="jm-stack jm-stack--tight">
          <h2 className="jm-pyramid__headline">{result.verdictHeadline}</h2>
          <p>{result.verdictSummary}</p>
        </div>

        <dl
          className="jm-figures jm-figures--hero"
          aria-label="Reformed outcome comparison"
          aria-live="polite"
        >
          <div>
            <dt>Reformed {config.totalRounds}-round score</dt>
            <dd>
              <span className="jm-num">{result.reformed.playerTotal}</span>
              <span className="jm-figures__note">
                {formatSignedNumber(result.reformed.deltaPlayerTotal)} vs
                baseline ({result.baseline.playerTotal})
              </span>
            </dd>
          </div>
          <div>
            <dt>Reformed mandate</dt>
            <dd>
              {result.reformed.mandateHeld ? 'Held' : 'Revoked'}
              <span className="jm-figures__note">
                {result.reformed.mandateHeld
                  ? `Final ${result.reformed.finalMandate} (baseline ${result.baseline.finalMandate})`
                  : `Revoked Round ${result.reformed.revokedRound ?? '?'} (baseline ${result.baseline.finalMandate})`}
              </span>
            </dd>
          </div>
          <div>
            <dt>Cycle-{cycleCount} cooperation</dt>
            <dd>
              <span className="jm-num">{reformedCoopPct}%</span>
              <span className="jm-figures__note">
                {formatSignedNumber(coopDeltaPct)} pp vs baseline (
                {baselineCoopPct}%)
              </span>
            </dd>
          </div>
          <div>
            <dt>Cycle-{cycleCount} stability</dt>
            <dd>
              <span className="jm-num">{reformedStability}</span>
              <span className="jm-figures__note">
                {formatSignedNumber(stabilityDelta)} vs baseline (
                {baselineStability})
              </span>
            </dd>
          </div>
        </dl>
      </section>

      <section
        className="jm-panel"
        aria-label="Reformed versus baseline trajectory chart"
      >
        <div className="jm-panel__body">
          <MacroProjectionChart
            projection={result.reformed.projection}
            baselineProjection={result.baseline.projection}
            title="50-cycle reformed vs baseline trajectory"
          />
        </div>
      </section>

      <section className="jm-section jm-stack" aria-label="Next actions">
        <div className="jm-cluster">
          <button
            type="button"
            className="jm-button jm-button--secondary"
            onClick={onReturnToDebrief}
          >
            Return to closing essay
          </button>
          <button
            type="button"
            className="jm-button"
            onClick={onNextRandomSeed}
          >
            Next dispatch
          </button>
          <button
            type="button"
            className="jm-button jm-button--secondary"
            onClick={onReplaySeed}
          >
            Replay dispatch
          </button>
        </div>
      </section>
    </div>
  );
}
