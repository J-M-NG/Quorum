import { useState, type ChangeEvent, type CSSProperties } from 'react';
import {
  computeNotebookSummary,
  exportNotebookJson,
  importNotebookJson,
  type FieldNotebookState,
} from '../state/fieldNotebook';

export interface FieldNotebookViewProps {
  notebook: FieldNotebookState;
  onReplaySeed: (seed: string) => void;
  onReplaceNotebook: (next: FieldNotebookState) => void;
  onClearNotebook: () => void;
  onBackToPlay: () => void;
}

const SPARK_WIDTH = 320;
const SPARK_HEIGHT = 90;
const SPARK_PAD_X = 12;
const SPARK_PAD_Y = 10;

function clampPercent(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.max(0, Math.min(100, value));
}

function buildSparklinePoints(scores: number[]): string {
  const plotWidth = SPARK_WIDTH - SPARK_PAD_X * 2;
  const plotHeight = SPARK_HEIGHT - SPARK_PAD_Y * 2;
  const lastIndex = Math.max(1, scores.length - 1);

  return scores
    .map((score, index) => {
      const x = SPARK_PAD_X + (index / lastIndex) * plotWidth;
      const clamped = clampPercent(score);
      const y = SPARK_PAD_Y + ((100 - clamped) / 100) * plotHeight;
      return `${Number(x.toFixed(2))},${Number(y.toFixed(2))}`;
    })
    .join(' ');
}

