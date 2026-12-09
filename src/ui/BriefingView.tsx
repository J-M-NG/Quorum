import { useEffect, useState, type FormEvent } from 'react';
import { SCENARIOS } from '../content/scenarios';
import { getArchetype } from '../engine/archetypes';
import { MODIFIER_DEFINITIONS } from '../engine/modifiers';
import type { DomainId, PrincipalBias, RunState } from '../engine/types';

export interface BriefingViewProps {
  run: RunState;
  onStart: () => void;
  onLoadDaily: () => void;
  onRandomSeed: () => void;
  onLoadCustomSeed: (seed: string) => void;
  onSelectScenario?: (scenarioId: string) => void;
}

const PRINCIPAL_BIAS_LABELS: Record<PrincipalBias, string> = {
  'short-term-returns': 'Short-term returns',
  'stability-first': 'Stability first',
  'market-share': 'Market share',
};

const SCENARIO_DOMAIN_GROUPS: ReadonlyArray<{
  domain: DomainId;
  label: string;
}> = [
  { domain: 'corporate', label: 'Corporate Strategy & Markets' },
  { domain: 'policy', label: 'Public Policy & Macro' },
  { domain: 'frontier', label: 'Frontier Tech & Capital Allocation' },
];

export function BriefingView({
  run,
  onStart,
  onLoadDaily,
  onRandomSeed,
  onLoadCustomSeed,
  onSelectScenario,
}: BriefingViewProps) {
  const { config, mandate, diligence } = run;
  const { scenario } = config;
  const archetype = getArchetype(scenario.archetype);

  const [seedInput, setSeedInput] = useState('');
  const [seedError, setSeedError] = useState<string | null>(null);
  const [selectedScenarioId, setSelectedScenarioId] = useState(scenario.id);

  useEffect(() => {
    setSelectedScenarioId(scenario.id);
  }, [scenario.id]);

  const handleCustomSeedSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = seedInput.trim();
    if (trimmed.length === 0) {
      setSeedError('Enter a seed code before loading.');
      return;
    }
    setSeedError(null);
    onLoadCustomSeed(trimmed);
    setSeedInput('');
  };

  return (
    <div className="jm-stack jm-stack--loose">
      <div className="jm-stack jm-stack--tight">
        <ul className="jm-meta" aria-label="Scenario metadata">
          <li>{scenario.domainLabel}</li>
          <li>{archetype.name}</li>
          <li>{config.totalRounds} rounds</li>
          <li>
            Seed <code className="jm-seed-code">{config.seed}</code>
            {config.isDailySeed ? ' (Daily)' : ''}
          </li>
        </ul>
        <h1>{scenario.title}</h1>
        <p>{scenario.framing}</p>
      </div>

      <section className="jm-section" aria-label="Mission briefing">
        <div className="jm-split jm-split--divided">
          <div className="jm-stack">
            <h2>Role and principal mandate</h2>
            <dl className="jm-summary-list jm-summary-list--no-actions">
              <div className="jm-summary-list__row">
                <dt>Your role</dt>
                <dd>{scenario.playerRole}</dd>
              </div>
              <div className="jm-summary-list__row">
                <dt>Principal</dt>
                <dd>{mandate.principalLabel}</dd>
              </div>
              <div className="jm-summary-list__row">
                <dt>Mandate priority</dt>
                <dd>{PRINCIPAL_BIAS_LABELS[mandate.principalBias]}</dd>
              </div>
              <div className="jm-summary-list__row">
                <dt>Starting standing</dt>
                <dd>
                  <span className="jm-num">{mandate.score}</span> / 100 (revocation
                  floor <span className="jm-num">{mandate.floor}</span>)
                </dd>
              </div>
              <div className="jm-summary-list__row">
                <dt>Run structure</dt>
                <dd>
                  <span className="jm-num">{config.totalRounds}</span> rounds,
                  inference checkpoint after Round{' '}
                  <span className="jm-num">{config.checkpointAfterRound}</span>,{' '}
                  <span className="jm-num">{diligence.maxTokens}</span> diligence
                  checks
                </dd>
              </div>
            </dl>
          </div>

          <div className="jm-stack">
            <h2>Counterparty dossier and active modifiers</h2>
            <ul className="jm-list">
              <li>
                <strong>{scenario.counterpartyName}</strong>
                <p>{scenario.counterpartyPublicBrief}</p>
                <p className="jm-secondary-text">
                  Accountable to {scenario.opponentPrincipalLabel}.
                </p>
              </li>
              {config.modifiers.length === 0 ? (
                <li>
                  <strong>Baseline structure</strong>
                  <p>No structural modifiers apply to this seed.</p>
                </li>
              ) : (
                config.modifiers.map((modifierId) => {
                  const modifier = MODIFIER_DEFINITIONS[modifierId];
                  return (
                    <li key={modifier.id}>
                      <strong>{modifier.name}</strong>
                      <p>{modifier.summary}</p>
                      <p className="jm-secondary-text">{modifier.mechanicalNote}</p>
                    </li>
                  );
                })
              )}
            </ul>
          </div>
        </div>
      </section>

      <section className="jm-section jm-stack" aria-label="Start or change seed">
        <div className="jm-cluster">
          <button type="button" className="jm-button" onClick={onStart}>
            Start run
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
            className="jm-button jm-button--secondary"
            onClick={onRandomSeed}
          >
            Random seed
          </button>
        </div>

        <details className="jm-details">
          <summary>Load custom seed or pick a scenario</summary>
          <div className="jm-details__text jm-stack">
            <form onSubmit={handleCustomSeedSubmit} noValidate>
              <div className={seedError ? 'jm-field jm-field--error' : 'jm-field'}>
                <label className="jm-label" htmlFor="briefing-custom-seed">
                  Seed code
                </label>
                <div className="jm-hint" id="briefing-custom-seed-hint">
                  Enter a daily or shared seed code such as QRM-20261209.
                </div>
                {seedError ? (
                  <p className="jm-error-message" id="briefing-custom-seed-error">
                    {seedError}
                  </p>
                ) : null}
                <div className="jm-cluster">
                  <input
                    id="briefing-custom-seed"
                    type="text"
                    className={
                      seedError
                        ? 'jm-input jm-input--width-20 jm-input--error'
                        : 'jm-input jm-input--width-20'
                    }
                    value={seedInput}
                    onChange={(event) => {
                      setSeedInput(event.target.value);
                      if (seedError) {
                        setSeedError(null);
                      }
                    }}
                    aria-describedby={
                      seedError
                        ? 'briefing-custom-seed-hint briefing-custom-seed-error'
                        : 'briefing-custom-seed-hint'
                    }
                    aria-invalid={seedError ? true : undefined}
                    placeholder="QRM-20261209"
                  />
                  <button type="submit" className="jm-button jm-button--tonal">
                    Load seed
                  </button>
                </div>
              </div>
            </form>

            <div className="jm-scenario-picker">
              <div className="jm-field">
                <label className="jm-label" htmlFor="scenario-picker-select">
                  Browse 21 Balanced Triad scenarios
                </label>
                <select
                  id="scenario-picker-select"
                  className="jm-select"
                  value={selectedScenarioId}
                  onChange={(event) => setSelectedScenarioId(event.target.value)}
                >
                  {SCENARIO_DOMAIN_GROUPS.map((group) => (
                    <optgroup key={group.domain} label={group.label}>
                      {SCENARIOS.filter((item) => item.domain === group.domain).map(
                        (item) => {
                          const itemArchetype = getArchetype(item.archetype);
                          return (
                            <option key={item.id} value={item.id}>
                              {item.title} ({itemArchetype.name})
                            </option>
                          );
                        },
                      )}
                    </optgroup>
                  ))}
                </select>
              </div>
              <div className="jm-cluster">
                <button
                  type="button"
                  className="jm-button jm-button--secondary"
                  onClick={() => onSelectScenario?.(selectedScenarioId)}
                >
                  Load scenario
                </button>
              </div>
            </div>
          </div>
        </details>
      </section>
    </div>
  );
}
