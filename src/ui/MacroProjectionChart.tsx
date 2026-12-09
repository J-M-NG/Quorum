import type {
  MacroProjectionPoint,
  MacroProjectionResult,
} from '../engine/types';

export type MacroProjectionChartProps = {
  projection: MacroProjectionResult;
  baselineProjection?: MacroProjectionResult;
  title?: string;
  note?: string;
};

const SVG_WIDTH = 640;
const SVG_HEIGHT = 240;
const LEFT_PAD = 36;
const RIGHT_PAD = 16;
const TOP_PAD = 14;
const BOTTOM_PAD = 28;
const PLOT_WIDTH = SVG_WIDTH - LEFT_PAD - RIGHT_PAD; // 588
const PLOT_HEIGHT = SVG_HEIGHT - TOP_PAD - BOTTOM_PAD; // 198

const REFERENCE_LEVELS: ReadonlyArray<{
  value: number;
  className: string;
  label: string;
}> = [
  { value: 100, className: 'jm-projection__grid', label: '100' },
  { value: 75, className: 'jm-projection__threshold', label: '75' },
  { value: 30, className: 'jm-projection__threshold', label: '30' },
  { value: 0, className: 'jm-projection__grid', label: '0' },
];

const MILESTONE_CYCLES = [0, 10, 25, 50] as const;

const REGIME_LABELS: Record<
  MacroProjectionPoint['activeRegimes'][number],
  string
> = {
  'trust-collapse': 'Trust Collapse',
  'systemic-fragility': 'Systemic Fragility',
  'monopoly-capture': 'Monopoly Capture',
};

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return min;
  }
  return Math.max(min, Math.min(max, value));
}

function formatCoord(value: number): string {
  return Number(value.toFixed(2)).toString();
}

function toSvgX(cycle: number, maxCycle: number): number {
  const safeMax = maxCycle > 0 ? maxCycle : 50;
  const clampedCycle = clamp(cycle, 0, safeMax);
  return LEFT_PAD + (clampedCycle / safeMax) * PLOT_WIDTH;
}

function toSvgY(value: number): number {
  const clampedValue = clamp(value, 0, 100);
  return TOP_PAD + ((100 - clampedValue) / 100) * PLOT_HEIGHT;
}

function buildPolylinePoints(
  points: MacroProjectionPoint[],
  getValue: (point: MacroProjectionPoint) => number,
  maxCycle: number,
): string {
  return [...points]
    .sort((a, b) => a.cycle - b.cycle)
    .map((point) => {
      const x = formatCoord(toSvgX(point.cycle, maxCycle));
      const y = formatCoord(toSvgY(getValue(point)));
      return `${x},${y}`;
    })
    .join(' ');
}

function findNearestPoint(
  points: MacroProjectionPoint[],
  targetCycle: number,
): MacroProjectionPoint | null {
  if (points.length === 0) {
    return null;
  }
  let best = points[0];
  let bestDistance = Math.abs(best.cycle - targetCycle);
  for (let index = 1; index < points.length; index += 1) {
    const candidate = points[index];
    const distance = Math.abs(candidate.cycle - targetCycle);
    if (distance < bestDistance) {
      best = candidate;
      bestDistance = distance;
    }
  }
  return best;
}

function getEquilibriumStatusClass(
  label: MacroProjectionResult['equilibriumLabel'],
): string {
  switch (label) {
    case 'Cooperative lock-in':
      return 'jm-status jm-status--success';
    case 'Fragile mixed balance':
      return 'jm-status jm-status--warning';
    case 'Defection cascade':
    case 'Captured concentration':
      return 'jm-status jm-status--error';
  }
}

