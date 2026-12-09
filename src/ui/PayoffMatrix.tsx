import type {
  ActionId,
  ArchetypeDefinition,
  ScenarioConfig,
} from '../engine/types';

export interface PayoffMatrixProps {
  archetype: ArchetypeDefinition;
  scenario: ScenarioConfig;
  selectedAction: ActionId;
  onSelectAction: (id: ActionId) => void;
  disabled?: boolean;
}

export function PayoffMatrix({
  archetype,
  scenario,
  selectedAction,
  onSelectAction,
  disabled = false,
}: PayoffMatrixProps) {
  const selectedCopy = scenario.actionCopy[selectedAction];

  return (
    <div className="jm-stack jm-stack--tight">
      <div
        className="jm-payoff-matrix"
        role="region"
        aria-label="Strategic payoff matrix"
        tabIndex={0}
      >
        <table>
          <caption className="jm-visually-hidden">
            Base payoffs shown as (You, {scenario.counterpartyName}) before
            structural modifiers and regime adjustments.
          </caption>
          <thead>
            <tr>
              <th scope="col">Your move</th>
              {archetype.actions.map((oppAction) => {
                const oppCopy = scenario.actionCopy[oppAction.id];
                return (
                  <th key={oppAction.id} scope="col">
                    {scenario.counterpartyName}:{' '}
                    {oppCopy?.shortLabel ?? oppAction.defaultLabel}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {archetype.actions.map((playerAction) => {
              const isSelected = selectedAction === playerAction.id;
              const playerCopy = scenario.actionCopy[playerAction.id];
              const actionLabel = playerCopy?.label ?? playerAction.defaultLabel;

              return (
                <tr key={playerAction.id}>
                  <th scope="row">
                    <button
                      type="button"
                      className={
                        isSelected
                          ? 'jm-payoff-matrix__pick jm-payoff-matrix__pick--selected'
                          : 'jm-payoff-matrix__pick'
                      }
                      aria-pressed={isSelected}
                      disabled={disabled}
                      onClick={() => onSelectAction(playerAction.id)}
                    >
                      <span>{actionLabel}</span>
                    </button>
                  </th>
                  {archetype.actions.map((oppAction) => {
                    const pair = archetype.payoffMatrix[playerAction.id]?.[
                      oppAction.id
                    ] ?? { player: 0, opponent: 0 };

                    return (
                      <td
                        key={oppAction.id}
                        className={
                          isSelected
                            ? 'jm-payoff-matrix__cell jm-payoff-matrix__cell--selected'
                            : 'jm-payoff-matrix__cell'
                        }
                        data-selected={isSelected ? 'true' : undefined}
                      >
                        <span aria-hidden="true">
                          ({pair.player}, {pair.opponent})
                        </span>
                        <span className="jm-visually-hidden">
                          You {pair.player}, {scenario.counterpartyName}{' '}
                          {pair.opponent}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="jm-hint">
        Cells show base (You, {scenario.counterpartyName}) payoffs before
        modifiers.
        {selectedCopy ? ` Selected move: ${selectedCopy.description}` : ''}
      </p>
    </div>
  );
}
