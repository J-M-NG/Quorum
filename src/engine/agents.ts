import type {
  ActionId,
  ArchetypeActionMeta,
  ArchetypeDefinition,
  LensId,
  ModifierId,
  ObjectiveId,
  OpponentPrincipalState,
  OpponentProfile,
  PayoffPair,
  RegimeShiftId,
  RoundRecord,
} from './types';

export interface ObjectiveMeta {
  id: ObjectiveId;
  name: string;
  shortDesc: string;
}

export interface LensMeta {
  id: LensId;
  name: string;
  shortDesc: string;
}

export interface ChooseOpponentActionInput {
  archetype: ArchetypeDefinition;
  profile: OpponentProfile;
  principal: OpponentPrincipalState;
  modifiers: ModifierId[];
  activeRegimes: RegimeShiftId[];
  rounds: RoundRecord[];
  round: number;
}

export interface OpponentActionChoice {
  action: ActionId;
  principalOverrode: boolean;
  reasoningTag: string;
}

export const OBJECTIVE_META: Record<ObjectiveId, ObjectiveMeta> = {
  utilitarian: {
    id: 'utilitarian',
    name: 'Utilitarian',
    shortDesc:
      'Maximises combined joint payoff across both parties and favours cooperative surplus.',
  },
  realist: {
    id: 'realist',
    name: 'Realist',
    shortDesc:
      'Maximises relative payoff advantage over the counterparty and guards against falling behind.',
  },
  deontologist: {
    id: 'deontologist',
    name: 'Deontologist',
    shortDesc:
      'Adheres to cooperative duty and rule consistency regardless of short-term temptation.',
  },
  reciprocator: {
    id: 'reciprocator',
    name: 'Reciprocator',
    shortDesc:
      'Opens cooperatively and mirrors the category of the player action from the prior round.',
  },
  rawlsian: {
    id: 'rawlsian',
    name: 'Rawlsian',
    shortDesc:
      'Maximises the minimum payoff (maximin) to protect the worst-off outcome across contingencies.',
  },
  egoist: {
    id: 'egoist',
    name: 'Egoist',
    shortDesc:
      'Maximises own expected absolute payoff regardless of counterparty losses.',
  },
  'virtue-steward': {
    id: 'virtue-steward',
    name: 'Virtue Steward',
    shortDesc:
      'Prioritises systemic legitimacy, institutional trust, and proportional restraint over extractive gain.',
  },
  opportunist: {
    id: 'opportunist',
    name: 'Opportunist',
    shortDesc:
      'Builds cooperative credibility in early rounds before pivoting sharply to unilateral extraction.',
  },
};

export const LENS_META: Record<LensId, LensMeta> = {
  'quarterly-board': {
    id: 'quarterly-board',
    name: 'Quarterly Board',
    shortDesc:
      'Heavily weights immediate near-term payoff and discounts long-horizon cooperative patience.',
  },
  'loss-aversion': {
    id: 'loss-aversion',
    name: 'Loss Aversion',
    shortDesc:
      'Penalises downside exposure, minimum payoff risk, and vulnerability to unilateral exploitation.',
  },
  'regulatory-capture': {
    id: 'regulatory-capture',
    name: 'Regulatory Capture',
    shortDesc:
      'Tilts toward structural concentration gains and entrenched market power.',
  },
  overconfidence: {
    id: 'overconfidence',
    name: 'Overconfidence',
    shortDesc:
      'Overweights best-case upside, discounts worst-case downside, and tilts toward assertive plays.',
  },
  'institutional-inertia': {
    id: 'institutional-inertia',
    name: 'Institutional Inertia',
    shortDesc:
      'Favours repeating the prior round posture through organisational habit unless overridden.',
  },
};

interface ActionStats {
  action: ArchetypeActionMeta;
  expectedOwn: number;
  expectedPlayer: number;
  expectedJoint: number;
  expectedEdge: number;
  minOwn: number;
  maxOwn: number;
  worstJointCell: number;
  expectedCellMin: number;
  maxGapAgainst: number;
  expectedTrustStability: number;
  expectedConcentration: number;
}

function getPriorCategoryWeight(
  category: ArchetypeActionMeta['category'],
): number {
  if (category === 'cooperative') {
    return 0.5;
  }
  if (category === 'mixed') {
    return 0.3;
  }
  return 0.2;
}

