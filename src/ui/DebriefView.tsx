import { useRef, useState, type KeyboardEvent } from 'react';
import { LENS_META, OBJECTIVE_META } from '../engine/agents';
import { getArchetype } from '../engine/archetypes';
import { buildSeedUrl } from '../engine/dailySeed';
import { getRegimeMeta } from '../engine/macroState';
import type { ActionId, RunState } from '../engine/types';
import { CounterfactualSimulator } from './CounterfactualSimulator';
import { MacroProjectionChart } from './MacroProjectionChart';

export interface DebriefViewProps {
  run: RunState;
  onNextRandomSeed: () => void;
  onReplaySeed: () => void;
  onLoadDaily: () => void;
  onEnterEncore?: () => void;
}

type DebriefTabId = 'incentive-map' | 'value-leakage' | 'philosophical-lens';

const DEBRIEF_TABS: Array<{ id: DebriefTabId; label: string }> = [
  { id: 'incentive-map', label: 'Incentive map' },
  { id: 'value-leakage', label: 'Value leakage & counterfactuals' },
  { id: 'philosophical-lens', label: 'Philosophical & historical lens' },
];

function formatSignedNumber(value: number): string {
  if (value > 0) {
    return `+${value}`;
  }
  return String(value);
}

export function DebriefView({
  run,
  onNextRandomSeed,
  onReplaySeed,
  onLoadDaily,
  onEnterEncore,
}: DebriefViewProps) {
  const { debrief, config, rounds, mandate, hypothesis } = run;
  const [activeTab, setActiveTab] = useState<DebriefTabId>('incentive-map');
  const [copyStatus, setCopyStatus] = useState('');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  if (!debrief) {
    return null;
  }

  const { scenario } = config;
  const archetype = getArchetype(scenario.archetype);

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

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % DEBRIEF_TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + DEBRIEF_TABS.length) % DEBRIEF_TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = DEBRIEF_TABS.length - 1;
    }

    if (nextIndex === null) {
      return;
    }

    event.preventDefault();
    setActiveTab(DEBRIEF_TABS[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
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
        setCopyStatus(`Copied shareable link for seed ${config.seed}.`);
        return;
      } catch {
        // Fall through to non-clipboard confirmation message
      }
    }

    setCopyStatus(`Shareable seed link ready: ${seedUrl}`);
  };

  const { incentiveMap, valueLeakage, philosophicalLens, calibration } =
    debrief;
  const conceptCards = [
    philosophicalLens.archetypeCard,
    philosophicalLens.objectiveCard,
    philosophicalLens.lensCard,
    ...philosophicalLens.modifierCards,
  ];

  return (
    <div className="jm-pyramid jm-stack jm-stack--loose">
      <div className="jm-stack jm-stack--tight">
        <ul className="jm-meta" aria-label="Completed run metadata">
          <li>{scenario.domainLabel}</li>
          <li>{archetype.name}</li>
          <li>
            {rounds.length} of {config.totalRounds} rounds
          </li>
          <li>
            Seed <code className="jm-seed-code">{config.seed}</code>
          </li>
        </ul>
        <h1 className="jm-pyramid__headline">{debrief.governingThought}</h1>
        <p>{debrief.framingSummary}</p>
      </div>

      <dl
        className="jm-figures jm-figures--hero"
        aria-label="Run outcome summary"
      >
        <div>
          <dt>Your outcome</dt>
          <dd>
            {debrief.outcomeScore}
            <span className="jm-figures__note">
              {scenario.counterpartyName}: {debrief.opponentScore}
            </span>
          </dd>
        </div>
        <div>
          <dt>Mandate</dt>
          <dd>
            {debrief.mandateHeld ? 'Held' : 'Revoked'}
            <span className="jm-figures__note">
              {debrief.mandateHeld
                ? `Final ${mandate.score} (floor ${mandate.floor})`
                : `Revoked Round ${debrief.mandateRevokedRound ?? '?'}`}
            </span>
          </dd>
        </div>
        <div>
          <dt>Value leakage</dt>
          <dd>
            {valueLeakage.leakagePoints}
            <span className="jm-figures__note">
              Pareto frontier {valueLeakage.paretoFrontierTotal}
            </span>
          </dd>
        </div>
        <div>
          <dt>Calibration</dt>
          <dd>
            {calibration ? calibration.totalScore : 'N/A'}
            <span className="jm-figures__note">
              {calibration
                ? `Brier ${calibration.brierScore.toFixed(2)}`
                : 'Checkpoint not reached'}
            </span>
          </dd>
        </div>
      </dl>

      <section className="jm-section" aria-label="Post-run analysis">
        <div className="jm-tabs">
          <div
            className="jm-tabs__list"
            role="tablist"
            aria-label="Debrief perspectives"
          >
            {DEBRIEF_TABS.map((tab, index) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  type="button"
                  role="tab"
                  id={`debrief-tab-${tab.id}`}
                  className="jm-tabs__tab"
                  aria-selected={isSelected}
                  aria-controls={`debrief-panel-${tab.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            className="jm-tabs__panel jm-stack"
            role="tabpanel"
            id="debrief-panel-incentive-map"
            aria-labelledby="debrief-tab-incentive-map"
            hidden={activeTab !== 'incentive-map'}
          >
            <h2>Revealed incentive structure</h2>
            <dl className="jm-summary-list jm-summary-list--no-actions">
              <div className="jm-summary-list__row">
                <dt>Counterparty objective</dt>
                <dd>{incentiveMap.trueObjectiveName}</dd>
              </div>
              <div className="jm-summary-list__row">
                <dt>Decision lens</dt>
                <dd>{incentiveMap.trueLensName}</dd>
              </div>
              <div className="jm-summary-list__row">
                <dt>Counterparty principal</dt>
                <dd>
                  {incentiveMap.opponentPrincipalLabel} (
                  <span className="jm-num">
                    {incentiveMap.opponentOverrideCount}
                  </span>{' '}
                  override
                  {incentiveMap.opponentOverrideCount === 1 ? '' : 's'})
                </dd>
              </div>
              <div className="jm-summary-list__row">
                <dt>Your principal</dt>
                <dd>
                  {incentiveMap.playerPrincipalLabel}:{' '}
                  {incentiveMap.playerPrincipalSummary}
                </dd>
              </div>
            </dl>

            {incentiveMap.hypothesisComparison && hypothesis && calibration ? (
              <div className="jm-stack jm-stack--tight">
                <h3>Mid-run hypothesis calibration</h3>
                <p className="jm-secondary-text">{calibration.summary}</p>
                <ul className="jm-list">
                  <li>
                    <strong>Objective call:</strong> You picked{' '}
                    {OBJECTIVE_META[hypothesis.suspectedObjective]?.name ??
                      hypothesis.suspectedObjective}{' '}
                    against {incentiveMap.trueObjectiveName}{' '}
                    <span
                      className={
                        incentiveMap.hypothesisComparison.objectiveMatch
                          ? 'jm-status jm-status--success'
                          : 'jm-status jm-status--error'
                      }
                    >
                      {incentiveMap.hypothesisComparison.objectiveMatch
                        ? 'Matched'
                        : 'Missed'}
                    </span>
                  </li>
                  <li>
                    <strong>Lens call:</strong> You picked{' '}
                    {LENS_META[hypothesis.suspectedLens]?.name ??
                      hypothesis.suspectedLens}{' '}
                    against {incentiveMap.trueLensName}{' '}
                    <span
                      className={
                        incentiveMap.hypothesisComparison.lensMatch
                          ? 'jm-status jm-status--success'
                          : 'jm-status jm-status--error'
                      }
                    >
                      {incentiveMap.hypothesisComparison.lensMatch
                        ? 'Matched'
                        : 'Missed'}
                    </span>
                  </li>
                  <li>
                    <strong>
                      Round {hypothesis.submittedAfterRound + 1} forecast (
                      {hypothesis.confidence}% confidence):
                    </strong>{' '}
                    {resolveActionLabel(hypothesis.predictedNextMove)}{' '}
                    <span
                      className={
                        incentiveMap.hypothesisComparison.predictionMatch
                          ? 'jm-status jm-status--success'
                          : 'jm-status jm-status--error'
                      }
                    >
                      {incentiveMap.hypothesisComparison.predictionMatch
                        ? 'Accurate'
                        : 'Missed'}
                    </span>
                  </li>
                </ul>
              </div>
            ) : null}
          </div>

          <div
            className="jm-tabs__panel jm-stack"
            role="tabpanel"
            id="debrief-panel-value-leakage"
            aria-labelledby="debrief-tab-value-leakage"
            hidden={activeTab !== 'value-leakage'}
          >
            <h2>Value leakage and counterfactual trajectories</h2>
            <dl className="jm-summary-list jm-summary-list--no-actions">
              <div className="jm-summary-list__row">
                <dt>Actual total</dt>
                <dd className="jm-num">{valueLeakage.actualPlayerTotal}</dd>
              </div>
              <div className="jm-summary-list__row">
                <dt>Mandate-safe best</dt>
                <dd className="jm-num">{valueLeakage.mandateSafeBestTotal}</dd>
              </div>
              <div className="jm-summary-list__row">
                <dt>Pareto frontier</dt>
                <dd className="jm-num">{valueLeakage.paretoFrontierTotal}</dd>
              </div>
              <div className="jm-summary-list__row">
                <dt>Leakage vs frontier</dt>
                <dd className="jm-num">{valueLeakage.leakagePoints}</dd>
              </div>
            </dl>

            <div
              className="jm-table-wrap"
              role="region"
              aria-label="Counterfactual outcomes"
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
                              .map((regimeId) => getRegimeMeta(regimeId).label)
                              .join(', ')
                          : 'None'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <CounterfactualSimulator run={run} />
          </div>

          <div
            className="jm-tabs__panel jm-stack"
            role="tabpanel"
            id="debrief-panel-philosophical-lens"
            aria-labelledby="debrief-tab-philosophical-lens"
            hidden={activeTab !== 'philosophical-lens'}
          >
            <div className="jm-stack jm-stack--tight">
              <h2>
                {philosophicalLens.historicalCase.title} (
                {philosophicalLens.historicalCase.year})
              </h2>
              <p>{philosophicalLens.historicalCase.summary}</p>
              <p>
                <strong>Lesson:</strong>{' '}
                {philosophicalLens.historicalCase.lesson}
              </p>
            </div>

            <MacroProjectionChart projection={debrief.macroProjection} />

            <div className="jm-stack jm-stack--tight">
              <h3>Active strategic concepts</h3>
              <ul className="jm-list">
                {conceptCards.map((card) => (
                  <li key={card.id} className="jm-stack jm-stack--tight">
                    <strong>{card.title}</strong>
                    <p>{card.summary}</p>
                    <p className="jm-secondary-text">
                      Watch for: {card.watchFor}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <details className="jm-details">
              <summary>
                Full round ledger ({rounds.length} rounds)
              </summary>
              <div className="jm-details__text">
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
            </details>
          </div>
        </div>
      </section>

      <section className="jm-section jm-stack" aria-label="Next actions">
        <div className="jm-cluster">
          <button
            type="button"
            className="jm-button"
            onClick={onNextRandomSeed}
          >
            Next random seed
          </button>
          {onEnterEncore ? (
            <button
              type="button"
              className="jm-button jm-button--tonal"
              onClick={onEnterEncore}
            >
              Act 4: Fix the rules
            </button>
          ) : null}
          <button
            type="button"
            className="jm-button jm-button--secondary"
            onClick={onReplaySeed}
          >
            Replay seed
          </button>
          <button
            type="button"
            className="jm-button jm-button--secondary"
            onClick={onLoadDaily}
          >
            Daily seed
          </button>
          <button
            type="button"
            className="jm-button jm-button--tonal"
            onClick={handleCopySeedLink}
          >
            Copy seed link
          </button>
        </div>
        <p className="jm-hint" role="status" aria-live="polite">
          {copyStatus}
        </p>
      </section>
    </div>
  );
}
