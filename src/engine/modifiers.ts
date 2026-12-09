import { getArchetype, getPayoff } from './archetypes';
import type { Rng } from './prng';
import type {
  ActionId,
  ArchetypeActionMeta,
  ArchetypeDefinition,
  ArchetypeId,
  MacroDelta,
  MacroGauges,
  ModifierId,
  PayoffPair,
} from './types';

export interface ModifierDefinition {
  id: ModifierId;
  name: string;
  shortLabel: string;
  summary: string;
  mechanicalNote: string;
}

export interface ApplyModifierPayoffsParams {
  basePayoff?: PayoffPair;
  playerAction: ActionId;
  opponentAction: ActionId;
  archetype: ArchetypeDefinition | ArchetypeId;
  modifiers: readonly ModifierId[];
  round?: number;
  totalRounds?: number;
  macro?: MacroGauges;
  previousPlayerAction?: ActionId;
  previousOpponentAction?: ActionId;
}

export interface ApplyModifierMacroDeltaParams {
  baseDelta: MacroDelta;
  modifiers: readonly ModifierId[];
  playerAction?: ActionId;
  opponentAction?: ActionId;
  archetype?: ArchetypeDefinition | ArchetypeId;
  round?: number;
  totalRounds?: number;
  macro?: MacroGauges;
}

export interface ApplyModifierObservationParams {
  actualOpponentAction: ActionId;
  archetype: ArchetypeDefinition | ArchetypeId;
  modifiers: readonly ModifierId[];
  rng: Rng;
}

export interface ModifierObservationResult {
  observedOpponentAction: ActionId;
  signalNoisy: boolean;
}

export const NOISY_SIGNALS_FLIP_PROBABILITY = 0.25;
export const AUDITED_NOISY_SIGNALS_FLIP_PROBABILITY = 0.125;

const DEFAULT_MACRO: MacroGauges = {
  trust: 50,
  stability: 50,
  concentration: 50,
};

export const MODIFIER_DEFINITIONS: Record<ModifierId, ModifierDefinition> = {
  'noisy-signals': {
    id: 'noisy-signals',
    name: 'Noisy Signals',
    shortLabel: 'Noisy Signals',
    summary:
      'Imperfect monitoring obscures counterpart behaviour, inverting observed actions on a quarter of rounds.',
    mechanicalNote:
      '25% probability per round that the observed counterpart action differs from the true action.',
  },
  'asymmetric-stakes': {
    id: 'asymmetric-stakes',
    name: 'Asymmetric Stakes',
    shortLabel: 'Asymmetric Stakes',
    summary:
      'Skewed exposure gives the counterpart higher upside while compressing your margin and raising concentration.',
    mechanicalNote:
      'Player payoffs fall by 1 (minimum 0), positive counterpart payoffs rise by 2, and concentration gains +2.',
  },
  'reputation-spillover': {
    id: 'reputation-spillover',
    name: 'Reputation Spillover',
    shortLabel: 'Reputation Spillover',
    summary:
      'Actions echo beyond the table, amplifying macro trust and stability swings while rewarding or penalising standing.',
    mechanicalNote:
      'Macro trust swings scale by 1.5x and stability by 1.25x; defection loses 1 point and high trust rewards cooperation.',
  },
  'shadow-of-the-future': {
    id: 'shadow-of-the-future',
    name: 'Shadow of the Future',
    shortLabel: 'Shadow of the Future',
    summary:
      'Early rounds prize long-term cooperation, whereas the approaching final horizon weakens cooperative incentives.',
    mechanicalNote:
      'Early cooperative moves earn a continuation bonus; endgame rounds remove it and boost defection temptation.',
  },
  'exit-option': {
    id: 'exit-option',
    name: 'Exit Option',
    shortLabel: 'Exit Option',
    summary:
      'A credible walk-away option limits losses when the counterpart defects and dampens the resulting trust shock.',
    mechanicalNote:
      'Cooperative or mixed payoffs floor at 2 against defection, unilateral defection loses 1 point, and negative trust deltas soften by +2.',
  },
  'third-party-audit': {
    id: 'third-party-audit',
    name: 'Third-Party Audit',
    shortLabel: 'Third-Party Audit',
    summary:
      'Independent verification penalises defection, reinforces mutual cooperation, and cuts signal noise in half.',
    mechanicalNote:
      'Defective moves lose 1 payoff, mutual cooperation adds +2 trust and +1 stability, and noisy-signals flip rate halves to 12.5%.',
  },
  'capital-lock-in': {
    id: 'capital-lock-in',
    name: 'Capital Lock-In',
    shortLabel: 'Capital Lock-In',
    summary:
      'Sunk commitments reward staying the course from round two onwards while making strategic pivots costly.',
    mechanicalNote:
      'From round 2, repeating the prior action category adds +1 payoff while switching category costs -1 payoff.',
  },
  'winner-takes-most': {
    id: 'winner-takes-most',
    name: 'Winner-Takes-Most',
    shortLabel: 'Winner-Takes-Most',
    summary:
      'Scale advantages compound any decisive round lead into larger returns while accelerating market concentration.',
    mechanicalNote:
      'A payoff lead of 2 or more adds +2 to the leader and -1 to the trailer; decisive leads or unilateral defection add +3 concentration.',
  },
};

