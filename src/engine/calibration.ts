import type {
  ActionId,
  CalibrationResult,
  ConfidenceLevel,
  LensId,
  MidRunHypothesis,
  ObjectiveId,
} from './types';

const OBJECTIVE_POINTS = 40;
const LENS_POINTS = 30;
const NEXT_MOVE_POINTS = 30;
const ACCURACY_WEIGHT = 0.92;

const CONFIDENCE_ADJUSTMENTS: Record<
  ConfidenceLevel,
  { hit: number; miss: number }
> = {
  90: { hit: 8, miss: -12 },
  75: { hit: 4, miss: -6 },
  50: { hit: 0, miss: -1 },
};

function clampScore(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function formatAdjustment(value: number): string {
  return value >= 0 ? `+${value}` : `${value}`;
}

/**
 * Scores a player's mid-run hypothesis against the counterparty's true profile
 * and actual next move using weighted accuracy and Brier-style calibration.
 */
export function scoreCalibration(
  hypothesis: MidRunHypothesis,
  trueObjective: ObjectiveId,
  trueLens: LensId,
  actualNextMove: ActionId,
): CalibrationResult {
  const objectiveCorrect = hypothesis.suspectedObjective === trueObjective;
  const lensCorrect = hypothesis.suspectedLens === trueLens;
  const predictionCorrect = hypothesis.predictedNextMove === actualNextMove;

  const rawAccuracy =
    (objectiveCorrect ? OBJECTIVE_POINTS : 0) +
    (lensCorrect ? LENS_POINTS : 0) +
    (predictionCorrect ? NEXT_MOVE_POINTS : 0);

  const accuracyRatio = rawAccuracy / 100;
  const confidenceFraction = hypothesis.confidence / 100;
  const brierError = (confidenceFraction - accuracyRatio) ** 2;
  const brierScore = Number((1 - brierError).toFixed(3));

  const adjustmentRule = CONFIDENCE_ADJUSTMENTS[hypothesis.confidence];
  const confidenceBonusOrPenalty = predictionCorrect
    ? adjustmentRule.hit
    : adjustmentRule.miss;

  const totalScore = clampScore(
    Math.round(rawAccuracy * ACCURACY_WEIGHT) + confidenceBonusOrPenalty,
  );

  const matchedParts: string[] = [];
  if (objectiveCorrect) {
    matchedParts.push('objective');
  }
  if (lensCorrect) {
    matchedParts.push('decision lens');
  }
  if (predictionCorrect) {
    matchedParts.push('next move');
  }

  const matchText =
    matchedParts.length === 3
      ? 'Matched objective, decision lens, and next move'
      : matchedParts.length > 0
        ? `Matched ${matchedParts.join(' and ')}`
        : 'Missed objective, decision lens, and next move';

  const calibrationDescriptor =
    hypothesis.confidence === 90 && !predictionCorrect
      ? 'Overconfident miss penalised'
      : hypothesis.confidence === 90 && predictionCorrect
        ? 'High-conviction hit rewarded'
        : hypothesis.confidence === 50 && rawAccuracy === 100
          ? 'Correct read held back by hedged 50% confidence'
          : predictionCorrect
            ? 'Calibrated forecast confirmed'
            : 'Forecast missed at moderate conviction';

  const summary = `${matchText} at ${hypothesis.confidence}% confidence. ${calibrationDescriptor} (${formatAdjustment(confidenceBonusOrPenalty)} pts; calibration index ${brierScore.toFixed(2)}).`;

  return {
    totalScore,
    objectiveCorrect,
    lensCorrect,
    predictionCorrect,
    brierScore,
    confidenceBonusOrPenalty,
    summary,
  };
}
