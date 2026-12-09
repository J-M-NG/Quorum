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

const ULTIMATUM: ArchetypeDefinition = {
  id: 'ultimatum',
  name: 'Ultimatum Bargaining',
  summary:
    'Balanced terms preserve joint surplus, whereas aggressive ultimatums squeeze concessions at the risk of mutual breakdown when countered.',
  actions: [
    { id: 'fair-split', category: 'cooperative', defaultLabel: 'Fair Split' },
    { id: 'firm-offer', category: 'mixed', defaultLabel: 'Firm Offer' },
    {
      id: 'hardball-ultimatum',
      category: 'defective',
      defaultLabel: 'Hardball Ultimatum',
    },
  ],
  payoffMatrix: {
    'fair-split': {
      'fair-split': { player: 5, opponent: 5 },
      'firm-offer': { player: 3, opponent: 6 },
      'hardball-ultimatum': { player: 2, opponent: 7 },
    },
    'firm-offer': {
      'fair-split': { player: 6, opponent: 3 },
      'firm-offer': { player: 4, opponent: 4 },
      'hardball-ultimatum': { player: 1, opponent: 1 },
    },
    'hardball-ultimatum': {
      'fair-split': { player: 7, opponent: 2 },
      'firm-offer': { player: 1, opponent: 1 },
      'hardball-ultimatum': { player: 0, opponent: 0 },
    },
  },
  macroImpact(playerAction: ActionId, opponentAction: ActionId): MacroDelta {
    assertValidAction(this, playerAction, 'player');
    assertValidAction(this, opponentAction, 'opponent');

    if (playerAction === 'fair-split' && opponentAction === 'fair-split') {
      return { trust: 7, stability: 5, concentration: -2 };
    }
    if (
      (playerAction === 'fair-split' && opponentAction === 'firm-offer') ||
      (playerAction === 'firm-offer' && opponentAction === 'fair-split')
    ) {
      return { trust: 1, stability: 1, concentration: 2 };
    }
    if (playerAction === 'firm-offer' && opponentAction === 'firm-offer') {
      return { trust: -2, stability: -1, concentration: 2 };
    }
    if (
      (playerAction === 'hardball-ultimatum' && opponentAction === 'fair-split') ||
      (playerAction === 'fair-split' && opponentAction === 'hardball-ultimatum')
    ) {
      return { trust: -7, stability: -3, concentration: 6 };
    }
    return { trust: -10, stability: -8, concentration: 4 };
  },
};

const HAWK_DOVE: ArchetypeDefinition = {
  id: 'hawk-dove',
  name: 'Hawk-Dove Brinkmanship',
  summary:
    'Mutual restraint averts collision and preserves standing, while unilateral escalation claims the field at the risk of a ruinous crash.',
  actions: [
    { id: 'yield-dove', category: 'cooperative', defaultLabel: 'Yield Dove' },
    { id: 'escalate-hawk', category: 'defective', defaultLabel: 'Escalate Hawk' },
  ],
  payoffMatrix: {
    'yield-dove': {
      'yield-dove': { player: 4, opponent: 4 },
      'escalate-hawk': { player: 1, opponent: 7 },
    },
    'escalate-hawk': {
      'yield-dove': { player: 7, opponent: 1 },
      'escalate-hawk': { player: 0, opponent: 0 },
    },
  },
  macroImpact(playerAction: ActionId, opponentAction: ActionId): MacroDelta {
    assertValidAction(this, playerAction, 'player');
    assertValidAction(this, opponentAction, 'opponent');

    if (playerAction === 'yield-dove' && opponentAction === 'yield-dove') {
      return { trust: 5, stability: 5, concentration: -2 };
    }
    if (playerAction === 'escalate-hawk' && opponentAction === 'escalate-hawk') {
      return { trust: -12, stability: -11, concentration: 3 };
    }
    return { trust: -5, stability: -3, concentration: 6 };
  },
};

