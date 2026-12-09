import type {
  ActionId,
  ArchetypeDefinition,
  ArchetypeId,
  MacroDelta,
  PayoffPair,
} from './types';

function assertValidAction(
  archetype: ArchetypeDefinition,
  actionId: ActionId,
  role: 'player' | 'opponent',
): void {
  if (!archetype.actions.some((action) => action.id === actionId)) {
    throw new Error(
      `Invalid ${role} action "${actionId}" for archetype "${archetype.id}"`,
    );
  }
}

const PRISONERS_DILEMMA: ArchetypeDefinition = {
  id: 'prisoners-dilemma',
  name: "Prisoner's Dilemma",
  summary:
    'Mutual cooperation yields a strong shared outcome, yet unilateral defection tempts each actor while mutual defection traps both in stagnation.',
  actions: [
    { id: 'cooperate', category: 'cooperative', defaultLabel: 'Cooperate' },
    { id: 'defect', category: 'defective', defaultLabel: 'Defect' },
  ],
  payoffMatrix: {
    cooperate: {
      cooperate: { player: 4, opponent: 4 },
      defect: { player: 0, opponent: 6 },
    },
    defect: {
      cooperate: { player: 6, opponent: 0 },
      defect: { player: 2, opponent: 2 },
    },
  },
  macroImpact(playerAction: ActionId, opponentAction: ActionId): MacroDelta {
    assertValidAction(this, playerAction, 'player');
    assertValidAction(this, opponentAction, 'opponent');

    if (playerAction === 'cooperate' && opponentAction === 'cooperate') {
      return { trust: 6, stability: 4, concentration: -2 };
    }
    if (playerAction === 'defect' && opponentAction === 'defect') {
      return { trust: -10, stability: -8, concentration: 4 };
    }
    return { trust: -8, stability: -4, concentration: 5 };
  },
};

const STAG_HUNT: ArchetypeDefinition = {
  id: 'stag-hunt',
  name: 'Stag Hunt',
  summary:
    'Coordinated commitment produces the highest joint return, whereas safety-seeking defection protects against partner abandonment at lower reward.',
  actions: [
    { id: 'hunt-stag', category: 'cooperative', defaultLabel: 'Hunt Stag' },
    { id: 'hunt-hare', category: 'defective', defaultLabel: 'Hunt Hare' },
  ],
  payoffMatrix: {
    'hunt-stag': {
      'hunt-stag': { player: 6, opponent: 6 },
      'hunt-hare': { player: 0, opponent: 4 },
    },
    'hunt-hare': {
      'hunt-stag': { player: 4, opponent: 0 },
      'hunt-hare': { player: 3, opponent: 3 },
    },
  },
  macroImpact(playerAction: ActionId, opponentAction: ActionId): MacroDelta {
    assertValidAction(this, playerAction, 'player');
    assertValidAction(this, opponentAction, 'opponent');

    if (playerAction === 'hunt-stag' && opponentAction === 'hunt-stag') {
      return { trust: 8, stability: 6, concentration: -3 };
    }
    if (playerAction === 'hunt-hare' && opponentAction === 'hunt-hare') {
      return { trust: -3, stability: -2, concentration: 2 };
    }
    return { trust: -7, stability: -4, concentration: 3 };
  },
};

