import type {
  ActionId,
  ArchetypeDefinition,
  MacroDelta,
  MacroGauges,
  MandateState,
  ModifierId,
  OpponentPrincipalState,
  RegimeShiftId,
} from './types';

export interface PlayerMandateStepInput {
  mandate: MandateState;
  playerPayoff: number;
  opponentPayoff: number;
  playerAction: ActionId;
  opponentAction: ActionId;
  archetype: ArchetypeDefinition;
  macroDelta: MacroDelta;
  activeRegimes: RegimeShiftId[];
  modifiers: ModifierId[];
  round: number;
}

export interface OpponentPrincipalStepInput {
  principal: OpponentPrincipalState;
  playerPayoff: number;
  opponentPayoff: number;
  macro: MacroGauges;
  activeRegimes: RegimeShiftId[];
  round: number;
}

function clamp0to100(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.max(0, Math.min(100, value));
}

function getActionCategory(
  archetype: ArchetypeDefinition,
  actionId: ActionId,
): 'cooperative' | 'mixed' | 'defective' {
  return archetype.actions.find((item) => item.id === actionId)?.category ?? 'mixed';
}

export function evaluatePlayerMandateStep(
  input: PlayerMandateStepInput,
): MandateState {
  const {
    mandate,
    playerPayoff,
    opponentPayoff,
    playerAction,
    opponentAction,
    archetype,
    macroDelta,
    activeRegimes,
    modifiers,
    round,
  } = input;

  const playerCategory = getActionCategory(archetype, playerAction);
  const opponentCategory = getActionCategory(archetype, opponentAction);
  const reasons: string[] = [];
  let delta = 0;

  if (mandate.principalBias === 'short-term-returns') {
    let biasDelta = 0;
    if (playerPayoff >= 6) {
      biasDelta = 6;
      reasons.push('strong near-term return (+6)');
    } else if (playerPayoff >= 4) {
      biasDelta = 3;
      reasons.push('solid near-term return (+3)');
    } else if (playerPayoff === 3) {
      biasDelta = 0;
      reasons.push('flat near-term return (0)');
    } else if (playerPayoff === 2) {
      biasDelta = -3;
      reasons.push('weak near-term return (-3)');
    } else {
      biasDelta = -6;
      reasons.push('poor near-term return (-6)');
    }

    if (
      playerCategory === 'cooperative' &&
      opponentCategory === 'defective' &&
      playerPayoff < opponentPayoff
    ) {
      biasDelta -= 2;
      reasons.push('unmatched concession (-2)');
    }
    delta += biasDelta;
  } else if (mandate.principalBias === 'stability-first') {
    let biasDelta = 0;
    if (macroDelta.stability > 0 && macroDelta.trust >= 0) {
      biasDelta = 5;
      reasons.push('stabilising macro stewardship (+5)');
    } else if (macroDelta.stability >= 0 && macroDelta.trust >= 0) {
      biasDelta = 2;
      reasons.push('steady systemic posture (+2)');
    } else if (macroDelta.stability < 0) {
      biasDelta = macroDelta.stability <= -5 ? -6 : -4;
      reasons.push(`stability erosion (${biasDelta})`);
    } else {
      biasDelta = -2;
      reasons.push('trust erosion (-2)');
    }

    if (playerPayoff <= 1) {
      biasDelta -= 2;
      reasons.push('severe operational loss (-2)');
    } else if (playerPayoff >= 4 && playerCategory !== 'defective') {
      biasDelta += 1;
      reasons.push('resilient cooperative yield (+1)');
    }
    delta += biasDelta;
  } else {
    const edge = playerPayoff - opponentPayoff;
    let biasDelta = 0;
    if (edge >= 2) {
      biasDelta = 6;
      reasons.push('relative share gain (+6)');
    } else if (edge >= 0 && playerPayoff >= 3) {
      biasDelta = 2;
      reasons.push('competitive parity held (+2)');
    } else if (edge === -1) {
      biasDelta = -2;
      reasons.push('minor share slippage (-2)');
    } else if (edge <= -2) {
      biasDelta = -6;
      reasons.push('material share loss (-6)');
    } else {
      biasDelta = -2;
      reasons.push('low-output stalemate (-2)');
    }

    if (macroDelta.concentration > 0) {
      biasDelta += 2;
      reasons.push('concentration expansion (+2)');
    } else if (macroDelta.concentration < 0) {
      biasDelta -= 1;
      reasons.push('concentration dilution (-1)');
    }
    delta += biasDelta;
  }

  const unilateralExploitation = playerPayoff <= 1 && opponentPayoff >= 6;
  if (unilateralExploitation) {
    delta -= 8;
    reasons.push('unilateral exploitation drag (-8)');
  }

  if (modifiers.includes('asymmetric-stakes')) {
    if (delta < 0 || playerPayoff < opponentPayoff) {
      delta -= 2;
      reasons.push('asymmetric-stakes downside drag (-2)');
    } else if (playerPayoff >= 6) {
      delta += 1;
      reasons.push('asymmetric-stakes upside (+1)');
    }
  }

  if (modifiers.includes('shadow-of-the-future')) {
    if (macroDelta.trust > 0 && playerCategory !== 'defective') {
      delta += 2;
      reasons.push('shadow-of-the-future patience (+2)');
    } else if (macroDelta.trust <= -5) {
      delta -= 2;
      reasons.push('shadow-of-the-future trust penalty (-2)');
    }
  }

  if (modifiers.includes('reputation-spillover') && macroDelta.trust <= -5) {
    delta -= 1;
    reasons.push('reputation spillover (-1)');
  }

  if (modifiers.includes('exit-option') && unilateralExploitation) {
    delta += 4;
    reasons.push('exit-option walk-away relief (+4)');
  }

  if (modifiers.includes('third-party-audit')) {
    if (playerCategory === 'defective') {
      delta -= 2;
      reasons.push('third-party audit compliance penalty (-2)');
    } else if (playerCategory === 'cooperative') {
      delta += 1;
      reasons.push('third-party audit verification credit (+1)');
    }
  }

  if (modifiers.includes('capital-lock-in')) {
    if (playerPayoff >= 4) {
      delta += 1;
      reasons.push('capital lock-in stability credit (+1)');
    } else if (playerPayoff <= 1) {
      delta -= 1;
      reasons.push('capital lock-in stranded-asset drag (-1)');
    }
  }

  if (modifiers.includes('winner-takes-most')) {
    if (opponentPayoff - playerPayoff >= 2) {
      delta -= 2;
      reasons.push('winner-takes-most trailing drag (-2)');
    } else if (playerPayoff - opponentPayoff >= 2) {
      delta += 2;
      reasons.push('winner-takes-most lead credit (+2)');
    }
  }

  if (activeRegimes.includes('systemic-fragility')) {
    delta -= 6;
    reasons.push('systemic-fragility drag (-6)');
  }

  const nextScore = clamp0to100(mandate.score + delta);
  const actualDelta = nextScore - mandate.score;
  const newlyRevoked = !mandate.revoked && nextScore < mandate.floor;
  const revoked = mandate.revoked || newlyRevoked;
  const revokedRound = mandate.revoked
    ? mandate.revokedRound
    : newlyRevoked
      ? round
      : null;

  return {
    ...mandate,
    score: nextScore,
    revoked,
    revokedRound,
    lastDelta: actualDelta,
    lastReason: reasons.join('; '),
  };
}

