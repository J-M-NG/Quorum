import { useEffect, useState, type CSSProperties, type FormEvent } from 'react';
import { getEditorialDispatch } from '../content/editorialDispatches';
import { getPhilosopher } from '../content/philosophers';
import { SCENARIOS } from '../content/scenarios';
import { LENS_META, OBJECTIVE_META } from '../engine/agents';
import { getArchetype } from '../engine/archetypes';
import { PRINCIPLE_LIST } from '../engine/editorial';
import { getRegimeMeta } from '../engine/macroState';
import { MODIFIER_DEFINITIONS } from '../engine/modifiers';
import type {
  ActionId,
  DiligenceKind,
  DomainId,
  PrincipalBias,
  PrincipleCommitment,
  PrincipleId,
  RunState,
} from '../engine/types';
import { EditorialHeroSvg } from './illustrations/EditorialHeroSvg';
import { PayoffMatrix } from './PayoffMatrix';

export interface EditorialChapterViewProps {
  run: RunState;
  commitment: PrincipleCommitment | null;
  onCommitChapter1: (payload: {
    action: ActionId;
    principleId: PrincipleId;
    marginNote: string;
  }) => void;
  onCommitChapter2: (payload: {
    action: ActionId;
    socraticStance: 'held' | 'revised';
    marginNote?: string;
  }) => void;
  onUseDiligence: (kind: DiligenceKind) => void;
  onLoadDaily: () => void;
  onRandomSeed: () => void;
  onLoadCustomSeed: (seed: string) => void;
  onSelectScenario: (scenarioId: string) => void;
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

const DILIGENCE_ORDER: readonly DiligenceKind[] = [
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

export function EditorialChapterView({
  run,
  commitment,
  onCommitChapter1,
  onCommitChapter2,
  onUseDiligence,
  onLoadDaily,
  onRandomSeed,
  onLoadCustomSeed,
  onSelectScenario,
}: EditorialChapterViewProps) {
  const { config, mandate, diligence, macro, activeRegimes, rounds, phase } = run;
  const { scenario } = config;
  const archetype = getArchetype(scenario.archetype);
  const dispatch = getEditorialDispatch(scenario);

  const leadFirst = getPhilosopher(dispatch.leadPhilosophers[0]);
  const leadSecond = getPhilosopher(dispatch.leadPhilosophers[1]);

  const defaultActionId = archetype.actions[0]?.id ?? '';

  const [selectedAction, setSelectedAction] = useState<ActionId>(defaultActionId);
  const [selectedPrinciple, setSelectedPrinciple] = useState<PrincipleId>(
    PRINCIPLE_LIST[0]?.id ?? 'duty-before-outcome',
  );
  const [marginNote, setMarginNote] = useState('');
  const [socraticStance, setSocraticStance] = useState<'held' | 'revised'>('held');
  const [seedInput, setSeedInput] = useState('');
  const [seedError, setSeedError] = useState<string | null>(null);
  const [selectedScenarioId, setSelectedScenarioId] = useState(scenario.id);

  useEffect(() => {
    setSelectedScenarioId(scenario.id);
    setSelectedAction(archetype.actions[0]?.id ?? '');
    setSelectedPrinciple(PRINCIPLE_LIST[0]?.id ?? 'duty-before-outcome');
    setMarginNote('');
    setSocraticStance('held');
  }, [config.seed, scenario.id, archetype.id]);

  useEffect(() => {
    if (phase === 'playing' && commitment?.openingAction) {
      const valid = archetype.actions.some(
        (item) => item.id === commitment.openingAction,
      );
      if (valid) {
        setSelectedAction(commitment.openingAction);
      }
    }
  }, [phase, commitment?.openingAction, archetype.actions]);

  const activeSelectedAction = archetype.actions.some(
    (action) => action.id === selectedAction,
  )
    ? selectedAction
    : defaultActionId;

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

  const isChapter1 = phase === 'briefing';
  const isChapter2 = phase === 'playing';
  const isChapter3 = phase === 'debrief' || phase === 'encore';

  const lastRound = rounds.length > 0 ? rounds[rounds.length - 1] : null;
  const counterpartyPosture: 'cooperative' | 'mixed' | 'defective' = (() => {
    if (!lastRound) {
      return 'mixed';
    }
    const actionMeta = archetype.actions.find(
      (item) => item.id === lastRound.observedOpponentAction,
    );
    return actionMeta?.category ?? 'mixed';
  })();

  const escalationText =
    counterpartyPosture === 'cooperative'
      ? dispatch.escalationProse.cooperativeResponse
      : counterpartyPosture === 'defective'
        ? dispatch.escalationProse.defectiveResponse
        : dispatch.escalationProse.mixedResponse;

  const escalationParagraphs = escalationText
    .split(/\n\n+/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph.length > 0);

  const activePrincipleId: PrincipleId =
    commitment?.principleId ?? 'duty-before-outcome';
  const activePrinciple =
    PRINCIPLE_LIST.find((item) => item.id === activePrincipleId) ??
    PRINCIPLE_LIST[0];
  const socraticObjection = dispatch.socraticObjections[activePrincipleId];
  const challenger = getPhilosopher(socraticObjection.challenger);

  const isNearFloor = !mandate.revoked && mandate.score <= mandate.floor + 12;
  const showEventBanner =
    isChapter2 && (mandate.revoked || activeRegimes.length > 0 || isNearFloor);

  const mandateMeterClass = mandate.revoked
    ? 'jm-mandate-meter jm-mandate-meter--error'
    : isNearFloor
      ? 'jm-mandate-meter jm-mandate-meter--warning'
      : 'jm-mandate-meter';

  const mandateMeterStyle = {
    '--jm-mandate-floor': `${clampPercent(mandate.floor)}%`,
    '--jm-bar': `${clampPercent(mandate.score)}%`,
  } as CSSProperties;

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

  const renderPositionList = (ariaLabel: string) => (
    <div className="jm-position-list" role="group" aria-label={ariaLabel}>
      {archetype.actions.map((actionMeta) => {
        const position = dispatch.positionEssays[actionMeta.id];
        const fallbackCopy = scenario.actionCopy[actionMeta.id];
        const heading =
          position?.heading ?? fallbackCopy?.label ?? actionMeta.defaultLabel;
        const argument = position?.argument ?? fallbackCopy?.description ?? '';
        const moralCost = position?.moralCost ?? '';
        const voicePhilosopher = position
          ? getPhilosopher(position.philosopherVoice)
          : leadFirst;
        const isSelected = activeSelectedAction === actionMeta.id;

        return (
          <button
            key={actionMeta.id}
            type="button"
            className="jm-position-option"
            data-selected={isSelected ? 'true' : 'false'}
            aria-pressed={isSelected}
            onClick={() => setSelectedAction(actionMeta.id)}
          >
            <strong>{heading}</strong>
            <span>{argument}</span>
            {moralCost ? (
              <span className="jm-secondary-text">Moral cost: {moralCost}</span>
            ) : null}
            <span className="jm-secondary-text">
              Philosophical voice: {voicePhilosopher.name}
            </span>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="jm-stack jm-stack--loose">
      <ol className="jm-chapter-strip" aria-label="Editorial chapters">
        <li
          className="jm-chapter-strip__item"
          aria-current={isChapter1 ? 'step' : undefined}
        >
          Chapter I: Opening case
        </li>
        <li
          className="jm-chapter-strip__item"
          aria-current={isChapter2 ? 'step' : undefined}
        >
          Chapter II: Socratic test
        </li>
        <li
          className="jm-chapter-strip__item"
          aria-current={isChapter3 ? 'step' : undefined}
        >
          Chapter III: Closing essay
        </li>
      </ol>

      <header className="jm-editorial-header">
        <div className="jm-stack jm-stack--tight">
          <ul className="jm-meta" aria-label="Dispatch metadata">
            <li>{dispatch.kicker}</li>
            <li>
              {leadFirst.name} and {leadSecond.name}
            </li>
            <li>
              Seed <code className="jm-seed-code">{config.seed}</code>
              {config.isDailySeed ? ' (Daily)' : ''}
            </li>
          </ul>
          <h1>{scenario.title}</h1>
          <p className="jm-editorial-deck">{dispatch.subtitle}</p>
        </div>

        <EditorialHeroSvg
          motif={dispatch.motif}
          caption={`${scenario.title}: ${leadFirst.name} and ${leadSecond.name}`}
        />
      </header>

      {isChapter1 ? (
        <>
          <section className="jm-editorial-prose" aria-label="Opening case essay">
            {dispatch.openingEssay.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            <blockquote className="jm-editorial-quote">
              <p>"{leadFirst.signatureQuote}"</p>
              <cite className="jm-editorial-quote__cite">
                {leadFirst.name}, {leadFirst.citation}
              </cite>
            </blockquote>
          </section>

          <section
            className="jm-section jm-stack"
            aria-labelledby="chapter1-positions-heading"
          >
            <h2 id="chapter1-positions-heading">1. Weigh the positions</h2>
            {renderPositionList('Opening positions')}
          </section>

          <section
            className="jm-section jm-stack"
            aria-labelledby="chapter1-principles-heading"
          >
            <h2 id="chapter1-principles-heading">
              2. Commit to a guiding principle
            </h2>
            <div
              className="jm-principle-grid"
              role="group"
              aria-label="Guiding principles"
            >
              {PRINCIPLE_LIST.map((principle) => {
                const philosopher = getPhilosopher(principle.philosopherId);
                const isSelected = selectedPrinciple === principle.id;

                return (
                  <button
                    key={principle.id}
                    type="button"
                    className="jm-position-option"
                    data-selected={isSelected ? 'true' : 'false'}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedPrinciple(principle.id)}
                  >
                    <strong>{principle.label}</strong>
                    <span className="jm-secondary-text">
                      {philosopher.name}
                    </span>
                    <span>{principle.maxim}</span>
                  </button>
                );
              })}
            </div>

            <div className="jm-field">
              <label className="jm-label" htmlFor="chapter1-margin-note">
                Optional margin note for your Commonplace Book
              </label>
              <div className="jm-hint" id="chapter1-margin-note-hint">
                Add one sentence on the boundary you intend to hold in this case.
              </div>
              <input
                id="chapter1-margin-note"
                type="text"
                className="jm-input"
                value={marginNote}
                onChange={(event) => setMarginNote(event.target.value)}
                aria-describedby="chapter1-margin-note-hint"
                maxLength={180}
                placeholder="For example: Shared rules survive only if someone pays the first cost."
              />
            </div>

            <div className="jm-cluster">
              <button
                type="button"
                className="jm-button"
                disabled={activeSelectedAction.length === 0}
                onClick={() =>
                  onCommitChapter1({
                    action: activeSelectedAction,
                    principleId: selectedPrinciple,
                    marginNote: marginNote.trim(),
                  })
                }
              >
                Commit position and continue to Chapter II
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
                onClick={onRandomSeed}
              >
                Another dispatch
              </button>
            </div>

            <details className="jm-details">
              <summary>Browse all 21 dispatches or enter a seed</summary>
              <div className="jm-details__text jm-stack">
                <div className="jm-scenario-picker">
                  <div className="jm-field">
                    <label
                      className="jm-label"
                      htmlFor="editorial-scenario-select"
                    >
                      Select a dispatch from the 21-scenario canon
                    </label>
                    <select
                      id="editorial-scenario-select"
                      className="jm-select"
                      value={selectedScenarioId}
                      onChange={(event) =>
                        setSelectedScenarioId(event.target.value)
                      }
                    >
                      {SCENARIO_DOMAIN_GROUPS.map((group) => (
                        <optgroup key={group.domain} label={group.label}>
                          {SCENARIOS.filter(
                            (item) => item.domain === group.domain,
                          ).map((item) => {
                            const itemArchetype = getArchetype(item.archetype);
                            return (
                              <option key={item.id} value={item.id}>
                                {item.title} ({itemArchetype.name})
                              </option>
                            );
                          })}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                  <div className="jm-cluster">
                    <button
                      type="button"
                      className="jm-button jm-button--secondary"
                      onClick={() => onSelectScenario(selectedScenarioId)}
                    >
                      Load dispatch
                    </button>
                  </div>
                </div>

                <form onSubmit={handleCustomSeedSubmit} noValidate>
                  <div
                    className={
                      seedError ? 'jm-field jm-field--error' : 'jm-field'
                    }
                  >
                    <label
                      className="jm-label"
                      htmlFor="editorial-custom-seed"
                    >
                      Seed code
                    </label>
                    <div className="jm-hint" id="editorial-custom-seed-hint">
                      Enter a daily or shared seed code such as QRM-20261209.
                    </div>
                    {seedError ? (
                      <p
                        className="jm-error-message"
                        id="editorial-custom-seed-error"
                      >
                        {seedError}
                      </p>
                    ) : null}
                    <div className="jm-cluster">
                      <input
                        id="editorial-custom-seed"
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
                            ? 'editorial-custom-seed-hint editorial-custom-seed-error'
                            : 'editorial-custom-seed-hint'
                        }
                        aria-invalid={seedError ? true : undefined}
                        placeholder="QRM-20261209"
                      />
                      <button
                        type="submit"
                        className="jm-button jm-button--tonal"
                      >
                        Load seed
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </details>

            <details className="jm-details jm-lens-drawer">
              <summary>
                Open strategic lens (payoff matrix and institutional mandate)
              </summary>
              <div className="jm-details__text">
                <div className="jm-split jm-split--divided">
                  <div className="jm-stack">
                    <h3>Principal mandate</h3>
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
                          <span className="jm-num">{mandate.score}</span> / 100
                          (revocation floor{' '}
                          <span className="jm-num">{mandate.floor}</span>)
                        </dd>
                      </div>
                      <div className="jm-summary-list__row">
                        <dt>Counterparty</dt>
                        <dd>
                          {scenario.counterpartyName} (reports to{' '}
                          {scenario.opponentPrincipalLabel})
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="jm-stack">
                    <h3>Active structural modifiers</h3>
                    <ul className="jm-list">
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
                              <p className="jm-secondary-text">
                                {modifier.mechanicalNote}
                              </p>
                            </li>
                          );
                        })
                      )}
                    </ul>
                  </div>
                </div>

                <div className="jm-stack jm-stack--tight">
                  <h3>Base payoff matrix ({archetype.name})</h3>
                  <PayoffMatrix
                    archetype={archetype}
                    scenario={scenario}
                    selectedAction={activeSelectedAction}
                    onSelectAction={setSelectedAction}
                  />
                </div>
              </div>
            </details>
          </section>
        </>
      ) : null}

      {isChapter2 ? (
        <>
          {showEventBanner ? (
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
                        <strong>
                          {regime.label} ({regime.triggerLabel}):
                        </strong>{' '}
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

          <section
            className="jm-editorial-prose"
            aria-label="Counterparty escalation"
          >
            {escalationParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            {lastRound?.opponentPrincipalOverride ? (
              <p>
                <strong>Principal intervention:</strong>{' '}
                {scenario.opponentPrincipalLabel} stepped in directly to override{' '}
                {scenario.counterpartyName}&apos;s negotiating desk during the
                opening exchange, forcing a harder line from above.
              </p>
            ) : null}
          </section>

          <section
            className="jm-socratic-challenge"
            aria-labelledby="socratic-challenge-heading"
          >
            <ul className="jm-meta" aria-label="Socratic challenger">
              <li>Socratic challenge</li>
              <li>{challenger.name}</li>
              <li>{challenger.tradition}</li>
            </ul>
            <h2 id="socratic-challenge-heading">
              {socraticObjection.objectionHeading}
            </h2>
            <p>{socraticObjection.objectionBody}</p>
            <blockquote className="jm-editorial-quote">
              <p>{socraticObjection.sharpQuestion}</p>
              <cite className="jm-editorial-quote__cite">
                Testing your commitment: {activePrinciple.label}
              </cite>
            </blockquote>
          </section>

          <section
            className="jm-section jm-stack"
            aria-labelledby="chapter2-stance-heading"
          >
            <h2 id="chapter2-stance-heading">1. Answer the Socratic test</h2>
            <div
              className="jm-position-list"
              role="group"
              aria-label="Socratic stance"
            >
              <button
                type="button"
                className="jm-position-option"
                data-selected={socraticStance === 'held' ? 'true' : 'false'}
                aria-pressed={socraticStance === 'held'}
                onClick={() => setSocraticStance('held')}
              >
                <strong>Hold your principle</strong>
                <span>
                  Stand by {activePrinciple.label} and accept the institutional
                  cost of keeping your opening standard intact.
                </span>
              </button>
              <button
                type="button"
                className="jm-position-option"
                data-selected={socraticStance === 'revised' ? 'true' : 'false'}
                aria-pressed={socraticStance === 'revised'}
                onClick={() => setSocraticStance('revised')}
              >
                <strong>Revise your stance</strong>
                <span>
                  Acknowledge {challenger.name}&apos;s objection and recalibrate
                  your judgement in light of {scenario.counterpartyName}&apos;s
                  opening conduct.
                </span>
              </button>
            </div>
          </section>

          <section
            className="jm-section jm-stack"
            aria-labelledby="chapter2-positions-heading"
          >
            <h2 id="chapter2-positions-heading">
              2. Deliver your decisive position
            </h2>
            {renderPositionList('Decisive Chapter II positions')}

            <div className="jm-cluster">
              <button
                type="button"
                className="jm-button"
                disabled={activeSelectedAction.length === 0}
                onClick={() =>
                  onCommitChapter2({
                    action: activeSelectedAction,
                    socraticStance,
                  })
                }
              >
                Deliver final decision and read Closing Essay
              </button>
            </div>

            <details className="jm-details jm-lens-drawer">
              <summary>
                Open strategic lens (live mandate, diligence checks, and macro
                gauges)
              </summary>
              <div className="jm-details__text">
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
                    <span
                      className="jm-mandate-meter__floor"
                      aria-hidden="true"
                    />
                  </div>
                  {mandate.lastReason ? (
                    <p className="jm-hint">{mandate.lastReason}</p>
                  ) : null}
                </div>

                <div className="jm-stack">
                  <h3>
                    Diligence checks ({diligence.tokensRemaining} of{' '}
                    {diligence.maxTokens} remaining)
                  </h3>
                  <div className="jm-cluster">
                    {DILIGENCE_ORDER.map((kind) => {
                      const prompt = scenario.diligencePrompts[kind];
                      const used = diligence.usedKinds.includes(kind);
                      const disabled =
                        mandate.revoked ||
                        used ||
                        diligence.tokensRemaining <= 0;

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
                  </div>

                  {diligence.findings.length > 0 ? (
                    <ul className="jm-list">
                      {diligence.findings.map((finding) => {
                        const checkLabel =
                          scenario.diligencePrompts[finding.kind]?.label ??
                          finding.kind;
                        return (
                          <li
                            key={`${finding.kind}-${finding.roundUsed}`}
                            className="jm-stack jm-stack--tight"
                          >
                            <strong>
                              {checkLabel} (Round {finding.roundUsed}):{' '}
                              {finding.headline}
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
                  ) : (
                    <p className="jm-secondary-text">
                      No diligence checks spent yet. Use a check above to probe{' '}
                      {scenario.counterpartyName}&apos;s hidden incentives.
                    </p>
                  )}
                </div>

                <div className="jm-macro-gauge">
                  <figure className="jm-chart">
                    <figcaption className="jm-chart__title">
                      Systemic macro gauges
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
              </div>
            </details>
          </section>
        </>
      ) : null}
    </div>
  );
}