export function MacroProjectionChart({
  projection,
  baselineProjection,
  title,
  note,
}: MacroProjectionChartProps) {
  const chartTitle = title ?? '50-cycle evolutionary trajectory';
  const chartNote = note ?? projection.summary;
  const totalCycles = projection.cycles > 0 ? projection.cycles : 50;
  const midCycle = Math.round(totalCycles / 2);

  const finalCoopPct = Math.round(
    clamp(projection.finalPoint.coopShare * 100, 0, 100),
  );
  const finalTrust = Math.round(clamp(projection.finalPoint.trust, 0, 100));
  const finalStability = Math.round(
    clamp(projection.finalPoint.stability, 0, 100),
  );
  const finalConcentration = Math.round(
    clamp(projection.finalPoint.concentration, 0, 100),
  );
  const baselineFinalCoopPct = baselineProjection
    ? Math.round(clamp(baselineProjection.finalPoint.coopShare * 100, 0, 100))
    : null;

  const svgAriaLabel = `${chartTitle}: ${projection.equilibriumLabel}. Final cooperation ${finalCoopPct}%, trust ${finalTrust}, stability ${finalStability}, concentration ${finalConcentration}.`;

  const coopPoints = buildPolylinePoints(
    projection.points,
    (point) => point.coopShare * 100,
    totalCycles,
  );
  const trustPoints = buildPolylinePoints(
    projection.points,
    (point) => point.trust,
    totalCycles,
  );
  const stabilityPoints = buildPolylinePoints(
    projection.points,
    (point) => point.stability,
    totalCycles,
  );
  const concentrationPoints = buildPolylinePoints(
    projection.points,
    (point) => point.concentration,
    totalCycles,
  );
  const baselineCoopPoints = baselineProjection
    ? buildPolylinePoints(
        baselineProjection.points,
        (point) => point.coopShare * 100,
        baselineProjection.cycles > 0 ? baselineProjection.cycles : totalCycles,
      )
    : null;

  const visibleTippingEvents = projection.tippingEvents.slice(0, 3);
  const milestoneRows = MILESTONE_CYCLES.map((targetCycle) => ({
    targetCycle,
    point: findNearestPoint(projection.points, targetCycle),
  })).filter(
    (
      entry,
    ): entry is {
      targetCycle: (typeof MILESTONE_CYCLES)[number];
      point: MacroProjectionPoint;
    } => entry.point !== null,
  );

  const xAxisTicks: ReadonlyArray<{
    label: string;
    x: number;
    anchor: 'start' | 'middle' | 'end';
  }> = [
    { label: 'Cycle 0', x: LEFT_PAD, anchor: 'start' },
    {
      label: `Cycle ${midCycle}`,
      x: toSvgX(midCycle, totalCycles),
      anchor: 'middle',
    },
    {
      label: `Cycle ${totalCycles}`,
      x: LEFT_PAD + PLOT_WIDTH,
      anchor: 'end',
    },
  ];
  const xLabelY = TOP_PAD + PLOT_HEIGHT + 18;

  return (
    <figure className="jm-chart jm-projection">
      <figcaption className="jm-chart__title">{chartTitle}</figcaption>
      <p className="jm-chart__note">{chartNote}</p>

      <svg
        className="jm-lines jm-projection__svg"
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        role="img"
        aria-label={svgAriaLabel}
      >
        {REFERENCE_LEVELS.map((level) => {
          const y = formatCoord(toSvgY(level.value));
          return (
            <g key={level.value}>
              <line
                className={level.className}
                x1={LEFT_PAD}
                y1={y}
                x2={LEFT_PAD + PLOT_WIDTH}
                y2={y}
              />
              <text
                className="jm-projection__axis-label"
                x={LEFT_PAD - 6}
                y={y}
                dy="0.35em"
                textAnchor="end"
              >
                {level.label}
              </text>
            </g>
          );
        })}

        {xAxisTicks.map((tick) => (
          <text
            key={tick.label}
            className="jm-projection__axis-label"
            x={formatCoord(tick.x)}
            y={xLabelY}
            textAnchor={tick.anchor}
          >
            {tick.label}
          </text>
        ))}

        {baselineCoopPoints !== null ? (
          <polyline
            className="jm-series-other jm-projection__baseline"
            fill="none"
            strokeDasharray="4 4"
            points={baselineCoopPoints}
          />
        ) : null}

        <polyline className="jm-series-1" fill="none" points={coopPoints} />
        <polyline className="jm-series-4" fill="none" points={trustPoints} />
        <polyline
          className="jm-series-2"
          fill="none"
          points={stabilityPoints}
        />
        <polyline
          className="jm-series-5"
          fill="none"
          points={concentrationPoints}
        />
      </svg>

      <ul className="jm-projection__legend" aria-label="Projection series">
        <li className="jm-projection__legend-item">
          <span
            className="jm-projection__swatch jm-projection__swatch--c1"
            aria-hidden="true"
          />
          <span>Cooperation</span>
          <span className="jm-num">{finalCoopPct}%</span>
        </li>
        <li className="jm-projection__legend-item">
          <span
            className="jm-projection__swatch jm-projection__swatch--c4"
            aria-hidden="true"
          />
          <span>Trust</span>
          <span className="jm-num">{finalTrust}</span>
        </li>
        <li className="jm-projection__legend-item">
          <span
            className="jm-projection__swatch jm-projection__swatch--c2"
            aria-hidden="true"
          />
          <span>Stability</span>
          <span className="jm-num">{finalStability}</span>
        </li>
        <li className="jm-projection__legend-item">
          <span
            className="jm-projection__swatch jm-projection__swatch--c5"
            aria-hidden="true"
          />
          <span>Concentration</span>
          <span className="jm-num">{finalConcentration}</span>
        </li>
        {baselineProjection && baselineFinalCoopPct !== null ? (
          <li className="jm-projection__legend-item">
            <span
              className="jm-projection__swatch jm-projection__swatch--base"
              aria-hidden="true"
            />
            <span>Baseline cooperation</span>
            <span className="jm-num">{baselineFinalCoopPct}%</span>
          </li>
        ) : null}
      </ul>

      <p>
        <span className="jm-secondary-text">Equilibrium: </span>
        <span className={getEquilibriumStatusClass(projection.equilibriumLabel)}>
          {projection.equilibriumLabel}
        </span>
      </p>

      {visibleTippingEvents.length > 0 ? (
        <ul className="jm-meta" aria-label="Projected tipping points">
          {visibleTippingEvents.map((event) => (
            <li key={`${event.regime}-${event.cycle}-${event.direction}`}>
              {event.label} {event.direction} (Cycle{' '}
              <span className="jm-num">{event.cycle}</span>)
            </li>
          ))}
        </ul>
      ) : null}

      <details className="jm-details">
        <summary>Cycle milestones table</summary>
        <div className="jm-details__text">
          <div
            className="jm-table-wrap"
            role="region"
            aria-label="Cycle milestones"
            tabIndex={0}
          >
            <table className="jm-table jm-table--compact">
              <thead>
                <tr>
                  <th scope="col">Cycle</th>
                  <th scope="col" className="jm-table__num">
                    Cooperation
                  </th>
                  <th scope="col" className="jm-table__num">
                    Trust
                  </th>
                  <th scope="col" className="jm-table__num">
                    Stability
                  </th>
                  <th scope="col" className="jm-table__num">
                    Concentration
                  </th>
                  <th scope="col">Active regimes</th>
                </tr>
              </thead>
              <tbody>
                {milestoneRows.length > 0 ? (
                  milestoneRows.map(({ targetCycle, point }) => (
                    <tr key={`${targetCycle}-${point.cycle}`}>
                      <td className="jm-num">Cycle {point.cycle}</td>
                      <td className="jm-table__num">
                        {Math.round(clamp(point.coopShare * 100, 0, 100))}%
                      </td>
                      <td className="jm-table__num">
                        {Math.round(clamp(point.trust, 0, 100))}
                      </td>
                      <td className="jm-table__num">
                        {Math.round(clamp(point.stability, 0, 100))}
                      </td>
                      <td className="jm-table__num">
                        {Math.round(clamp(point.concentration, 0, 100))}
                      </td>
                      <td>
                        {point.activeRegimes.length > 0
                          ? point.activeRegimes
                              .map((regime) => REGIME_LABELS[regime] ?? regime)
                              .join(', ')
                          : 'None'}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6}>No cycle milestones available.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </details>
    </figure>
  );
}