function formatIsoDateForFilename(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function FieldNotebookView({
  notebook,
  onReplaySeed,
  onReplaceNotebook,
  onClearNotebook,
  onBackToPlay,
}: FieldNotebookViewProps) {
  const [jsonInput, setJsonInput] = useState('');
  const [importError, setImportError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  const summary = computeNotebookSummary(notebook);
  const hasRuns = notebook.entries.length > 0;

  const discoveryRows: Array<{ label: string; count: number; total: number }> = [
    {
      label: 'Scenarios',
      count: summary.discovered.scenarios,
      total: summary.discovered.totalScenarios,
    },
    {
      label: 'Archetypes',
      count: summary.discovered.archetypes,
      total: summary.discovered.totalArchetypes,
    },
    {
      label: 'Objectives',
      count: summary.discovered.objectives,
      total: summary.discovered.totalObjectives,
    },
    {
      label: 'Lenses',
      count: summary.discovered.lenses,
      total: summary.discovered.totalLenses,
    },
    {
      label: 'Modifiers',
      count: summary.discovered.modifiers,
      total: summary.discovered.totalModifiers,
    },
    {
      label: 'Historical cases',
      count: summary.discovered.historicalCases,
      total: summary.discovered.totalHistoricalCases,
    },
  ];

  const handleDownloadJson = () => {
    const now = new Date();
    const filename = `quorum-field-notebook-${formatIsoDateForFilename(now)}.json`;
    const serialized = exportNotebookJson(notebook, now.toISOString());

    const blob = new Blob([serialized], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setImportError('');
    setStatusMessage(`Downloaded ${filename}.`);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setImportError('');
    setStatusMessage('');

    void file
      .text()
      .then((text) => {
        setJsonInput(text);
        setStatusMessage(
          `Loaded ${file.name}. Choose Merge JSON or Replace notebook to apply.`,
        );
      })
      .catch(() => {
        setImportError(`Could not read ${file.name}.`);
      });
  };

  const handleImport = (mode: 'merge' | 'replace') => {
    const result = importNotebookJson(jsonInput, notebook, mode);
    if (!result.ok) {
      setStatusMessage('');
      setImportError(result.error);
      return;
    }

    onReplaceNotebook(result.notebook);
    setImportError('');
    setJsonInput('');
    setConfirmClear(false);

    if (mode === 'merge') {
      const noun = result.importedCount === 1 ? 'run' : 'runs';
      setStatusMessage(
        `Merged ${result.importedCount} new ${noun} into the notebook.`,
      );
    } else {
      const noun = result.importedCount === 1 ? 'run' : 'runs';
      setStatusMessage(
        `Replaced local notebook with ${result.importedCount} recorded ${noun}.`,
      );
    }
  };

  const handleConfirmClear = () => {
    onClearNotebook();
    setConfirmClear(false);
    setImportError('');
    setStatusMessage('Cleared local notebook history.');
  };

  const trendScores = summary.calibrationTrend.map((point) => point.score);
  const firstTrendScore = trendScores[0];
  const latestTrendScore = trendScores[trendScores.length - 1];
  const sparkPoints =
    trendScores.length >= 2 ? buildSparklinePoints(trendScores) : '';

  return (
    <div className="jm-stack jm-stack--loose">
      <div className="jm-stack jm-stack--tight">
        <ul className="jm-meta" aria-label="Field notebook metadata">
          <li>Local browser storage</li>
          <li>
            {summary.totalRuns} recorded{' '}
            {summary.totalRuns === 1 ? 'run' : 'runs'}
          </li>
        </ul>
        <h1>Field notebook</h1>
        <p>
          Completed runs stay locally in this browser, with optional JSON backup
          to export or restore your history.
        </p>
      </div>

      {!hasRuns ? (
        <div className="jm-empty">
          <p className="jm-empty__title">No completed runs recorded yet</p>
          <p>
            Finish a run through Act 3 debrief to log your calibration score,
            discovered models, and historical parallels here.
          </p>
          <button type="button" className="jm-button" onClick={onBackToPlay}>
            Start a run
          </button>
        </div>
      ) : (
        <>
          <dl
            className="jm-figures jm-figures--hero"
            aria-label="Field notebook summary"
          >
            <div>
              <dt>Completed runs</dt>
              <dd>{summary.totalRuns}</dd>
            </div>
            <div>
              <dt>Mandate survival</dt>
              <dd>
                {summary.mandateSurvivalPct}%
                <span className="jm-figures__note">
                  {summary.mandateHeldCount} of {summary.totalRuns} held
                </span>
              </dd>
            </div>
            <div>
              <dt>Average calibration</dt>
              <dd>
                {summary.averageCalibration !== null
                  ? `${summary.averageCalibration} / 100`
                  : 'No checkpoints'}
                {summary.calibrationTrend.length > 0 && (
                  <span className="jm-figures__note">
                    {summary.calibrationTrend.length} calibrated{' '}
                    {summary.calibrationTrend.length === 1 ? 'run' : 'runs'}
                  </span>
                )}
              </dd>
            </div>
            <div>
              <dt>Scenarios discovered</dt>
              <dd>
                {summary.discovered.scenarios} /{' '}
                {summary.discovered.totalScenarios}
              </dd>
            </div>
          </dl>

          <section
            className="jm-section"
            aria-label="Calibration trend and discovery coverage"
          >
            <div className="jm-split jm-split--divided">
              <div className="jm-stack jm-stack--tight">
                <h2>Calibration trend</h2>
                {trendScores.length >= 2 ? (
                  <figure className="jm-chart">
                    <svg
                      className="jm-spark jm-notebook__spark"
                      viewBox={`0 0 ${SPARK_WIDTH} ${SPARK_HEIGHT}`}
                      role="img"
                      aria-label={`Calibration trend across ${trendScores.length} calibrated runs, from ${firstTrendScore} to ${latestTrendScore} out of 100.`}
                    >
                      <line
                        className="jm-notebook__spark-grid"
                        x1={SPARK_PAD_X}
                        y1={SPARK_PAD_Y}
                        x2={SPARK_WIDTH - SPARK_PAD_X}
                        y2={SPARK_PAD_Y}
                      />
                      <line
                        className="jm-notebook__spark-grid"
                        x1={SPARK_PAD_X}
                        y1={SPARK_HEIGHT / 2}
                        x2={SPARK_WIDTH - SPARK_PAD_X}
                        y2={SPARK_HEIGHT / 2}
                      />
                      <line
                        className="jm-notebook__spark-grid"
                        x1={SPARK_PAD_X}
                        y1={SPARK_HEIGHT - SPARK_PAD_Y}
                        x2={SPARK_WIDTH - SPARK_PAD_X}
                        y2={SPARK_HEIGHT - SPARK_PAD_Y}
                      />
                      <polyline
                        className="jm-notebook__spark-line"
                        points={sparkPoints}
                      />
                    </svg>
                    <figcaption className="jm-chart__note">
                      First calibrated run: {firstTrendScore} / 100. Latest:{' '}
                      {latestTrendScore} / 100 across {trendScores.length} runs.
                    </figcaption>
                  </figure>
                ) : (
                  <p className="jm-secondary-text">
                    Complete at least 2 runs with mid-run calibration
                    checkpoints to draw a calibration trend line.
                  </p>
                )}
              </div>

              <div className="jm-stack jm-stack--tight">
                <h2>Discovery coverage</h2>
                <ul className="jm-bars" aria-label="Discovered models and cases">
                  {discoveryRows.map((row) => {
                    const pct =
                      row.total > 0
                        ? clampPercent(Math.round((row.count / row.total) * 100))
                        : 0;
                    const barStyle = { '--jm-bar': `${pct}%` } as CSSProperties;

                    return (
                      <li key={row.label} style={barStyle}>
                        <span>{row.label}</span>
                        <span className="jm-bars__track">
                          <span className="jm-bars__fill" />
                        </span>
                        <span className="jm-bars__value">
                          {row.count} / {row.total}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </section>

          <section
            className="jm-section jm-stack"
            aria-labelledby="notebook-runs-heading"
          >
            <h2 id="notebook-runs-heading">Recorded runs</h2>
            <div
              className="jm-table-wrap"
              role="region"
              aria-label="Recorded runs"
              tabIndex={0}
            >
              <table className="jm-table jm-table--compact">
                <thead>
                  <tr>
                    <th scope="col">Scenario</th>
                    <th scope="col">Seed</th>
                    <th scope="col" className="jm-table__num">
                      Score
                    </th>
                    <th scope="col">Mandate</th>
                    <th scope="col" className="jm-table__num">
                      Calibration
                    </th>
                    <th scope="col">Case parallel</th>
                    <th scope="col">Replay</th>
                  </tr>
                </thead>
                <tbody>
                  {notebook.entries.map((entry) => (
                    <tr key={entry.id}>
                      <td>{entry.scenarioTitle}</td>
                      <td>
                        <code className="jm-seed-code">{entry.seed}</code>
                      </td>
                      <td className="jm-table__num">
                        {entry.playerTotal} / {entry.opponentTotal}
                      </td>
                      <td>
                        <span
                          className={
                            entry.mandateHeld
                              ? 'jm-status jm-status--success'
                              : 'jm-status jm-status--error'
                          }
                        >
                          {entry.mandateHeld ? 'Held' : 'Revoked'}
                        </span>
                      </td>
                      <td className="jm-table__num">
                        {entry.calibrationScore !== null
                          ? `${entry.calibrationScore} / 100`
                          : 'Skipped'}
                      </td>
                      <td>{entry.historicalCaseTitle}</td>
                      <td>
                        <button
                          type="button"
                          className="jm-button jm-button--secondary"
                          onClick={() => onReplaySeed(entry.seed)}
                        >
                          Load seed
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      <section
        className="jm-section"
        aria-label="Notebook backup and data controls"
      >
        <details className="jm-details">
          <summary>Export, import, or clear notebook</summary>
          <div className="jm-details__text jm-notebook__io">
            <div className="jm-cluster">
              <button
                type="button"
                className="jm-button jm-button--secondary"
                onClick={handleDownloadJson}
              >
                Download JSON
              </button>
            </div>

            <div className="jm-field">
              <label className="jm-label" htmlFor="notebook-import-file">
                Import backup file (.json)
              </label>
              <input
                id="notebook-import-file"
                className="jm-notebook__file"
                type="file"
                accept="application/json,.json"
                onChange={handleFileChange}
              />
            </div>

            <div className="jm-field">
              <label className="jm-label" htmlFor="notebook-import-json">
                Or paste exported JSON
              </label>
              <textarea
                id="notebook-import-json"
                className="jm-textarea"
                rows={4}
                value={jsonInput}
                onChange={(event) => {
                  setJsonInput(event.target.value);
                  if (importError) {
                    setImportError('');
                  }
                }}
              />
            </div>

            <div className="jm-cluster">
              <button
                type="button"
                className="jm-button jm-button--secondary"
                onClick={() => handleImport('merge')}
                disabled={jsonInput.trim().length === 0}
              >
                Merge JSON
              </button>
              <button
                type="button"
                className="jm-button jm-button--secondary"
                onClick={() => handleImport('replace')}
                disabled={jsonInput.trim().length === 0}
              >
                Replace notebook
              </button>
            </div>

            {importError && (
              <div className="jm-banner jm-banner--error" role="alert">
                <p className="jm-banner__title">Import failed</p>
                <p>{importError}</p>
              </div>
            )}

            {statusMessage && (
              <div className="jm-banner jm-banner--success" role="status">
                <p>{statusMessage}</p>
              </div>
            )}

            <div className="jm-cluster">
              {!confirmClear ? (
                <button
                  type="button"
                  className="jm-button jm-button--secondary"
                  onClick={() => setConfirmClear(true)}
                  disabled={!hasRuns}
                >
                  Clear local notebook
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="jm-button jm-button--warning"
                    onClick={handleConfirmClear}
                  >
                    Confirm clear
                  </button>
                  <button
                    type="button"
                    className="jm-button jm-button--secondary"
                    onClick={() => setConfirmClear(false)}
                  >
                    Cancel
                  </button>
                </>
              )}
            </div>
          </div>
        </details>
      </section>
    </div>
  );
}
