import { useState } from 'react';
import { getEditorialDispatch } from '../content/editorialDispatches';
import { getPhilosopher } from '../content/philosophers';
import { getArchetype } from '../engine/archetypes';
import { buildSeedUrl } from '../engine/dailySeed';
import {
  evaluateEditorialConsistency,
  OBJECTIVE_TO_PHILOSOPHER,
} from '../engine/editorial';
import { getRegimeMeta } from '../engine/macroState';
import type {
  ActionId,
  EditorialConsistencyResult,
  PrincipleCommitment,
  RunState,
} from '../engine/types';
import { CounterfactualSimulator } from './CounterfactualSimulator';
import { EditorialHeroSvg } from './illustrations/EditorialHeroSvg';
import { MacroProjectionChart } from './MacroProjectionChart';

export interface ClosingEssayViewProps {
  run: RunState;
  commitment: PrincipleCommitment | null;
  onEnterEncore: () => void;
  onNextRandomSeed: () => void;
  onReplaySeed: () => void;
  onLoadDaily: () => void;
}

function formatSignedNumber(value: number): string {
  if (value > 0) {
    return `+${value}`;
  }
  return String(value);
}

function getVerdictStatusClass(
  verdict: EditorialConsistencyResult['verdict'],
): string {
  if (verdict === 'Steadfast') {
    return 'jm-status jm-status--success';
  }
  if (verdict === 'Pragmatic shift') {
    return 'jm-status jm-status--warning';
  }
  return 'jm-status jm-status--error';
}