export const MODIFIER_LIST: ModifierDefinition[] = [
  MODIFIER_DEFINITIONS['noisy-signals'],
  MODIFIER_DEFINITIONS['asymmetric-stakes'],
  MODIFIER_DEFINITIONS['reputation-spillover'],
  MODIFIER_DEFINITIONS['shadow-of-the-future'],
  MODIFIER_DEFINITIONS['exit-option'],
  MODIFIER_DEFINITIONS['third-party-audit'],
  MODIFIER_DEFINITIONS['capital-lock-in'],
  MODIFIER_DEFINITIONS['winner-takes-most'],
];

function resolveArchetype(archetype: ArchetypeDefinition | ArchetypeId): ArchetypeDefinition {
  return typeof archetype === 'string' ? getArchetype(archetype) : archetype;
}

function getActionMeta(
  archetype: ArchetypeDefinition,
  actionId: ActionId,
  role: 'player' | 'opponent',
): ArchetypeActionMeta {
  const found = archetype.actions.find((action) => action.id === actionId);
  if (!found) {
    throw new Error(
      `Invalid ${role} action "${actionId}" for archetype "${archetype.id}"`,
    );
  }
  return found;
}

function normalizeZero(value: number): number {
  return value === 0 ? 0 : value;
}

function scaleSigned(value: number, factor: number): number {
  if (value === 0) {
    return 0;
  }
  const scaled = value * factor;
  const rounded = value > 0 ? Math.round(scaled) : -Math.round(-scaled);
  return normalizeZero(rounded);
}

function computeRemainingRatio(round: number, totalRounds: number): number {
  if (totalRounds <= 1) {
    return 0;
  }
  const ratio = (totalRounds - round) / (totalRounds - 1);
  return Math.max(0, Math.min(1, ratio));
}

/**
 * Applies active structural modifiers to a round's base payoff pair deterministically.
 */
export function applyModifierPayoffs(params: ApplyModifierPayoffsParams): PayoffPair {
  const archetypeDef = resolveArchetype(params.archetype);
  const playerMeta = getActionMeta(archetypeDef, params.playerAction, 'player');
  const opponentMeta = getActionMeta(archetypeDef, params.opponentAction, 'opponent');

  const base =
    params.basePayoff ??
    getPayoff(archetypeDef.id, params.playerAction, params.opponentAction);

  let player = base.player;
  let opponent = base.opponent;

  const active = new Set<ModifierId>(params.modifiers);
  const round = params.round ?? 1;
  const totalRounds = params.totalRounds ?? 10;
  const macro = params.macro ?? DEFAULT_MACRO;
  const remainingRatio = computeRemainingRatio(round, totalRounds);

  if (active.has('asymmetric-stakes')) {
    player = player > 0 ? player - 1 : 0;
    opponent = opponent > 0 ? opponent + 2 : 0;
  }

  if (active.has('reputation-spillover')) {
    if (playerMeta.category === 'defective') {
      player -= macro.trust < 40 ? 2 : 1;
    } else if (playerMeta.category === 'cooperative' && macro.trust >= 60) {
      player += 1;
    }

    if (opponentMeta.category === 'defective') {
      opponent -= macro.trust < 40 ? 2 : 1;
    } else if (opponentMeta.category === 'cooperative' && macro.trust >= 60) {
      opponent += 1;
    }
  }

  if (active.has('shadow-of-the-future')) {
    if (round < totalRounds) {
      if (
        playerMeta.category === 'cooperative' &&
        opponentMeta.category === 'cooperative'
      ) {
        const mutualBonus = remainingRatio >= 0.5 ? 2 : 1;
        player += mutualBonus;
        opponent += mutualBonus;
      } else if (remainingRatio >= 0.5) {
        if (playerMeta.category === 'cooperative') {
          player += 1;
        }
        if (opponentMeta.category === 'cooperative') {
          opponent += 1;
        }
      }
    } else {
      if (playerMeta.category === 'defective') {
        player += 1;
      }
      if (opponentMeta.category === 'defective') {
        opponent += 1;
      }
    }
  }

  if (active.has('exit-option')) {
    if (playerMeta.category !== 'defective' && opponentMeta.category === 'defective') {
      player = Math.max(player, 2);
      opponent -= 1;
    } else if (
      opponentMeta.category !== 'defective' &&
      playerMeta.category === 'defective'
    ) {
      opponent = Math.max(opponent, 2);
      player -= 1;
    }
  }

  if (active.has('third-party-audit')) {
    if (playerMeta.category === 'defective') {
      player -= 1;
    }
    if (opponentMeta.category === 'defective') {
      opponent -= 1;
    }
  }

  if (active.has('capital-lock-in') && round >= 2) {
    if (params.previousPlayerAction !== undefined) {
      const previousPlayerMeta = getActionMeta(
        archetypeDef,
        params.previousPlayerAction,
        'player',
      );
      player += previousPlayerMeta.category === playerMeta.category ? 1 : -1;
    }
    if (params.previousOpponentAction !== undefined) {
      const previousOpponentMeta = getActionMeta(
        archetypeDef,
        params.previousOpponentAction,
        'opponent',
      );
      opponent += previousOpponentMeta.category === opponentMeta.category ? 1 : -1;
    }
  }

  if (active.has('winner-takes-most')) {
    const lead = Math.max(0, player) - Math.max(0, opponent);
    if (lead >= 2) {
      player += 2;
      opponent -= 1;
    } else if (lead <= -2) {
      opponent += 2;
      player -= 1;
    }
  }

  return {
    player: normalizeZero(Math.max(0, player)),
    opponent: normalizeZero(Math.max(0, opponent)),
  };
}

