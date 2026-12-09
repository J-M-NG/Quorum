import { useState, type CSSProperties } from 'react';
import { LENS_META, OBJECTIVE_META } from '../engine/agents';
import { getArchetype } from '../engine/archetypes';
import { getRegimeMeta } from '../engine/macroState';
import { MODIFIER_DEFINITIONS } from '../engine/modifiers';
import type { ActionId, DiligenceKind, RunState } from '../engine/types';
import { PayoffMatrix } from './PayoffMatrix';

export interface PlayViewProps {
  run: RunState;
  onPlayRound: (action: ActionId) => void;
  onUseDiligence: (kind: DiligenceKind) => void;
}

const DILIGENCE_ORDER: DiligenceKind[] = [
  'filings-check',
  'channel-check',
  'regulatory-sounding',
];

function clampPercent(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.max(0, Math.min(100, value));
}

function formatSignedDelta(delta: number): string {
  if (delta > 0) {
    return `+${delta}`;
  }
  return String(delta);
}

export function PlayView({
  run,
  onPlayRound,
  onUseDiligence,
}: PlayViewProps) {
  const { config, mandate, diligence, macro, activeRegimes, rounds } = run;
  const { scenario } = config;
  const archetype = getArchetype(scenario.archetype);

  const [selectedAction, setSelectedAction] = useState<ActionId>(
    () => archetype.actions[0]?.id ?? '',
  );

  const activeSelectedAction = archetype.actions.some(
    (action) => action.id === selectedAction,
  )
    ? selectedAction
    : (archetype.actions[0]?.id ?? '');

  const displayRound =
    run.currentRound > 0
      ? Math.min(run.currentRound, config.totalRounds)
      : Math.min(rounds.length + 1, config.totalRounds);

  const isPlayLocked =
    mandate.revoked || rounds.length >= config.totalRounds;

  const isNearFloor = !mandate.revoked && mandate.score <= mandate.floor + 12;
  const showBanner =
    mandate.revoked || activeRegimes.length > 0 || isNearFloor;

  const mandateMeterClass = mandate.revoked
    ? 'jm-mandate-meter jm-mandate-meter--error'
    : isNearFloor
      ? 'jm-mandate-meter jm-mandate-meter--warning'
      : 'jm-mandate-meter';

  const mandateMeterStyle = {
    '--jm-mandate-floor': `${clampPercent(mandate.floor)}%`,
    '--jm-bar': `${clampPercent(mandate.score)}%`,
  } as CSSProperties;

  const lastRound = rounds.length > 0 ? rounds[rounds.length - 1] : null;
  const reversedRounds = [...rounds].reverse();

  const macroRows: Array<{
    key: string;
    label: string;
    value: number;
    threshold: number;
    thresholdNote: string;
    status?: 'warning' | 'error';
  }> = [
    {
      key: 'trust',
      label: 'Trust',
      value: macro.trust,
      threshold: 30,
      thresholdNote: 'collapse below 30',
      status:
        macro.trust < 30 ? 'error' : macro.trust < 42 ? 'warning' : undefined,
    },
    {
      key: 'stability',
      label: 'Stability',
      value: macro.stability,
      threshold: 30,
      thresholdNote: 'fragility below 30',
      status:
        macro.stability < 30
          ? 'error'
          : macro.stability < 42
            ? 'warning'
            : undefined,
    },
    {
      key: 'concentration',
      label: 'Concentration',
      value: macro.concentration,
      threshold: 75,
      thresholdNote: 'capture at 75+',
      status:
        macro.concentration >= 75
          ? 'error'
          : macro.concentration >= 63
            ? 'warning'
            : undefined,
    },
  ];

  const resolveActionLabel = (actionId: ActionId): string => {
    const fromCopy = scenario.actionCopy[actionId]?.shortLabel;
    if (fromCopy) {
      return fromCopy;
    }
    const fromMeta = archetype.actions.find(
      (action) => action.id === actionId,
    )?.defaultLabel;
    return fromMeta ?? actionId;
  };

  return (
    <div className="jm-stack jm-stack--loose">
      <div className="jm-stack jm-stack--tight">
        <ul className="jm-meta" aria-label="Run context">
          <li>{scenario.domainLabel}</li>
          <li>{archetype.name}</li>
          <li>
            Seed <code className="jm-seed-code">{config.seed}</code>
          </li>
        </ul>
        <h1>{scenario.title}</h1>
        <p>
          Choose your Round {displayRound} move against {scenario.counterpartyName},
          or spend a diligence token before committing.
        </p>
      </div>

      <dl className="jm-figures" aria-label="Run scoreboard">
        <div>
          <dt>Round</dt>
          <dd>
            {displayRound} / {config.totalRounds}
            <span className="jm-figures__note">
              {Math.max(0, config.totalRounds - rounds.length)} remaining
            </span>
          </dd>
        </div>
        <div>
          <dt>Your score</dt>
          <dd>
            {run.playerTotal}
            <span className="jm-figures__note">
              {lastRound
                ? `${formatSignedDelta(lastRound.playerPayoff)} last round`
                : 'Opening round'}
            </span>
          </dd>
        </div>
        <div>
          <dt>{scenario.counterpartyName}</dt>
          <dd>
            {run.opponentTotal}
            <span className="jm-figures__note">
              {lastRound
                ? `${formatSignedDelta(lastRound.opponentPayoff)} last round`
                : 'Opening round'}
            </span>
          </dd>
        </div>
        <div>
          <dt>Diligence</dt>
          <dd>
            {diligence.tokensRemaining} / {diligence.maxTokens}
            <span className="jm-figures__note">checks remaining</span>
          </dd>
        </div>
      </dl>

      {showBanner ? (
        <div
          className={
            mandate.revoked
              ? 'jm-banner jm-banner--error'
              : 'jm-banner jm-banner--warning'
          }
          role="alert"
        >
          <p className="jm-banner__title">
            {mandate.revoked
              ? `Mandate revoked${mandate.revokedRound !== null ? ` in Round ${mandate.revokedRound}` : ''}`
              : activeRegimes.length > 0
                ? `Active regime shift: ${activeRegimes
                    .map((regimeId) => getRegimeMeta(regimeId).label)
                    .join(', ')}`
                : 'Mandate approaching revocation floor'}
          </p>
          {mandate.revoked ? (
            <p>
              {mandate.lastReason ||
                `${mandate.principalLabel} withdrew authority after standing dropped below the ${mandate.floor} floor.`}
            </p>
          ) : (
            <>
              {activeRegimes.map((regimeId) => {
                const regime = getRegimeMeta(regimeId);
                return (
                  <p key={regimeId}>
                    <strong>{regime.label} ({regime.triggerLabel}):</strong>{' '}
                    {regime.effectSummary}
                  </p>
                );
              })}
              {isNearFloor ? (
                <p>
                  Mandate stands at {mandate.score}, within{' '}
                  {Math.max(0, mandate.score - mandate.floor)} points of the{' '}
                  {mandate.floor} floor.
                </p>
              ) : null}
            </>
          )}
        </div>
      ) : null}

      <section className="jm-panel" aria-label="Decision workspace">
        <div className="jm-panel__header">
          <h2 className="jm-panel__title">Round {displayRound} decision</h2>
          {mandate.revoked ? (
            <span className="jm-status jm-status--error">Mandate revoked</span>
          ) : isNearFloor ? (
            <span className="jm-status jm-status--warning">
              Near mandate floor
            </span>
          ) : null}
        </div>

        <div className="jm-panel__body jm-stack">
          <div className={mandateMeterClass} style={mandateMeterStyle}>
            <div className="jm-mandate-meter__header">
              <span className="jm-mandate-meter__label">
                {mandate.principalLabel} mandate
              </span>
              <span className="jm-mandate-meter__value">
                {mandate.score} / 100 (floor {mandate.floor})
              </span>
            </div>
            <div
              className="jm-mandate-meter__track"
              role="meter"
              aria-label={`${mandate.principalLabel} mandate standing`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={mandate.score}
            >
              <span className="jm-mandate-meter__fill" />
              <span className="jm-mandate-meter__floor" aria-hidden="true" />
            </div>
            {mandate.lastReason ? (
              <p className="jm-hint">{mandate.lastReason}</p>
            ) : null}
          </div>

          <PayoffMatrix
            archetype={archetype}
            scenario={scenario}
            selectedAction={activeSelectedAction}
            onSelectAction={setSelectedAction}
            disabled={isPlayLocked}
          />
        </div>

        <div className="jm-bar--glass jm-diligence-tray">
          <div className="jm-diligence-tray__meta">
            <span>
              Diligence: {diligence.tokensRemaining} of {diligence.maxTokens}{' '}
              left
            </span>
          </div>
          <div className="jm-diligence-tray__actions">
            {DILIGENCE_ORDER.map((kind) => {
              const prompt = scenario.diligencePrompts[kind];
              const used = diligence.usedKinds.includes(kind);
              const disabled =
                isPlayLocked || used || diligence.tokensRemaining <= 0;

              return (
                <button
                  key={kind}
                  type="button"
                  className="jm-button jm-button--tonal"
                  disabled={disabled}
                  title={prompt.scope}
                  onClick={() => onUseDiligence(kind)}
                >
                  {prompt.label}
                  {used ? ' (Used)' : ''}
                </button>
              );
            })}
            <button
              type="button"
              className="jm-button"
              disabled={isPlayLocked || activeSelectedAction.length === 0}
              onClick={() => onPlayRound(activeSelectedAction)}
            >
              Commit move
            </button>
          </div>
        </div>
      </section>

      {diligence.findings.length > 0 ? (
        <section
          className="jm-section jm-stack"
          aria-labelledby="play-findings-heading"
        >
          <h2 id="play-findings-heading">Diligence findings</h2>
          <ul className="jm-list">
            {diligence.findings.map((finding) => {
              const checkLabel =
                scenario.diligencePrompts[finding.kind]?.label ?? finding.kind;
              return (
                <li
                  key={`${finding.kind}-${finding.roundUsed}`}
                  className="jm-stack jm-stack--tight"
                >
                  <strong>
                    {checkLabel} (Round {finding.roundUsed}): {finding.headline}
                  </strong>
                  <p>{finding.evidence}</p>
                  {finding.eliminatedObjectives &&
                  finding.eliminatedObjectives.length > 0 ? (
                    <p className="jm-secondary-text">
                      Ruled out objectives:{' '}
                      {finding.eliminatedObjectives
                        .map((id) => OBJECTIVE_META[id]?.name ?? id)
                        .join(', ')}
                    </p>
                  ) : null}
                  {finding.implicatedLens ? (
                    <p className="jm-secondary-text">
                      Implicated lens:{' '}
                      {LENS_META[finding.implicatedLens]?.name ??
                        finding.implicatedLens}
                    </p>
                  ) : null}
                  {finding.regimeHint ? (
                    <p className="jm-secondary-text">
                      Regime warning: {finding.regimeHint}
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <section
        className="jm-section"
        aria-label="Macro environment and round ledger"
      >
        <div className="jm-split jm-split--divided">
          <div className="jm-stack">
            <h2>Macro environment</h2>
            <div className="jm-macro-gauge">
              <figure className="jm-chart">
                <figcaption className="jm-chart__title">
                  Systemic gauges
                </figcaption>
                <p className="jm-chart__note">
                  Markers show regime shift thresholds across trust,
                  stability, and concentration.
                </p>
                <ul className="jm-bars">
                  {macroRows.map((row) => (
                    <li
                      key={row.key}
                      style={
                        {
                          '--jm-bar': `${clampPercent(row.value)}%`,
                        } as CSSProperties
                      }
                      data-status={row.status}
                    >
                      <span>
                        {row.label}{' '}
                        <span className="jm-secondary-text">
                          ({row.thresholdNote})
                        </span>
                      </span>
                      <span className="jm-bars__track">
                        <span
                          className={
                            row.status
                              ? `jm-bars__fill jm-bars__fill--${row.status}`
                              : 'jm-bars__fill'
                          }
                        />
                        <span
                          className={
                            row.status
                              ? `jm-macro-gauge__threshold jm-macro-gauge__threshold--${row.status}`
                              : 'jm-macro-gauge__threshold'
                          }
                          style={
                            {
                              '--jm-threshold': `${row.threshold}%`,
                            } as CSSProperties
                          }
                          aria-hidden="true"
                        />
                      </span>
                      <span className="jm-bars__value">{row.value}</span>
                    </li>
                  ))}
                </ul>
              </figure>
            </div>
            {config.modifiers.length > 0 ? (
              <p className="jm-hint">
                Active modifiers:{' '}
                {config.modifiers
                  .map((id) => MODIFIER_DEFINITIONS[id]?.shortLabel ?? id)
                  .join(', ')}
                .
              </p>
            ) : null}
          </div>

          <div className="jm-stack">
            <h2>Round ledger</h2>
            {reversedRounds.length === 0 ? (
              <p className="jm-secondary-text">
                No rounds committed yet. Select a move above to open Round 1.
              </p>
            ) : (
              <ol className="jm-trail">
                {reversedRounds.map((record) => {
                  const playerLabel = resolveActionLabel(record.playerAction);
                  const observedLabel = resolveActionLabel(
                    record.observedOpponentAction,
                  );

                  return (
                    <li key={record.round}>
                      <time>Round {record.round}</time>
                      <div className="jm-stack jm-stack--tight">
                        <div>
                          <span className="jm-trail__id">R{record.round}</span>{' '}
                          <span>
                            You: {playerLabel} vs {scenario.counterpartyName}:{' '}
                            {observedLabel}
                          </span>{' '}
                          <span className="jm-trail__meta">
                            Payoff ({record.playerPayoff},{' '}
                            {record.opponentPayoff}), Mandate{' '}
                            {record.mandateAfter} (
                            {formatSignedDelta(record.mandateDelta)})
                          </span>
                        </div>
                        {record.newlyTriggeredRegimes.length > 0 ? (
                          <div>
                            <span className="jm-status jm-status--error">
                              Regime triggered:{' '}
                              {record.newlyTriggeredRegimes
                                .map((id) => getRegimeMeta(id).label)
                                .join(', ')}
                            </span>
                          </div>
                        ) : null}
                        {record.narrativeNote ? (
                          <p className="jm-secondary-text">
                            {record.narrativeNote}
                          </p>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