function computePlayerBeliefs(
  archetype: ArchetypeDefinition,
  rounds: RoundRecord[],
  modifiers: ModifierId[],
  round: number,
): Record<ActionId, number> {
  const weights: Record<ActionId, number> = {};
  const actions = archetype.actions;

  let priorSum = 0;
  for (const act of actions) {
    const w = getPriorCategoryWeight(act.category);
    weights[act.id] = w;
    priorSum += w;
  }

  for (const act of actions) {
    weights[act.id] = priorSum > 0 ? weights[act.id] / priorSum : 1 / actions.length;
  }

  if (rounds.length === 0 || round <= 1) {
    return weights;
  }

  const empirical: Record<ActionId, number> = {};
  for (const act of actions) {
    empirical[act.id] = 0;
  }
  for (const record of rounds) {
    if (empirical[record.playerAction] !== undefined) {
      empirical[record.playerAction] += 1 / rounds.length;
    }
  }

  const lastAction = rounds[rounds.length - 1].playerAction;
  const noisy = modifiers.includes('noisy-signals');
  const lastWeight = noisy ? 0.35 : 0.5;
  const historyWeight = noisy ? 0.45 : 0.35;
  const priorWeight = 1 - lastWeight - historyWeight;

  const blended: Record<ActionId, number> = {};
  let total = 0;
  for (const act of actions) {
    const isLast = act.id === lastAction ? 1 : 0;
    const val =
      priorWeight * weights[act.id] +
      historyWeight * empirical[act.id] +
      lastWeight * isLast;
    blended[act.id] = val;
    total += val;
  }

  if (total <= 0) {
    return weights;
  }
  for (const act of actions) {
    blended[act.id] /= total;
  }
  return blended;
}

function getCellPayoff(
  archetype: ArchetypeDefinition,
  playerAction: ActionId,
  opponentAction: ActionId,
): PayoffPair {
  return (
    archetype.payoffMatrix[playerAction]?.[opponentAction] ?? {
      player: 0,
      opponent: 0,
    }
  );
}

function computeActionStats(
  archetype: ArchetypeDefinition,
  oppAction: ArchetypeActionMeta,
  beliefs: Record<ActionId, number>,
): ActionStats {
  let expectedOwn = 0;
  let expectedPlayer = 0;
  let minOwn = Number.POSITIVE_INFINITY;
  let maxOwn = Number.NEGATIVE_INFINITY;
  let worstJointCell = Number.POSITIVE_INFINITY;
  let expectedCellMin = 0;
  let maxGapAgainst = 0;
  let expectedTrustStability = 0;
  let expectedConcentration = 0;

  for (const plAction of archetype.actions) {
    const w = beliefs[plAction.id] ?? 0;
    const pair = getCellPayoff(archetype, plAction.id, oppAction.id);
    const impact = archetype.macroImpact(plAction.id, oppAction.id);

    expectedOwn += w * pair.opponent;
    expectedPlayer += w * pair.player;

    if (pair.opponent < minOwn) {
      minOwn = pair.opponent;
    }
    if (pair.opponent > maxOwn) {
      maxOwn = pair.opponent;
    }

    const cellMin = Math.min(pair.player, pair.opponent);
    if (cellMin < worstJointCell) {
      worstJointCell = cellMin;
    }
    expectedCellMin += w * cellMin;

    const gap = Math.max(0, pair.player - pair.opponent);
    if (gap > maxGapAgainst) {
      maxGapAgainst = gap;
    }

    expectedTrustStability += w * (impact.trust + impact.stability);
    expectedConcentration += w * impact.concentration;
  }

  if (!Number.isFinite(minOwn)) {
    minOwn = 0;
  }
  if (!Number.isFinite(maxOwn)) {
    maxOwn = 0;
  }
  if (!Number.isFinite(worstJointCell)) {
    worstJointCell = 0;
  }

  return {
    action: oppAction,
    expectedOwn,
    expectedPlayer,
    expectedJoint: expectedOwn + expectedPlayer,
    expectedEdge: expectedOwn - expectedPlayer,
    minOwn,
    maxOwn,
    worstJointCell,
    expectedCellMin,
    maxGapAgainst,
    expectedTrustStability,
    expectedConcentration,
  };
}

