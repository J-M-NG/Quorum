import { useEffect, useMemo, useState } from 'react';
import { getArchetype } from '../engine/archetypes';
import {
  buildPresetActionPlan,
  simulateCustomCounterfactual,
} from '../engine/counterfactual';
import { getRegimeMeta } from '../engine/macroState';
import type {
  ActionId,
  CounterfactualPresetId,
  RunState,
} from '../engine/types';

export interface CounterfactualSimulatorProps {
  run: RunState;
}

const COUNTERFACTUAL_PRESETS: ReadonlyArray<{
  id: CounterfactualPresetId;
  label: string;
}> = [
  { id: 'actual', label: 'Your actual moves' },
  { id: 'pivot-after-round-3', label: 'Pivot after round 3' },
  { id: 'always-cooperative', label: 'Always cooperative' },
  { id: 'defection-first', label: 'Defection-first' },
];

function formatSignedNumber(value: number): string {
  if (value > 0) {
    return `+${value}`;
  }
  return String(value);
}

function padActionPlan(
  plan: ActionId[],
  totalRounds: number,
  fallbackAction: ActionId,
): ActionId[] {
  return Array.from(
    { length: totalRounds },
    (_, index) => plan[index] ?? fallbackAction,
  );
}

export function CounterfactualSimulator({ run }: CounterfactualSimulatorProps) {
  const { config, rounds, playerTotal } = run;
  const { scenario } = config;
  const archetype = getArchetype(scenario.archetype);
  const defaultActionId = archetype.actions[0].id;

  const [actionPlan, setActionPlan] = useState<ActionId[]>(() =>
    padActionPlan(
      buildPresetActionPlan(config, rounds, 'actual'),
      config.totalRounds,
      defaultActionId,
    ),
  );
  const [activePreset, setActivePreset] = useState<
    CounterfactualPresetId | 'custom'
  >('actual');

  useEffect(() => {
    setActionPlan(
      padActionPlan(
        buildPresetActionPlan(config, rounds, 'actual'),
        config.totalRounds,
        defaultActionId,
      ),
    );
    setActivePreset('actual');
  }, [config.seed, rounds.length]);

  const validActionIds = useMemo(
    () => new Set(archetype.actions.map((action) => action.id)),
    [archetype],
  );

  const effectiveActionPlan = useMemo(() => {
    if (
      actionPlan.length === config.totalRounds &&
      actionPlan.every((actionId) => validActionIds.has(actionId))
    ) {
      return actionPlan;
    }
    return padActionPlan(
      buildPresetActionPlan(config, rounds, 'actual'),
      config.totalRounds,
      defaultActionId,
    );
  }, [actionPlan, config, rounds, validActionIds, defaultActionId]);

  const simulation = useMemo(
    () =>
      simulateCustomCounterfactual(config, effectiveActionPlan, playerTotal),
    [config, effectiveActionPlan, playerTotal],
  );

  const resolveShortActionLabel = (actionId: ActionId): string => {
    const copy = scenario.actionCopy[actionId];
    if (copy?.shortLabel) {
      return copy.shortLabel;
    }
    if (copy?.label) {
      return copy.label;
    }
    const metaLabel = archetype.actions.find(
      (action) => action.id === actionId,
    )?.defaultLabel;
    return metaLabel ?? actionId;
  };

  const handleSelectPreset = (preset: CounterfactualPresetId) => {
    setActionPlan(
      padActionPlan(
        buildPresetActionPlan(config, rounds, preset),
        config.totalRounds,
        defaultActionId,
      ),
    );
    setActivePreset(preset);
  };

  const handleRoundActionChange = (
    roundIndex: number,
    nextAction: ActionId,
  ) => {
    setActionPlan((previous) => {
      const base =
        previous.length === config.totalRounds &&
        previous.every((actionId) => validActionIds.has(actionId))
          ? previous
          : padActionPlan(
              buildPresetActionPlan(config, rounds, 'actual'),
              config.totalRounds,
              defaultActionId,
            );
      const next = [...base];
      next[roundIndex] = nextAction;
      return next;
    });
    setActivePreset('custom');
  };

  return (
    <section
      className="jm-section jm-cf-sim"
      aria-label="Interactive counterfactual simulator"
    >
      <div className="jm-stack jm-stack--tight">
        <h3>Interactive counterfactual simulator</h3>
        <p className="jm-secondary-text">
          Adjust your move in any round to replay this exact seed, modifier set,
          and counterparty profile deterministically.
        </p>
      </div>

      <div
        className="jm-cf-sim__presets"
        role="group"
        aria-label="Counterfactual presets"
      >
        {COUNTERFACTUAL_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className="jm-button jm-button--secondary"
            aria-pressed={activePreset === preset.id}
            onClick={() => handleSelectPreset(preset.id)}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="jm-cf-sim__grid">
        {Array.from({ length: config.totalRounds }, (_, index) => {
          const roundNumber = index + 1;
          const selectId = `cf-round-${roundNumber}`;
          const selectedAction = effectiveActionPlan[index] ?? defaultActionId;

          return (
            <div key={selectId} className="jm-cf-sim__round">
              <label className="jm-label" htmlFor={selectId}>
                Round {roundNumber}
              </label>
              <select
                id={selectId}
                className="jm-select"
                value={selectedAction}
                onChange={(event) =>
                  handleRoundActionChange(index, event.target.value)
                }
              >
                {archetype.actions.map((action) => (
                  <option key={action.id} value={action.id}>
                    {scenario.actionCopy[action.id]?.label ??
                      action.defaultLabel}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>

      <dl
        className="jm-figures"
        aria-label="Simulated outcome"
        aria-live="polite"
      >
        <div>
          <dt>Simulated total</dt>
          <dd>
            <span className="jm-num">{simulation.playerTotal}</span>
            <span className="jm-figures__note">
              {formatSignedNumber(simulation.deltaVsActual)} vs actual (
              {scenario.counterpartyName}: {simulation.opponentTotal})
            </span>
          </dd>
        </div>
        <div>
          <dt>Final mandate</dt>
          <dd>
            <span className="jm-num">{simulation.finalMandate}</span>{' '}
            <span
              className={
                simulation.mandateHeld
                  ? 'jm-status jm-status--success'
                  : 'jm-status jm-status--error'
              }
            >
              {simulation.mandateHeld ? 'Held' : 'Revoked'}
            </span>
            <span className="jm-figures__note">
              {simulation.mandateHeld
                ? `Floor ${config.initialMandate.floor}`
                : `Revoked Round ${simulation.revokedRound ?? '?'}`}
            </span>
          </dd>
        </div>
        <div>
          <dt>Final trust &amp; stability</dt>
          <dd>
            <span className="jm-num">{simulation.finalMacro.trust}</span> /{' '}
            <span className="jm-num">{simulation.finalMacro.stability}</span>
            <span className="jm-figures__note">
              Trust {simulation.finalMacro.trust}, stability{' '}
              {simulation.finalMacro.stability}, concentration{' '}
              {simulation.finalMacro.concentration}
            </span>
          </dd>
        </div>
        <div>
          <dt>Active regimes</dt>
          <dd>
            <span className="jm-num">{simulation.finalRegimes.length}</span>
            <span className="jm-figures__note">
              {simulation.finalRegimes.length > 0
                ? simulation.finalRegimes
                    .map((regimeId) => getRegimeMeta(regimeId).label)
                    .join(', ')
                : 'None'}
            </span>
          </dd>
        </div>
      </dl>

      <div
        className="jm-table-wrap"
        role="region"
        aria-label="Simulated round trajectory"
        tabIndex={0}
      >
        <table className="jm-table jm-table--compact">
          <thead>
            <tr>
              <th scope="col">Round</th>
              <th scope="col">Your move</th>
              <th scope="col">Counterparty response</th>
              <th scope="col" className="jm-table__num">
                Payoff
              </th>
              <th scope="col" className="jm-table__num">
                Mandate
              </th>
              <th scope="col">Note</th>
            </tr>
          </thead>
          <tbody>
            {simulation.rounds.map((record) => {
              const playerLabel = resolveShortActionLabel(record.playerAction);
              const opponentLabel = resolveShortActionLabel(
                record.opponentAction,
              );
              const observedLabel = resolveShortActionLabel(
                record.observedOpponentAction,
              );

              return (
                <tr key={record.round}>
                  <td className="jm-num">R{record.round}</td>
                  <td>{playerLabel}</td>
                  <td>
                    {opponentLabel}
                    {record.signalNoisy ? (
                      <div className="jm-secondary-text">
                        Reported as {observedLabel}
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
                      <>
                        <span className="jm-status jm-status--warning">
                          Principal override
                        </span>
                        {record.narrativeNote ? ' ' : ''}
                      </>
                    ) : null}
                    {record.narrativeNote}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
