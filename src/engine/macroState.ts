import type {
  ActionId,
  ArchetypeId,
  MacroDelta,
  MacroGauges,
  PayoffPair,
  RegimeEvent,
  RegimeShiftId,
} from './types';

export interface RegimeMeta {
  id: RegimeShiftId;
  label: string;
  triggerLabel: string;
  effectSummary: string;
}

export interface MacroTransitionResult {
  macro: MacroGauges;
  activeRegimes: RegimeShiftId[];
  newlyTriggeredRegimes: RegimeShiftId[];
  events: RegimeEvent[];
}

export const REGIME_META: Record<RegimeShiftId, RegimeMeta> = {
  'trust-collapse': {
    id: 'trust-collapse',
    label: 'Trust Collapse',
    triggerLabel: 'Trust < 30',
    effectSummary:
      'Cooperative payoffs erode (-1, or -2 when unreciprocated in Stag Hunt) as counterparties price in bad faith.',
  },
  'systemic-fragility': {
    id: 'systemic-fragility',
    label: 'Systemic Fragility',
    triggerLabel: 'Stability < 30',
    effectSummary:
      'Macro instability applies -1 payoff drag (-2 on mutual defection in Public Goods) and -6 player mandate pressure per round.',
  },
  'monopoly-capture': {
    id: 'monopoly-capture',
    label: 'Monopoly Capture',
    triggerLabel: 'Concentration >= 75',
    effectSummary:
      'Concentrated incumbents extract +1 rent on unilateral defection while cooperative counterparties absorb -1 squeeze.',
  },
};

export function getRegimeMeta(id: RegimeShiftId): RegimeMeta {
  return REGIME_META[id];
}

export function clampGauge(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.max(0, Math.min(100, value));
}

export function evaluateRegimes(macro: MacroGauges): RegimeShiftId[] {
  const active: RegimeShiftId[] = [];
  if (macro.trust < 30) {
    active.push('trust-collapse');
  }
  if (macro.stability < 30) {
    active.push('systemic-fragility');
  }
  if (macro.concentration >= 75) {
    active.push('monopoly-capture');
  }
  return active;
}

export function applyMacroTransition(
  macro: MacroGauges,
  delta: MacroDelta,
  previousRegimes: RegimeShiftId[],
  round: number,
): MacroTransitionResult {
  const nextMacro: MacroGauges = {
    trust: clampGauge(macro.trust + delta.trust),
    stability: clampGauge(macro.stability + delta.stability),
    concentration: clampGauge(macro.concentration + delta.concentration),
  };

  const activeRegimes = evaluateRegimes(nextMacro);
  const newlyTriggeredRegimes = activeRegimes.filter(
    (regime) => !previousRegimes.includes(regime),
  );

  const events: RegimeEvent[] = newlyTriggeredRegimes.map((id) => {
    const meta = getRegimeMeta(id);
    return {
      id,
      label: meta.label,
      round,
      effectSummary: meta.effectSummary,
    };
  });

  return {
    macro: nextMacro,
    activeRegimes,
    newlyTriggeredRegimes,
    events,
  };
}

type CoarseCategory = 'cooperative' | 'mixed' | 'defective';

export function classifyActionId(actionId: ActionId): CoarseCategory {
  const normalized = actionId.trim().toLowerCase();
  if (
    normalized === 'fair-split' ||
    normalized === 'yield-dove' ||
    normalized === 'costly-signal' ||
    normalized === 'disciplined-bid'
  ) {
    return 'cooperative';
  }
  if (
    normalized === 'firm-offer' ||
    normalized === 'cheap-talk' ||
    normalized === 'market-bid'
  ) {
    return 'mixed';
  }
  if (
    normalized === 'hardball-ultimatum' ||
    normalized === 'escalate-hawk' ||
    normalized === 'bluff-conceal' ||
    normalized === 'overbid-blitz'
  ) {
    return 'defective';
  }
  if (
    normalized === 'm' ||
    normalized.includes('partial') ||
    normalized.includes('moderate') ||
    normalized.includes('hedge') ||
    normalized.includes('mixed') ||
    normalized.includes('half') ||
    normalized.includes('selective') ||
    normalized.includes('cautious') ||
    normalized.includes('medium') ||
    normalized.includes('mid')
  ) {
    return 'mixed';
  }
  if (
    normalized === 'd' ||
    normalized.includes('defect') ||
    normalized.includes('hare') ||
    normalized.includes('free-ride') ||
    normalized.includes('freeride') ||
    normalized.includes('withhold') ||
    normalized.includes('extract') ||
    normalized.includes('exploit') ||
    normalized.includes('undercut') ||
    normalized.includes('hoard') ||
    normalized.includes('shirk') ||
    normalized.includes('betray') ||
    normalized.includes('solo') ||
    normalized.includes('zero') ||
    normalized.includes('none')
  ) {
    return 'defective';
  }
  if (
    normalized === 'c' ||
    normalized.includes('cooperate') ||
    normalized.includes('coop') ||
    normalized.includes('stag') ||
    normalized.includes('full') ||
    normalized.includes('all') ||
    normalized.includes('high') ||
    normalized.includes('contribute') ||
    normalized.includes('invest') ||
    normalized.includes('share') ||
    normalized.includes('comply') ||
    normalized.includes('collaborate') ||
    normalized.includes('trust') ||
    normalized.includes('stabil')
  ) {
    return 'cooperative';
  }
  return 'mixed';
}

export function getRegimePayoffAdjustment(
  activeRegimes: RegimeShiftId[],
  playerAction: ActionId,
  opponentAction: ActionId,
  archetypeId: ArchetypeId,
): PayoffPair {
  if (activeRegimes.length === 0) {
    return { player: 0, opponent: 0 };
  }

  const playerCategory = classifyActionId(playerAction);
  const opponentCategory = classifyActionId(opponentAction);

  let playerAdj = 0;
  let opponentAdj = 0;

  for (const regime of activeRegimes) {
    if (regime === 'trust-collapse') {
      if (archetypeId === 'stag-hunt') {
        if (playerCategory === 'cooperative') {
          playerAdj += opponentCategory === 'cooperative' ? -1 : -2;
        }
        if (opponentCategory === 'cooperative') {
          opponentAdj += playerCategory === 'cooperative' ? -1 : -2;
        }
      } else {
        if (playerCategory === 'cooperative') {
          playerAdj -= 1;
        }
        if (opponentCategory === 'cooperative') {
          opponentAdj -= 1;
        }
      }
    } else if (regime === 'systemic-fragility') {
      if (
        archetypeId === 'public-goods' &&
        playerCategory === 'defective' &&
        opponentCategory === 'defective'
      ) {
        playerAdj -= 2;
        opponentAdj -= 2;
      } else {
        playerAdj -= 1;
        opponentAdj -= 1;
      }
    } else if (regime === 'monopoly-capture') {
      if (playerCategory === 'defective' && opponentCategory !== 'defective') {
        playerAdj += 1;
        opponentAdj -= archetypeId === 'stag-hunt' ? 0 : 1;
      } else if (opponentCategory === 'defective' && playerCategory !== 'defective') {
        opponentAdj += 1;
        playerAdj -= archetypeId === 'stag-hunt' ? 0 : 1;
      }
    }
  }

  return {
    player: playerAdj,
    opponent: opponentAdj,
  };
}