function scoreObjective(
  objective: ObjectiveId,
  stats: ActionStats,
  archetype: ArchetypeDefinition,
  rounds: RoundRecord[],
  round: number,
): number {
  const cat = stats.action.category;

  switch (objective) {
    case 'utilitarian':
      return stats.expectedJoint + 0.05 * stats.expectedTrustStability;

    case 'realist':
      return (
        1.4 * stats.expectedEdge +
        0.6 * stats.expectedOwn +
        0.4 * stats.minOwn
      );

    case 'deontologist': {
      const dutyScore =
        cat === 'cooperative' ? 9.0 : cat === 'mixed' ? 4.5 : -5.0;
      return (
        dutyScore +
        0.15 * stats.expectedJoint +
        0.05 * stats.expectedTrustStability
      );
    }

    case 'reciprocator': {
      let mirrorBonus = 0;
      if (rounds.length === 0) {
        mirrorBonus =
          cat === 'cooperative' ? 7.0 : cat === 'mixed' ? 3.0 : -3.0;
      } else {
        const lastPlayerAction = rounds[rounds.length - 1].playerAction;
        const lastCategory =
          archetype.actions.find((item) => item.id === lastPlayerAction)
            ?.category ?? 'mixed';
        if (lastCategory === 'cooperative') {
          mirrorBonus =
            cat === 'cooperative' ? 7.5 : cat === 'mixed' ? 2.5 : -3.5;
        } else if (lastCategory === 'mixed') {
          mirrorBonus =
            cat === 'mixed' ? 7.5 : cat === 'cooperative' ? 2.5 : -1.0;
        } else {
          mirrorBonus =
            cat === 'defective' ? 7.5 : cat === 'mixed' ? 2.5 : -3.5;
        }
      }
      return mirrorBonus + 0.2 * stats.expectedJoint;
    }

    case 'rawlsian':
      return (
        2.0 * stats.worstJointCell +
        1.2 * stats.expectedCellMin +
        0.6 * stats.minOwn +
        0.05 * stats.expectedTrustStability
      );

    case 'egoist':
      return 1.4 * stats.expectedOwn + 0.2 * stats.maxOwn;

    case 'virtue-steward': {
      const restraintBonus =
        cat === 'cooperative' ? 4.5 : cat === 'mixed' ? 3.5 : -4.0;
      const concentrationPenalty =
        -0.45 * Math.max(0, stats.expectedConcentration);
      const predationPenalty =
        cat === 'defective' ? -0.6 * Math.max(0, stats.expectedEdge) : 0;
      return (
        restraintBonus +
        0.55 * stats.expectedTrustStability +
        0.25 * stats.expectedJoint +
        0.3 * stats.expectedCellMin +
        concentrationPenalty +
        predationPenalty
      );
    }

    case 'opportunist': {
      const recentRounds = rounds.slice(-2);
      const repeatedPlayerCoop =
        recentRounds.length === 2 &&
        recentRounds.every(
          (record) =>
            (archetype.actions.find((item) => item.id === record.playerAction)
              ?.category ?? 'mixed') === 'cooperative',
        );
      if (round >= 4 || repeatedPlayerCoop) {
        const extractionBonus =
          cat === 'defective' ? 5.5 : cat === 'mixed' ? 0.8 : -3.5;
        return (
          extractionBonus + 1.5 * stats.expectedOwn + 0.35 * stats.maxOwn
        );
      }
      const credibilityBonus =
        cat === 'cooperative' ? 4.8 : cat === 'mixed' ? 2.2 : -2.5;
      return (
        credibilityBonus + 0.95 * stats.expectedJoint + 0.2 * stats.expectedOwn
      );
    }
  }
}

function scoreLensAdjustment(
  lens: LensId,
  stats: ActionStats,
  activeRegimes: RegimeShiftId[],
  rounds: RoundRecord[],
): number {
  const cat = stats.action.category;

  switch (lens) {
    case 'quarterly-board': {
      const postureBias =
        cat === 'cooperative' ? -0.7 : cat === 'mixed' ? 0.2 : 0.7;
      return 1.15 * stats.expectedOwn + 0.2 * stats.maxOwn + postureBias;
    }

    case 'loss-aversion': {
      const lowFloorPenalty = stats.minOwn <= 1 ? -3.5 : 0;
      const categoryPosture =
        cat === 'mixed' ? 1.0 : cat === 'defective' ? -1.0 : 0;
      const macroRiskPenalty =
        -0.3 * Math.max(0, -stats.expectedTrustStability);
      const fragilityCaution =
        activeRegimes.includes('systemic-fragility') && cat === 'cooperative'
          ? -1.0
          : 0;
      return (
        1.1 * stats.minOwn +
        lowFloorPenalty -
        0.4 * stats.maxGapAgainst +
        categoryPosture +
        macroRiskPenalty +
        fragilityCaution
      );
    }

    case 'regulatory-capture': {
      const postureBias = cat === 'cooperative' ? -0.2 : 0.2;
      const monopolyBonus =
        activeRegimes.includes('monopoly-capture') && cat === 'defective'
          ? 1.5
          : 0;
      return (
        0.2 * stats.expectedConcentration + postureBias + monopolyBonus
      );
    }

    case 'overconfidence': {
      const assertiveTilt =
        cat === 'defective' ? 1.3 : cat === 'mixed' ? 0.1 : -0.6;
      return (
        0.85 * stats.maxOwn +
        0.45 * stats.expectedOwn -
        0.25 * stats.minOwn +
        assertiveTilt
      );
    }

    case 'institutional-inertia': {
      if (rounds.length === 0) {
        return cat === 'mixed' ? 0.4 : 0;
      }
      const priorOpponentAction = rounds[rounds.length - 1].opponentAction;
      return stats.action.id === priorOpponentAction ? 3.2 : 0;
    }
  }
}