export function ClosingEssayView({
  run,
  commitment,
  onEnterEncore,
  onNextRandomSeed,
  onReplaySeed,
  onLoadDaily,
}: ClosingEssayViewProps) {
  const { debrief, config, rounds } = run;
  const [copyStatus, setCopyStatus] = useState('');

  if (!debrief) {
    return null;
  }

  const { scenario } = config;
  const archetype = getArchetype(scenario.archetype);
  const dispatch = getEditorialDispatch(scenario);
  const consistency = commitment
    ? evaluateEditorialConsistency(commitment, archetype)
    : null;

  const counterpartyPhilosopher = getPhilosopher(
    OBJECTIVE_TO_PHILOSOPHER[debrief.incentiveMap.trueObjective],
  );
  const leadPhilosophers = dispatch.leadPhilosophers.map((id) =>
    getPhilosopher(id),
  );

  const closingReflection = !debrief.mandateHeld
    ? dispatch.closingReflections.mandateLost
    : commitment?.socraticStance === 'revised'
      ? dispatch.closingReflections.revisedPrinciple
      : dispatch.closingReflections.heldPrinciple;

  const resolveActionLabel = (actionId: ActionId): string => {
    const copyLabel = scenario.actionCopy[actionId]?.shortLabel;
    if (copyLabel) {
      return copyLabel;
    }
    const metaLabel = archetype.actions.find(
      (action) => action.id === actionId,
    )?.defaultLabel;
    return metaLabel ?? actionId;
  };

  const handleCopySeedLink = async () => {
    const baseHref =
      typeof window !== 'undefined'
        ? window.location.href
        : 'https://quorum.local/';
    const seedUrl = buildSeedUrl(baseHref, config.seed);

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(seedUrl);
        setCopyStatus(`Copied shareable link for dispatch seed ${config.seed}.`);
        return;
      } catch {
        // Fall through to non-clipboard confirmation message
      }
    }

    setCopyStatus(`Shareable dispatch link ready: ${seedUrl}`);
  };

  const { incentiveMap, valueLeakage, philosophicalLens } = debrief;
  const { historicalCase } = philosophicalLens;
  const trimmedMarginNote = commitment?.marginNote.trim() ?? '';

  return (
    <div className="jm-pyramid jm-stack jm-stack--loose">
      <ol className="jm-chapter-strip" aria-label="Editorial chapters">
        <li className="jm-chapter-strip__item">Chapter I: Opening dispatch</li>
        <li className="jm-chapter-strip__item">
          Chapter II: Escalation and challenge
        </li>
        <li className="jm-chapter-strip__item" aria-current="step">
          Chapter III: Closing essay
        </li>
      </ol>

      <header className="jm-editorial-header">
        <div className="jm-stack jm-stack--tight">
          <ul className="jm-meta" aria-label="Completed dispatch metadata">
            <li>{dispatch.kicker}</li>
            <li>{archetype.name}</li>
            <li>
              {rounds.length} of {config.totalRounds} rounds
            </li>
            <li>
              Seed <code className="jm-seed-code">{config.seed}</code>
            </li>
          </ul>
          <h1 className="jm-pyramid__headline">{debrief.governingThought}</h1>
          <p className="jm-editorial-deck">{debrief.framingSummary}</p>
        </div>
        <EditorialHeroSvg motif={dispatch.motif} />
      </header>

      <section
        className="jm-section jm-editorial-prose"
        aria-labelledby="closing-reckoning-heading"
      >
        <h2 id="closing-reckoning-heading">The philosophical reckoning</h2>

        {commitment && consistency ? (
          <>
            <p>
              <span className={getVerdictStatusClass(consistency.verdict)}>
                {consistency.verdict}
              </span>{' '}
              <strong>{consistency.principleLabel}</strong> (
              {consistency.philosopherName},{' '}
              <span className="jm-num">{consistency.consistencyPct}%</span>{' '}
              alignment). {consistency.commentary}
            </p>

            {trimmedMarginNote.length > 0 ? (
              <blockquote className="jm-editorial-quote">
                <p>{trimmedMarginNote}</p>
                <cite className="jm-editorial-quote__cite">
                  Your margin note
                </cite>
              </blockquote>
            ) : null}

            <p>{closingReflection}</p>
          </>
        ) : null}

        <p>
          Across the table, {scenario.counterpartyName} acted from the tradition
          of <strong>{counterpartyPhilosopher.tradition}</strong> (
          {counterpartyPhilosopher.name}, modelled as{' '}
          {incentiveMap.trueObjectiveName}), distorted by a{' '}
          <strong>{incentiveMap.trueLensName}</strong> principal lens. Its{' '}
          {incentiveMap.opponentPrincipalLabel} overrode executive restraint{' '}
          <span className="jm-num">{incentiveMap.opponentOverrideCount}</span>{' '}
          {incentiveMap.opponentOverrideCount === 1 ? 'time' : 'times'}, pulling
          declared priorities toward immediate institutional pressure.
        </p>
      </section>

      <section
        className="jm-section jm-editorial-prose"
        aria-labelledby="closing-historical-heading"
      >
        <h2 id="closing-historical-heading">The historical parallel</h2>
        <h3>
          {historicalCase.title} ({historicalCase.year})
        </h3>
        <p>{historicalCase.summary}</p>
        <p>
          <strong>Lesson:</strong> {historicalCase.lesson}
        </p>

        <div className="jm-split jm-split--divided">
          {leadPhilosophers.map((philosopher) => (
            <div key={philosopher.id} className="jm-stack jm-stack--tight">
              <h3>{philosopher.name}</h3>
              <p className="jm-secondary-text">
                {philosopher.tradition} ({philosopher.era})
              </p>
              <p>{philosopher.keyTension}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        className="jm-section"
        aria-label="Fifty-cycle institutional horizon"
      >
        <MacroProjectionChart
          projection={debrief.macroProjection}
          title="Fifty-cycle institutional horizon"
        />
      </section>

      <section
        className="jm-section"
        aria-label="Strategic lens and alternative paths"
      >
        <details className="jm-details jm-lens-drawer">
          <summary>Open strategic lens and alternative paths</summary>
          <div className="jm-details__text">
            <div className="jm-stack jm-stack--tight">
              <h3>Benchmark counterfactuals</h3>
              <div
                className="jm-table-wrap"
                role="region"
                aria-label="Benchmark counterfactual outcomes"
                tabIndex={0}
              >
                <table className="jm-table">
                  <thead>
                    <tr>
                      <th scope="col">Strategy</th>
                      <th scope="col" className="jm-table__num">
                        You
                      </th>
                      <th scope="col" className="jm-table__num">
                        Counterparty
                      </th>
                      <th scope="col" className="jm-table__num">
                        Delta vs actual
                      </th>
                      <th scope="col" className="jm-table__num">
                        Final mandate
                      </th>
                      <th scope="col">Regimes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {valueLeakage.counterfactuals.map((cf) => (
                      <tr key={cf.id}>
                        <td>
                          <strong>{cf.label}</strong>
                          <div className="jm-secondary-text">
                            {cf.description}
                          </div>
                        </td>
                        <td className="jm-table__num">{cf.playerTotal}</td>
                        <td className="jm-table__num">{cf.opponentTotal}</td>
                        <td className="jm-table__num">
                          {formatSignedNumber(cf.deltaVsActual)}
                        </td>
                        <td className="jm-table__num">
                          {cf.finalMandate}{' '}
                          <span
                            className={
                              cf.mandateHeld
                                ? 'jm-status jm-status--success'
                                : 'jm-status jm-status--error'
                            }
                          >
                            {cf.mandateHeld ? 'Held' : 'Revoked'}
                          </span>
                        </td>
                        <td>
                          {cf.finalRegimes.length > 0
                            ? cf.finalRegimes
                                .map(
                                  (regimeId) => getRegimeMeta(regimeId).label,
                                )
                                .join(', ')
                            : 'None'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <CounterfactualSimulator run={run} />

            <div className="jm-stack jm-stack--tight">
              <h3>Full round ledger ({rounds.length} rounds)</h3>
              <div
                className="jm-table-wrap"
                role="region"
                aria-label="Full round ledger"
                tabIndex={0}
              >
                <table className="jm-table jm-table--compact">
                  <thead>
                    <tr>
                      <th scope="col">Round</th>
                      <th scope="col">Your move</th>
                      <th scope="col">Counterparty move</th>
                      <th scope="col" className="jm-table__num">
                        Payoff
                      </th>
                      <th scope="col" className="jm-table__num">
                        Mandate
                      </th>
                      <th scope="col">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rounds.map((record) => {
                      const playerLabel = resolveActionLabel(
                        record.playerAction,
                      );
                      const actualOppLabel = resolveActionLabel(
                        record.opponentAction,
                      );
                      const observedOppLabel = resolveActionLabel(
                        record.observedOpponentAction,
                      );

                      return (
                        <tr key={record.round}>
                          <td className="jm-num">R{record.round}</td>
                          <td>{playerLabel}</td>
                          <td>
                            {actualOppLabel}
                            {record.signalNoisy ? (
                              <div className="jm-secondary-text">
                                Reported as {observedOppLabel}
                              </div>
                            ) : null}
                          </td>
                          <td className="jm-table__num">
                            ({record.playerPayoff}, {record.opponentPayoff})
                          </td>
                          <td className="jm-table__num">
                            {record.mandateAfter} (
                            {formatSignedNumber(record.mandateDelta)})
                          </td>
                          <td>
                            {record.opponentPrincipalOverride ? (
                              <span className="jm-status jm-status--warning">
                                Principal override
                              </span>
                            ) : null}{' '}
                            {record.narrativeNote}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </details>
      </section>

      <section className="jm-section jm-stack" aria-label="Next actions">
        <div className="jm-cluster">
          <button
            type="button"
            className="jm-button"
            onClick={onNextRandomSeed}
          >
            Next dispatch
          </button>
          <button
            type="button"
            className="jm-button jm-button--tonal"
            onClick={onEnterEncore}
          >
            Rewrite the charter
          </button>
          <button
            type="button"
            className="jm-button jm-button--secondary"
            onClick={onReplaySeed}
          >
            Replay dispatch
          </button>
          <button
            type="button"
            className="jm-button jm-button--secondary"
            onClick={onLoadDaily}
          >
            Daily dispatch
          </button>
          <button
            type="button"
            className="jm-button jm-button--secondary"
            onClick={handleCopySeedLink}
          >
            Copy dispatch link
          </button>
        </div>
        <p className="jm-hint" role="status" aria-live="polite">
          {copyStatus}
        </p>
      </section>
    </div>
  );
}