/**
 * Applies active structural modifiers to a round's macro gauge deltas deterministically.
 */
export function applyModifierMacroDelta(params: ApplyModifierMacroDeltaParams): MacroDelta {
  let { trust, stability, concentration } = params.baseDelta;

  const active = new Set<ModifierId>(params.modifiers);
  const round = params.round ?? 1;
  const totalRounds = params.totalRounds ?? 10;
  const remainingRatio = computeRemainingRatio(round, totalRounds);

  const actionContext =
    params.archetype && params.playerAction && params.opponentAction
      ? (() => {
          const archetypeDef = resolveArchetype(params.archetype);
          const playerMeta = getActionMeta(archetypeDef, params.playerAction, 'player');
          const opponentMeta = getActionMeta(
            archetypeDef,
            params.opponentAction,
            'opponent',
          );
          const basePayoff = getPayoff(
            archetypeDef.id,
            params.playerAction,
            params.opponentAction,
          );
          return { playerMeta, opponentMeta, basePayoff };
        })()
      : null;

  if (active.has('asymmetric-stakes')) {
    trust -= 1;
    concentration += 2;
  }

  if (active.has('reputation-spillover')) {
    trust = scaleSigned(trust, 1.5);
    stability = scaleSigned(stability, 1.25);
  }

  if (active.has('shadow-of-the-future')) {
    if (remainingRatio >= 0.5 && trust > 0) {
      trust += 1;
      stability += 1;
    } else if (remainingRatio < 0.25 && trust < 0) {
      stability -= 2;
    }
  }

  if (active.has('exit-option')) {
    if (trust < 0) {
      trust = Math.min(0, trust + 2);
    }
  }

  if (active.has('third-party-audit') && actionContext) {
    if (
      actionContext.playerMeta.category === 'cooperative' &&
      actionContext.opponentMeta.category === 'cooperative'
    ) {
      trust += 2;
      stability += 1;
    }
  }

  if (active.has('winner-takes-most') && actionContext) {
    const hasPayoffLead =
      Math.abs(actionContext.basePayoff.player - actionContext.basePayoff.opponent) >= 2;
    const isUnilateralDefection =
      (actionContext.playerMeta.category === 'defective') !==
      (actionContext.opponentMeta.category === 'defective');
    if (hasPayoffLead || isUnilateralDefection) {
      concentration += 3;
    }
  }

  return {
    trust: normalizeZero(trust),
    stability: normalizeZero(stability),
    concentration: normalizeZero(concentration),
  };
}

/**
 * Resolves the observed counterpart action, flipping with 25% probability when noisy-signals is active
 * (or 12.5% when damped by third-party-audit).
 */
export function applyModifierObservation({
  actualOpponentAction,
  archetype,
  modifiers,
  rng,
}: ApplyModifierObservationParams): ModifierObservationResult {
  const archetypeDef = resolveArchetype(archetype);
  getActionMeta(archetypeDef, actualOpponentAction, 'opponent');

  if (!modifiers.includes('noisy-signals')) {
    return {
      observedOpponentAction: actualOpponentAction,
      signalNoisy: false,
    };
  }

  const flipProbability = modifiers.includes('third-party-audit')
    ? AUDITED_NOISY_SIGNALS_FLIP_PROBABILITY
    : NOISY_SIGNALS_FLIP_PROBABILITY;

  if (rng.next() >= flipProbability) {
    return {
      observedOpponentAction: actualOpponentAction,
      signalNoisy: false,
    };
  }

  const alternatives = archetypeDef.actions
    .map((action) => action.id)
    .filter((id) => id !== actualOpponentAction);

  if (alternatives.length === 0) {
    return {
      observedOpponentAction: actualOpponentAction,
      signalNoisy: false,
    };
  }

  return {
    observedOpponentAction: rng.pick(alternatives),
    signalNoisy: true,
  };
}