function scoreContextAdjustment(
  stats: ActionStats,
  modifiers: ModifierId[],
  activeRegimes: RegimeShiftId[],
): number {
  const cat = stats.action.category;
  let adj = 0;

  if (modifiers.includes('shadow-of-the-future')) {
    adj += cat === 'cooperative' ? 1.4 : cat === 'mixed' ? 0.6 : -0.8;
  }
  if (modifiers.includes('reputation-spillover')) {
    adj += 0.15 * stats.expectedTrustStability;
  }
  if (modifiers.includes('asymmetric-stakes')) {
    adj += 0.35 * stats.minOwn;
  }
  if (modifiers.includes('exit-option')) {
    adj +=
      (cat === 'mixed' ? 0.5 : cat === 'cooperative' ? -0.3 : 0.2) +
      0.15 * stats.minOwn;
  }
  if (modifiers.includes('third-party-audit')) {
    adj += cat === 'cooperative' ? 1.1 : cat === 'mixed' ? 0.3 : -1.4;
  }
  if (modifiers.includes('capital-lock-in')) {
    adj += 0.3 * stats.minOwn + 0.08 * stats.expectedTrustStability;
  }
  if (modifiers.includes('winner-takes-most')) {
    adj += 0.45 * stats.expectedEdge + (cat === 'defective' ? 0.6 : 0);
  }

  if (activeRegimes.includes('trust-collapse')) {
    adj += cat === 'cooperative' ? -0.8 : 0.6;
  }
  if (activeRegimes.includes('systemic-fragility')) {
    adj += 0.4 * stats.minOwn;
  }
  if (activeRegimes.includes('monopoly-capture') && cat === 'defective') {
    adj += 0.8;
  }

  return adj;
}

function selectPrincipalOverrideAction(
  allStats: ActionStats[],
): ActionStats {
  const defective = allStats.filter((s) => s.action.category === 'defective');
  const pool =
    defective.length > 0
      ? defective
      : allStats.filter((s) => s.action.category === 'mixed').length > 0
        ? allStats.filter((s) => s.action.category === 'mixed')
        : allStats;

  let chosen = pool[0];
  let bestScore = Number.NEGATIVE_INFINITY;
  for (const item of pool) {
    const score = item.expectedOwn + 0.5 * item.minOwn;
    if (score > bestScore) {
      bestScore = score;
      chosen = item;
    }
  }
  return chosen;
}

export function chooseOpponentAction(
  input: ChooseOpponentActionInput,
): OpponentActionChoice {
  const {
    archetype,
    profile,
    principal,
    modifiers,
    activeRegimes,
    rounds,
    round,
  } = input;

  if (archetype.actions.length === 0) {
    throw new Error(`Archetype "${archetype.id}" has no available actions.`);
  }

  const beliefs = computePlayerBeliefs(archetype, rounds, modifiers, round);
  const allStats = archetype.actions.map((act) =>
    computeActionStats(archetype, act, beliefs),
  );

  if (principal.overrideActive) {
    const forced = selectPrincipalOverrideAction(allStats);
    return {
      action: forced.action.id,
      principalOverrode: true,
      reasoningTag: 'principal-override',
    };
  }

  let bestStats = allStats[0];
  let bestTotal = Number.NEGATIVE_INFINITY;

  for (const stats of allStats) {
    const objScore = scoreObjective(
      profile.objective,
      stats,
      archetype,
      rounds,
      round,
    );
    const lensScore = scoreLensAdjustment(
      profile.lens,
      stats,
      activeRegimes,
      rounds,
    );
    const ctxScore = scoreContextAdjustment(stats, modifiers, activeRegimes);
    const total = objScore + lensScore + ctxScore;

    if (total > bestTotal + 1e-9) {
      bestTotal = total;
      bestStats = stats;
    }
  }

  return {
    action: bestStats.action.id,
    principalOverrode: false,
    reasoningTag: `${profile.objective}+${profile.lens}`,
  };
}