const PUBLIC_GOODS: ArchetypeDefinition = {
  id: 'public-goods',
  name: 'Public Goods',
  summary:
    'Full contribution builds shared capacity for everyone, while partial or zero contribution extracts private gain at the cost of collective erosion.',
  actions: [
    { id: 'contribute-full', category: 'cooperative', defaultLabel: 'Contribute Full' },
    { id: 'contribute-half', category: 'mixed', defaultLabel: 'Contribute Half' },
    { id: 'free-ride', category: 'defective', defaultLabel: 'Free Ride' },
  ],
  payoffMatrix: {
    'contribute-full': {
      'contribute-full': { player: 6, opponent: 6 },
      'contribute-half': { player: 4, opponent: 6 },
      'free-ride': { player: 1, opponent: 8 },
    },
    'contribute-half': {
      'contribute-full': { player: 6, opponent: 4 },
      'contribute-half': { player: 4, opponent: 4 },
      'free-ride': { player: 2, opponent: 6 },
    },
    'free-ride': {
      'contribute-full': { player: 8, opponent: 1 },
      'contribute-half': { player: 6, opponent: 2 },
      'free-ride': { player: 2, opponent: 2 },
    },
  },
  macroImpact(playerAction: ActionId, opponentAction: ActionId): MacroDelta {
    assertValidAction(this, playerAction, 'player');
    assertValidAction(this, opponentAction, 'opponent');

    if (playerAction === 'contribute-full' && opponentAction === 'contribute-full') {
      return { trust: 8, stability: 6, concentration: -4 };
    }
    if (
      (playerAction === 'contribute-full' && opponentAction === 'contribute-half') ||
      (playerAction === 'contribute-half' && opponentAction === 'contribute-full')
    ) {
      return { trust: 4, stability: 3, concentration: -1 };
    }
    if (playerAction === 'contribute-half' && opponentAction === 'contribute-half') {
      return { trust: 1, stability: 1, concentration: 0 };
    }
    if (playerAction === 'free-ride' && opponentAction === 'free-ride') {
      return { trust: -11, stability: -9, concentration: 7 };
    }
    return { trust: -7, stability: -5, concentration: 4 };
  },
};

export const ARCHETYPES: Record<ArchetypeId, ArchetypeDefinition> = {
  'prisoners-dilemma': PRISONERS_DILEMMA,
  'stag-hunt': STAG_HUNT,
  'public-goods': PUBLIC_GOODS,
};

export const ARCHETYPE_LIST: ArchetypeDefinition[] = [
  PRISONERS_DILEMMA,
  STAG_HUNT,
  PUBLIC_GOODS,
];

/**
 * Returns the archetype definition for a given ArchetypeId.
 */
export function getArchetype(id: ArchetypeId): ArchetypeDefinition {
  const archetype = ARCHETYPES[id];
  if (!archetype) {
    throw new Error(`Unknown archetype id: "${String(id)}"`);
  }
  return archetype;
}

/**
 * Looks up the base PayoffPair for a player and opponent action pair.
 */
export function getPayoff(
  archetypeId: ArchetypeId,
  playerAction: ActionId,
  opponentAction: ActionId,
): PayoffPair {
  const archetype = getArchetype(archetypeId);
  assertValidAction(archetype, playerAction, 'player');
  assertValidAction(archetype, opponentAction, 'opponent');

  const cell = archetype.payoffMatrix[playerAction]?.[opponentAction];
  if (!cell) {
    throw new Error(
      `Missing payoff cell (${playerAction}, ${opponentAction}) for archetype "${archetypeId}"`,
    );
  }
  return { player: cell.player, opponent: cell.opponent };
}

/**
 * Returns the player payoff at the joint-surplus Pareto-optimal outcome
 * (maximising player + opponent payoff, breaking ties by highest player payoff).
 */
export function getParetoOptimalPlayerPayoff(archetypeId: ArchetypeId): number {
  const archetype = getArchetype(archetypeId);
  let bestJointTotal = -Infinity;
  let bestPlayerPayoff = -Infinity;

  for (const playerAction of archetype.actions) {
    for (const opponentAction of archetype.actions) {
      const pair = getPayoff(archetypeId, playerAction.id, opponentAction.id);
      const jointTotal = pair.player + pair.opponent;
      if (
        jointTotal > bestJointTotal ||
        (jointTotal === bestJointTotal && pair.player > bestPlayerPayoff)
      ) {
        bestJointTotal = jointTotal;
        bestPlayerPayoff = pair.player;
      }
    }
  }

  return bestPlayerPayoff;
}

/**
 * Returns the median player payoff across all cells in the archetype's payoff matrix.
 */
export function getMedianActionPayoff(archetypeId: ArchetypeId): number {
  const archetype = getArchetype(archetypeId);
  const payoffs: number[] = [];

  for (const playerAction of archetype.actions) {
    for (const opponentAction of archetype.actions) {
      payoffs.push(getPayoff(archetypeId, playerAction.id, opponentAction.id).player);
    }
  }

  payoffs.sort((a, b) => a - b);
  const middle = Math.floor(payoffs.length / 2);
  if (payoffs.length % 2 === 1) {
    return payoffs[middle];
  }
  return (payoffs[middle - 1] + payoffs[middle]) / 2;
}