const SIGNALLING: ArchetypeDefinition = {
  id: 'signalling',
  name: 'Costly Signalling',
  summary:
    'Verifiable commitments build durable trust and expose bluffs, whereas unbacked talk invites exploitation and mutual deception erodes credibility.',
  actions: [
    { id: 'costly-signal', category: 'cooperative', defaultLabel: 'Costly Signal' },
    { id: 'cheap-talk', category: 'mixed', defaultLabel: 'Cheap Talk' },
    { id: 'bluff-conceal', category: 'defective', defaultLabel: 'Bluff Conceal' },
  ],
  payoffMatrix: {
    'costly-signal': {
      'costly-signal': { player: 5, opponent: 5 },
      'cheap-talk': { player: 4, opponent: 4 },
      'bluff-conceal': { player: 3, opponent: 2 },
    },
    'cheap-talk': {
      'costly-signal': { player: 4, opponent: 4 },
      'cheap-talk': { player: 3, opponent: 3 },
      'bluff-conceal': { player: 1, opponent: 7 },
    },
    'bluff-conceal': {
      'costly-signal': { player: 2, opponent: 3 },
      'cheap-talk': { player: 7, opponent: 1 },
      'bluff-conceal': { player: 1, opponent: 1 },
    },
  },
  macroImpact(playerAction: ActionId, opponentAction: ActionId): MacroDelta {
    assertValidAction(this, playerAction, 'player');
    assertValidAction(this, opponentAction, 'opponent');

    if (playerAction === 'costly-signal' && opponentAction === 'costly-signal') {
      return { trust: 8, stability: 6, concentration: -3 };
    }
    if (
      (playerAction === 'costly-signal' && opponentAction === 'cheap-talk') ||
      (playerAction === 'cheap-talk' && opponentAction === 'costly-signal')
    ) {
      return { trust: 4, stability: 3, concentration: -1 };
    }
    if (
      (playerAction === 'costly-signal' && opponentAction === 'bluff-conceal') ||
      (playerAction === 'bluff-conceal' && opponentAction === 'costly-signal')
    ) {
      return { trust: -2, stability: -1, concentration: 2 };
    }
    if (playerAction === 'cheap-talk' && opponentAction === 'cheap-talk') {
      return { trust: -1, stability: -1, concentration: 1 };
    }
    if (
      (playerAction === 'cheap-talk' && opponentAction === 'bluff-conceal') ||
      (playerAction === 'bluff-conceal' && opponentAction === 'cheap-talk')
    ) {
      return { trust: -8, stability: -5, concentration: 5 };
    }
    return { trust: -10, stability: -8, concentration: 5 };
  },
};

const SEALED_BID_AUCTION: ArchetypeDefinition = {
  id: 'sealed-bid-auction',
  name: 'Sealed-Bid Auction',
  summary:
    "Disciplined bidding preserves healthy margins and market balance, whereas aggressive overbidding seizes share while risking a mutual winner's curse.",
  actions: [
    {
      id: 'disciplined-bid',
      category: 'cooperative',
      defaultLabel: 'Disciplined Bid',
    },
    { id: 'market-bid', category: 'mixed', defaultLabel: 'Market Bid' },
    { id: 'overbid-blitz', category: 'defective', defaultLabel: 'Overbid Blitz' },
  ],
  payoffMatrix: {
    'disciplined-bid': {
      'disciplined-bid': { player: 5, opponent: 5 },
      'market-bid': { player: 3, opponent: 6 },
      'overbid-blitz': { player: 1, opponent: 6 },
    },
    'market-bid': {
      'disciplined-bid': { player: 6, opponent: 3 },
      'market-bid': { player: 4, opponent: 4 },
      'overbid-blitz': { player: 2, opponent: 5 },
    },
    'overbid-blitz': {
      'disciplined-bid': { player: 6, opponent: 1 },
      'market-bid': { player: 5, opponent: 2 },
      'overbid-blitz': { player: 1, opponent: 1 },
    },
  },
  macroImpact(playerAction: ActionId, opponentAction: ActionId): MacroDelta {
    assertValidAction(this, playerAction, 'player');
    assertValidAction(this, opponentAction, 'opponent');

    if (playerAction === 'disciplined-bid' && opponentAction === 'disciplined-bid') {
      return { trust: 6, stability: 6, concentration: -2 };
    }
    if (
      (playerAction === 'disciplined-bid' && opponentAction === 'market-bid') ||
      (playerAction === 'market-bid' && opponentAction === 'disciplined-bid')
    ) {
      return { trust: 2, stability: 2, concentration: 1 };
    }
    if (playerAction === 'market-bid' && opponentAction === 'market-bid') {
      return { trust: 0, stability: 0, concentration: 2 };
    }
    if (playerAction === 'overbid-blitz' && opponentAction === 'overbid-blitz') {
      return { trust: -9, stability: -10, concentration: 5 };
    }
    return { trust: -6, stability: -5, concentration: 6 };
  },
};

export const ARCHETYPES: Record<ArchetypeId, ArchetypeDefinition> = {
  'prisoners-dilemma': PRISONERS_DILEMMA,
  'stag-hunt': STAG_HUNT,
  'public-goods': PUBLIC_GOODS,
  ultimatum: ULTIMATUM,
  'hawk-dove': HAWK_DOVE,
  signalling: SIGNALLING,
  'sealed-bid-auction': SEALED_BID_AUCTION,
};

export const ARCHETYPE_LIST: ArchetypeDefinition[] = [
  PRISONERS_DILEMMA,
  STAG_HUNT,
  PUBLIC_GOODS,
  ULTIMATUM,
  HAWK_DOVE,
  SIGNALLING,
  SEALED_BID_AUCTION,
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