export function evaluateOpponentPrincipalStep(
  input: OpponentPrincipalStepInput,
): OpponentPrincipalState {
  const {
    principal,
    playerPayoff,
    opponentPayoff,
    macro,
    activeRegimes,
    round,
  } = input;

  let pressureDelta = 0;

  if (opponentPayoff <= 1) {
    pressureDelta += 16;
  } else if (opponentPayoff <= 2) {
    pressureDelta += 9;
  } else if (opponentPayoff === 3) {
    pressureDelta += 2;
  } else if (opponentPayoff >= 6) {
    pressureDelta -= 10;
  } else {
    pressureDelta -= 4;
  }

  const deficit = playerPayoff - opponentPayoff;
  if (deficit >= 3) {
    pressureDelta += 8;
  } else if (deficit > 0) {
    pressureDelta += 3;
  }

  if (activeRegimes.includes('systemic-fragility')) {
    pressureDelta += 6;
  }
  if (activeRegimes.includes('trust-collapse')) {
    pressureDelta += 5;
  }
  if (activeRegimes.includes('monopoly-capture') && deficit > 0) {
    pressureDelta += 4;
  }

  if (macro.stability < 40 && !activeRegimes.includes('systemic-fragility')) {
    pressureDelta += 3;
  } else if (macro.trust >= 70 && macro.stability >= 70 && opponentPayoff >= 4) {
    pressureDelta -= 3;
  }

  if (round >= 6 && opponentPayoff < 4) {
    pressureDelta += 2;
  }

  const nextPressure = clamp0to100(principal.pressure + pressureDelta);
  const overrideActive = nextPressure >= principal.pressureThreshold;

  return {
    ...principal,
    pressure: nextPressure,
    overrideActive,
    overrideCount: principal.overrideCount,
  };
}
