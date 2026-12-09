import { useState, type FormEvent } from 'react';
import { LENS_META, OBJECTIVE_META } from '../engine/agents';
import { getArchetype } from '../engine/archetypes';
import type {
  ActionId,
  ConfidenceLevel,
  LensId,
  MidRunHypothesis,
  ObjectiveId,
  RunState,
} from '../engine/types';

export interface CheckpointViewProps {
  run: RunState;
  onSubmit: (hypothesis: Omit<MidRunHypothesis, 'submittedAfterRound'>) => void;
}

const OBJECTIVE_LIST = Object.values(OBJECTIVE_META);
const LENS_LIST = Object.values(LENS_META);
const CONFIDENCE_OPTIONS: ConfidenceLevel[] = [50, 75, 90];

export function CheckpointView({ run, onSubmit }: CheckpointViewProps) {
  const { config, diligence, rounds } = run;
  const { scenario } = config;
  const archetype = getArchetype(scenario.archetype);
  const nextRound = config.checkpointAfterRound + 1;

  const eliminatedObjectives = new Set<ObjectiveId>();
  const implicatedLenses = new Set<LensId>();

  for (const finding of diligence.findings) {
    for (const objId of finding.eliminatedObjectives ?? []) {
      eliminatedObjectives.add(objId);
    }
    if (finding.implicatedLens) {
      implicatedLenses.add(finding.implicatedLens);
    }
  }

  const defaultObjective =
    OBJECTIVE_LIST.find((obj) => !eliminatedObjectives.has(obj.id))?.id ??
    OBJECTIVE_LIST[0].id;
  const defaultLens =
    LENS_LIST.find((lens) => implicatedLenses.has(lens.id))?.id ??
    LENS_LIST[0].id;

  const [suspectedObjective, setSuspectedObjective] =
    useState<ObjectiveId>(defaultObjective);
  const [suspectedLens, setSuspectedLens] = useState<LensId>(defaultLens);
  const [predictedNextMove, setPredictedNextMove] = useState<ActionId>(
    () => archetype.actions[0]?.id ?? '',
  );
  const [confidence, setConfidence] = useState<ConfidenceLevel>(75);

  const activePredictedMove = archetype.actions.some(
    (action) => action.id === predictedNextMove,
  )
    ? predictedNextMove
    : (archetype.actions[0]?.id ?? '');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit({
      suspectedObjective,
      suspectedLens,
      predictedNextMove: activePredictedMove,
      confidence,
    });
  };

  return (
    <div className="jm-stack jm-stack--loose">
      <div className="jm-stack jm-stack--tight">
        <ul className="jm-meta" aria-label="Checkpoint metadata">
          <li>{scenario.domainLabel}</li>
          <li>{archetype.name}</li>
          <li>After Round {config.checkpointAfterRound}</li>
        </ul>
        <h1>Mid-run inference checkpoint</h1>
        <p>
          Record your working model of {scenario.counterpartyName}'s strategic
          objective, institutional lens, and Round {nextRound} move before play
          resumes.
        </p>
      </div>

      <form className="jm-checkpoint" onSubmit={handleSubmit}>
        <fieldset
          className="jm-fieldset"
          aria-describedby="checkpoint-objective-hint"
        >
          <legend className="jm-label jm-label--large">
            Suspected objective
          </legend>
          <div className="jm-hint" id="checkpoint-objective-hint">
            {eliminatedObjectives.size > 0
              ? `Channel check eliminated: ${Array.from(eliminatedObjectives)
                  .map((id) => OBJECTIVE_META[id]?.name ?? id)
                  .join(', ')}.`
              : `No objectives ruled out by channel check yet.`}
          </div>
          <div className="jm-choices">
            {OBJECTIVE_LIST.map((obj) => {
              const isEliminated = eliminatedObjectives.has(obj.id);
              const inputId = `cp-objective-${obj.id}`;
              return (
                <div className="jm-choice" key={obj.id}>
                  <input
                    className="jm-choice__input"
                    type="radio"
                    name="suspectedObjective"
                    id={inputId}
                    value={obj.id}
                    checked={suspectedObjective === obj.id}
                    onChange={() => setSuspectedObjective(obj.id)}
                  />
                  <label className="jm-choice__label" htmlFor={inputId}>
                    {obj.name}{' '}
                    {isEliminated ? (
                      <span className="jm-status jm-status--error">
                        Eliminated by channel check
                      </span>
                    ) : null}
                  </label>
                  <div className="jm-choice__hint">{obj.shortDesc}</div>
                </div>
              );
            })}
          </div>
        </fieldset>

        <fieldset
          className="jm-fieldset"
          aria-describedby="checkpoint-lens-hint"
        >
          <legend className="jm-label jm-label--large">Suspected lens</legend>
          <div className="jm-hint" id="checkpoint-lens-hint">
            {implicatedLenses.size > 0
              ? `Filings check signal pointed to: ${Array.from(implicatedLenses)
                  .map((id) => LENS_META[id]?.name ?? id)
                  .join(', ')}.`
              : `No filings check signal recorded yet.`}
          </div>
          <div className="jm-choices">
            {LENS_LIST.map((lens) => {
              const isImplicated = implicatedLenses.has(lens.id);
              const inputId = `cp-lens-${lens.id}`;
              return (
                <div className="jm-choice" key={lens.id}>
                  <input
                    className="jm-choice__input"
                    type="radio"
                    name="suspectedLens"
                    id={inputId}
                    value={lens.id}
                    checked={suspectedLens === lens.id}
                    onChange={() => setSuspectedLens(lens.id)}
                  />
                  <label className="jm-choice__label" htmlFor={inputId}>
                    {lens.name}{' '}
                    {isImplicated ? (
                      <span className="jm-status jm-status--info">
                        Filings check signal
                      </span>
                    ) : null}
                  </label>
                  <div className="jm-choice__hint">{lens.shortDesc}</div>
                </div>
              );
            })}
          </div>
        </fieldset>

        <fieldset
          className="jm-fieldset"
          aria-describedby="checkpoint-move-hint"
        >
          <legend className="jm-label jm-label--large">
            Predicted Round {nextRound} move
          </legend>
          <div className="jm-hint" id="checkpoint-move-hint">
            Forecast the action {scenario.counterpartyName} will play in Round{' '}
            {nextRound}.
          </div>
          <div className="jm-choices">
            {archetype.actions.map((action) => {
              const copy = scenario.actionCopy[action.id];
              const inputId = `cp-move-${action.id}`;
              return (
                <div className="jm-choice" key={action.id}>
                  <input
                    className="jm-choice__input"
                    type="radio"
                    name="predictedNextMove"
                    id={inputId}
                    value={action.id}
                    checked={activePredictedMove === action.id}
                    onChange={() => setPredictedNextMove(action.id)}
                  />
                  <label className="jm-choice__label" htmlFor={inputId}>
                    {copy?.label ?? action.defaultLabel}
                  </label>
                  {copy?.description ? (
                    <div className="jm-choice__hint">{copy.description}</div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </fieldset>

        <fieldset
          className="jm-fieldset"
          aria-describedby="checkpoint-confidence-hint"
        >
          <legend className="jm-label jm-label--large">Confidence</legend>
          <div className="jm-hint" id="checkpoint-confidence-hint">
            Calibration scores weigh prediction accuracy against stated
            confidence.
          </div>
          <div className="jm-choices jm-choices--inline">
            {CONFIDENCE_OPTIONS.map((level) => {
              const inputId = `cp-confidence-${level}`;
              return (
                <div className="jm-choice" key={level}>
                  <input
                    className="jm-choice__input"
                    type="radio"
                    name="confidence"
                    id={inputId}
                    value={level}
                    checked={confidence === level}
                    onChange={() => setConfidence(level)}
                  />
                  <label className="jm-choice__label" htmlFor={inputId}>
                    {level}%
                  </label>
                </div>
              );
            })}
          </div>
        </fieldset>

        <div className="jm-checkpoint__actions">
          <button type="submit" className="jm-button">
            Commit hypothesis and continue
          </button>
        </div>
      </form>

      {rounds.length > 0 || diligence.findings.length > 0 ? (
        <section className="jm-section" aria-label="Evidence recap">
          <details className="jm-details">
            <summary>
              Review observed rounds ({rounds.length}) and diligence findings (
              {diligence.findings.length})
            </summary>
            <div className="jm-details__text jm-stack">
              {rounds.length > 0 ? (
                <ol className="jm-trail">
                  {rounds.map((record) => {
                    const playerLabel =
                      scenario.actionCopy[record.playerAction]?.shortLabel ??
                      record.playerAction;
                    const observedLabel =
                      scenario.actionCopy[record.observedOpponentAction]
                        ?.shortLabel ?? record.observedOpponentAction;

                    return (
                      <li key={record.round}>
                        <time>Round {record.round}</time>
                        <div>
                          <span className="jm-trail__id">R{record.round}</span>{' '}
                          You: {playerLabel} vs {scenario.counterpartyName}:{' '}
                          {observedLabel}{' '}
                          <span className="jm-trail__meta">
                            Payoff ({record.playerPayoff},{' '}
                            {record.opponentPayoff})
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              ) : null}
              {diligence.findings.length > 0 ? (
                <ul className="jm-list">
                  {diligence.findings.map((finding) => (
                    <li key={`${finding.kind}-${finding.roundUsed}`}>
                      <strong>{finding.headline}</strong>
                      <p>{finding.evidence}</p>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </details>
        </section>
      ) : null}
    </div>
  );
}
