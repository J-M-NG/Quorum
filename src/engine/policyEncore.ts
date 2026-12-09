import { getArchetype } from './archetypes';
import { buildPresetActionPlan } from './counterfactual';
import { resolveRoundStep } from './debriefPyramid';
import {
  type MacroProjectionOverrides,
  projectMacroTrajectory,
} from './macroProjection';
import { clampGauge, evaluateRegimes } from './macroState';
import type {
  ActionId,
  ArchetypeActionMeta,
  ArchetypeDefinition,
  MacroGauges,
  MandateState,
  ModifierId,
  OpponentPrincipalState,
  PolicyEncorePosture,
  PolicyEncoreResult,
  PolicyLeverDefinition,
  PolicyLeverId,
  RegimeShiftId,
  RoundRecord,
  RunConfig,
  RunState,
  UnintendedConsequence,
} from './types';

export const MAX_POLICY_LEVERS = 2;

export const POLICY_LEVERS: Record<PolicyLeverId, PolicyLeverDefinition> = {
  'mandatory-disclosure': {
    id: 'mandatory-disclosure',
    name: 'Mandatory transparency and audit',
    mechanismSummary:
      'Removes noisy signal distortion, activates third-party audit penalties on defection, and lifts long-run trust drift.',
    tradeoffHint:
      'Regulatory-capture or loss-averse counterparties, or paired defection levies, can trigger Goodhart compliance gaming.',
  },
  'defection-levy': {
    id: 'defection-levy',
    name: 'Pigouvian defection levy',
    mechanismSummary:
      'Deducts 2 payoff points (floored at 0) from every defective move and adds +1 macro stability on mutual cooperation.',
    tradeoffHint:
      'Quarterly-board, egoist, or opportunist counterparties, or brinkmanship and ultimatum games, can provoke Cobra arbitrage.',
  },
  'shared-escrow': {
    id: 'shared-escrow',
    name: 'Mutual escrow and performance bond',
    mechanismSummary:
      'Rewards mutual cooperation with +2 to both parties and transfers up to 2 points from a unilateral defector, while adding +4 concentration per round (+2 under a concentration cap).',
    tradeoffHint:
      'High concentration, winner-takes-most dynamics, or paired levies can turn mutual bonding into exclusive Club Capture.',
  },
  'mandate-horizon-extension': {
    id: 'mandate-horizon-extension',
    name: 'Long-term mandate and clawback reform',
    mechanismSummary:
      'Lowers the mandate floor to 25, lifts initial mandate by +6 (capped at 100), raises opponent principal tolerance by +15 (capped at 95), and enables shadow-of-the-future patience.',
    tradeoffHint:
      'Against institutional-inertia or overconfident counterparties, relaxed oversight can breed Accountability Drift.',
  },
  'concentration-cap': {
    id: 'concentration-cap',
    name: 'Structural antitrust and concentration cap',
    mechanismSummary:
      'Removes winner-takes-most scale amplification, pulls concentration down by 4 when above 55 or caps round gains, and caps long-run concentration at 64.',
    tradeoffHint:
      'In Stag Hunt and Public Goods games, compliance imposes a -1 Coordination Chill on mutual cooperation payoffs.',
  },
  'public-backstop': {
    id: 'public-backstop',
    name: 'Public insurance and walk-away backstop',
    mechanismSummary:
      'Activates exit-option protection against unilateral exploitation and cushions Systemic Fragility mandate drag by +4 when mandate is below 100.',
    tradeoffHint:
      'Against egoist, opportunist, or overconfident counterparties, downside insurance creates Moral Hazard (+3 concentration, -2 stability on defection).',
  },
};

export const POLICY_LEVER_LIST: PolicyLeverDefinition[] = [
  POLICY_LEVERS['mandatory-disclosure'],
  POLICY_LEVERS['defection-levy'],
  POLICY_LEVERS['shared-escrow'],
  POLICY_LEVERS['mandate-horizon-extension'],
  POLICY_LEVERS['concentration-cap'],
  POLICY_LEVERS['public-backstop'],
];

function validateSelectedLevers(selectedLevers: readonly PolicyLeverId[]): void {
  if (selectedLevers.length > MAX_POLICY_LEVERS) {
    throw new Error(
      `Cannot select more than ${MAX_POLICY_LEVERS} policy levers (received ${selectedLevers.length}).`,
    );
  }

  const seen = new Set<PolicyLeverId>();
  for (const lever of selectedLevers) {
    if (!POLICY_LEVERS[lever]) {
      throw new Error(`Unknown policy lever "${String(lever)}".`);
    }
    if (seen.has(lever)) {
      throw new Error(`Duplicate policy lever "${lever}" is not permitted.`);
    }
    seen.add(lever);
  }
}

function ensureModifier(modifiers: ModifierId[], id: ModifierId): ModifierId[] {
  return modifiers.includes(id) ? modifiers : [...modifiers, id];
}

function dropModifier(modifiers: ModifierId[], id: ModifierId): ModifierId[] {
  return modifiers.filter((item) => item !== id);
}

function buildReformedConfig(
  baseConfig: RunConfig,
  leverSet: ReadonlySet<PolicyLeverId>,
): RunConfig {
  let modifiers = [...baseConfig.modifiers];
  const initialMandate: MandateState = { ...baseConfig.initialMandate };
  const initialOpponentPrincipal: OpponentPrincipalState = {
    ...baseConfig.initialOpponentPrincipal,
  };

  if (leverSet.has('mandatory-disclosure')) {
    modifiers = dropModifier(modifiers, 'noisy-signals');
    modifiers = ensureModifier(modifiers, 'third-party-audit');
  }

  if (leverSet.has('mandate-horizon-extension')) {
    initialMandate.floor = 25;
    initialMandate.score = Math.min(100, initialMandate.score + 6);
    const nextThreshold = Math.min(
      95,
      initialOpponentPrincipal.pressureThreshold + 15,
    );
    initialOpponentPrincipal.pressureThreshold = nextThreshold;
    initialOpponentPrincipal.overrideActive =
      initialOpponentPrincipal.pressure >= nextThreshold;
    modifiers = ensureModifier(modifiers, 'shadow-of-the-future');
  }

  if (leverSet.has('concentration-cap')) {
    modifiers = dropModifier(modifiers, 'winner-takes-most');
  }

  if (leverSet.has('public-backstop')) {
    modifiers = ensureModifier(modifiers, 'exit-option');
  }

  return {
    ...baseConfig,
    modifiers,
    opponentProfile: { ...baseConfig.opponentProfile },
    initialMacro: { ...baseConfig.initialMacro },
    initialMandate,
    initialOpponentPrincipal,
  };
}

function getActionCategory(
  archetype: ArchetypeDefinition,
  actionId: ActionId,
): ArchetypeActionMeta['category'] {
  return archetype.actions.find((item) => item.id === actionId)?.category ?? 'mixed';
}

function isMoralHazardProfile(config: RunConfig): boolean {
  const { objective, lens } = config.opponentProfile;
  return (
    objective === 'egoist' ||
    objective === 'opportunist' ||
    lens === 'overconfidence'
  );
}

function evaluateUnintendedConsequences(params: {
  leverSet: ReadonlySet<PolicyLeverId>;
  reformedConfig: RunConfig;
  reformedMacro: MacroGauges;
}): UnintendedConsequence[] {
  const { leverSet, reformedConfig, reformedMacro } = params;
  const { objective, lens } = reformedConfig.opponentProfile;
  const archetypeId = reformedConfig.scenario.archetype;
  const consequences: UnintendedConsequence[] = [];

  if (
    leverSet.has('mandatory-disclosure') &&
    (lens === 'regulatory-capture' ||
      lens === 'loss-aversion' ||
      leverSet.has('defection-levy'))
  ) {
    const triggeredBy: PolicyLeverId[] = leverSet.has('defection-levy')
      ? ['mandatory-disclosure', 'defection-levy']
      : ['mandatory-disclosure'];
    consequences.push({
      id: 'goodhart-compliance',
      mechanism: "Goodhart's Law",
      severity:
        leverSet.has('defection-levy') &&
        (lens === 'regulatory-capture' || lens === 'loss-aversion')
          ? 'error'
          : 'warning',
      title: 'Metric-driven compliance gaming',
      explanation:
        'Once transparency metrics become the target of audit or levy enforcement, counterparties optimise observable filings rather than underlying restraint.',
      triggeredByLevers: triggeredBy,
    });
  }

  if (
    leverSet.has('defection-levy') &&
    (lens === 'quarterly-board' ||
      objective === 'egoist' ||
      objective === 'opportunist' ||
      archetypeId === 'hawk-dove' ||
      archetypeId === 'ultimatum')
  ) {
    consequences.push({
      id: 'cobra-arbitrage',
      mechanism: 'Cobra Effect',
      severity:
        objective === 'egoist' || objective === 'opportunist'
          ? 'error'
          : 'warning',
      title: 'Perverse levy arbitrage',
      explanation:
        'Flat defection penalties fail to deter assertive or high-stakes counterparties, who treat the levy as a predictable tariff while retaliating elsewhere.',
      triggeredByLevers: ['defection-levy'],
    });
  }

  if (
    leverSet.has('shared-escrow') &&
    (reformedMacro.concentration >= 55 ||
      reformedConfig.modifiers.includes('winner-takes-most') ||
      leverSet.has('defection-levy'))
  ) {
    const triggeredBy: PolicyLeverId[] = leverSet.has('defection-levy')
      ? ['shared-escrow', 'defection-levy']
      : ['shared-escrow'];
    consequences.push({
      id: 'club-capture',
      mechanism: 'Club Capture',
      severity: reformedMacro.concentration >= 65 ? 'error' : 'warning',
      title: 'Insiders consolidate through escrow barriers',
      explanation:
        'Bonding requirements reward incumbent reciprocity while locking smaller challengers out, accelerating market concentration.',
      triggeredByLevers: triggeredBy,
    });
  }

  if (
    leverSet.has('mandate-horizon-extension') &&
    (lens === 'institutional-inertia' || lens === 'overconfidence')
  ) {
    consequences.push({
      id: 'accountability-drift',
      mechanism: 'Accountability Drift',
      severity: 'warning',
      title: 'Extended horizon softens oversight discipline',
      explanation:
        'Lowering revocation floors and extending principal tolerance slows course correction when entrenched or overconfident counterparties drift.',
      triggeredByLevers: ['mandate-horizon-extension'],
    });
  }

  if (
    leverSet.has('concentration-cap') &&
    (archetypeId === 'stag-hunt' || archetypeId === 'public-goods')
  ) {
    consequences.push({
      id: 'coordination-chill',
      mechanism: 'Coordination Chill',
      severity: 'warning',
      title: 'Antitrust cap dampens joint investment',
      explanation:
        'Structural concentration limits create compliance friction on large-scale cooperation, trimming mutual surplus in coordination games.',
      triggeredByLevers: ['concentration-cap'],
    });
  }

  if (leverSet.has('public-backstop') && isMoralHazardProfile(reformedConfig)) {
    consequences.push({
      id: 'moral-hazard',
      mechanism: 'Moral Hazard',
      severity: 'error',
      title: 'Backstop insulates aggressive extraction',
      explanation:
        'Downside public insurance cushions systemic shock for cooperative desks while encouraging opportunistic counterparties to defect and capture share.',
      triggeredByLevers: ['public-backstop'],
    });
  }

  return consequences;
}

function buildProjectionOverrides(
  leverSet: ReadonlySet<PolicyLeverId>,
  moralHazardTriggered: boolean,
): MacroProjectionOverrides | undefined {
  if (leverSet.size === 0) {
    return undefined;
  }

  let coopPayoffShift = 0;
  let defectPayoffShift = 0;
  let trustDriftPerCycle = 0;
  let concentrationDriftPerCycle = 0;
  let concentrationCeiling: number | undefined;

  if (leverSet.has('mandatory-disclosure')) {
    trustDriftPerCycle += 0.5;
  }

  if (leverSet.has('defection-levy')) {
    defectPayoffShift -= 2;
  }

  if (leverSet.has('shared-escrow')) {
    coopPayoffShift += 1.5;
    concentrationDriftPerCycle += 0.6;
  }

  if (leverSet.has('mandate-horizon-extension')) {
    coopPayoffShift += 1;
    trustDriftPerCycle += 0.4;
  }

  if (leverSet.has('concentration-cap')) {
    concentrationCeiling = 64;
    concentrationDriftPerCycle -= 0.7;
  }

  if (leverSet.has('public-backstop')) {
    coopPayoffShift += 0.5;
    if (moralHazardTriggered) {
      concentrationDriftPerCycle += 0.4;
    }
  }

  return {
    coopPayoffShift,
    defectPayoffShift,
    trustDriftPerCycle,
    concentrationDriftPerCycle,
    concentrationCeiling,
  };
}

function formatSignedDelta(value: number): string {
  if (value > 0) {
    return `+${value}`;
  }
  return `${value}`;
}

function buildVerdict(params: {
  selectedLevers: PolicyLeverId[];
  posture: PolicyEncorePosture;
  baseline: PolicyEncoreResult['baseline'];
  reformed: PolicyEncoreResult['reformed'];
  unintendedConsequences: UnintendedConsequence[];
}): { headline: string; summary: string } {
  const {
    selectedLevers,
    posture,
    baseline,
    reformed,
    unintendedConsequences,
  } = params;

  const postureLabel =
    posture === 'cooperative' ? 'cooperative posture' : 'actual play';
  const deltaText = formatSignedDelta(reformed.deltaPlayerTotal);
  const leverNames =
    selectedLevers.length > 0
      ? selectedLevers.map((id) => POLICY_LEVERS[id].name).join(' and ')
      : 'no structural levers';

  let headline: string;
  if (selectedLevers.length === 0) {
    headline =
      posture === 'cooperative'
        ? 'No policy levers active: cooperative posture replay'
        : 'Baseline rules preserved with zero policy levers';
  } else if (!baseline.mandateHeld && reformed.mandateHeld) {
    headline =
      unintendedConsequences.length > 0
        ? 'Reform package rescues mandate despite policy side effects'
        : 'Reform package rescues mandate across the full horizon';
  } else if (baseline.mandateHeld && !reformed.mandateHeld) {
    headline = 'Reform package triggers mandate revocation under side-effect drag';
  } else if (unintendedConsequences.length > 0) {
    headline =
      reformed.projection.equilibriumLabel === 'Cooperative lock-in'
        ? 'Cooperative lock-in reached alongside unintended side effects'
        : 'Intervention reshapes trajectory with structural trade-offs';
  } else if (
    reformed.projection.equilibriumLabel === 'Cooperative lock-in' &&
    baseline.projection.equilibriumLabel !== 'Cooperative lock-in'
  ) {
    headline = 'Policy reform tips long-run equilibrium to cooperative lock-in';
  } else if (reformed.deltaPlayerTotal > 0) {
    headline = 'Policy reform lifts cumulative return without triggered side effects';
  } else {
    headline = 'Policy reform adjusts institutional incentives cleanly';
  }

  const mandateClause = reformed.mandateHeld
    ? `Mandate held at ${reformed.finalMandate}`
    : `Mandate was revoked in round ${reformed.revokedRound} at ${reformed.finalMandate}`;

  const equilibriumClause =
    reformed.projection.equilibriumLabel === baseline.projection.equilibriumLabel
      ? `Long-run trajectory remains in ${reformed.projection.equilibriumLabel}.`
      : `Long-run trajectory shifts from ${baseline.projection.equilibriumLabel} to ${reformed.projection.equilibriumLabel}.`;

  const consequenceClause =
    unintendedConsequences.length > 0
      ? `Triggered ${unintendedConsequences.length} unintended ${unintendedConsequences.length === 1 ? 'mechanism' : 'mechanisms'}: ${unintendedConsequences.map((c) => c.mechanism).join(', ')}.`
      : 'No unintended policy mechanisms triggered.';

  const summary = `Testing ${leverNames} under ${postureLabel} shifts cumulative player payoff from ${baseline.playerTotal} to ${reformed.playerTotal} (${deltaText}). ${mandateClause}. ${equilibriumClause} ${consequenceClause}`;

  return { headline, summary };
}

/**
 * Simulates an Act 4 Policy Encore intervention by applying up to two structural
 * policy levers across the original seeded run and projecting the 50-cycle macro path.
 */
export function simulatePolicyEncore(
  state: RunState,
  selectedLevers: PolicyLeverId[],
  posture: PolicyEncorePosture = 'actual',
): PolicyEncoreResult {
  validateSelectedLevers(selectedLevers);

  const leverSet = new Set<PolicyLeverId>(selectedLevers);
  const presetId = posture === 'cooperative' ? 'always-cooperative' : 'actual';
  const actionPlan = buildPresetActionPlan(state.config, state.rounds, presetId);

  const baselineProjection = projectMacroTrajectory({
    config: state.config,
    rounds: state.rounds,
    macro: state.macro,
  });

  const baseline: PolicyEncoreResult['baseline'] = {
    playerTotal: state.playerTotal,
    opponentTotal: state.opponentTotal,
    finalMandate: state.mandate.score,
    mandateHeld: !state.mandate.revoked,
    overrideCount: state.opponentPrincipal.overrideCount,
    finalRegimes: [...state.activeRegimes],
    projection: baselineProjection,
  };

  const reformedConfig = buildReformedConfig(state.config, leverSet);
  const archetype = getArchetype(reformedConfig.scenario.archetype);
  const moralHazardProfile = isMoralHazardProfile(reformedConfig);

  let macro: MacroGauges = { ...reformedConfig.initialMacro };
  let mandate: MandateState = { ...reformedConfig.initialMandate };
  let opponentPrincipal: OpponentPrincipalState = {
    ...reformedConfig.initialOpponentPrincipal,
  };
  let activeRegimes: RegimeShiftId[] = evaluateRegimes(macro);
  const rounds: RoundRecord[] = [];
  let playerTotal = 0;
  let opponentTotal = 0;

  const totalReplayRounds = Math.min(reformedConfig.totalRounds, actionPlan.length);

  for (let index = 0; index < totalReplayRounds; index += 1) {
    const round = index + 1;
    const playerAction = actionPlan[index];
    const step = resolveRoundStep({
      config: reformedConfig,
      round,
      playerAction,
      macro,
      mandate,
      opponentPrincipal,
      activeRegimes,
      rounds,
    });

    const playerCategory = getActionCategory(archetype, step.record.playerAction);
    const opponentCategory = getActionCategory(
      archetype,
      step.record.opponentAction,
    );
    const isMutualCoop =
      playerCategory === 'cooperative' && opponentCategory === 'cooperative';

    let playerPayoff = step.record.playerPayoff;
    let opponentPayoff = step.record.opponentPayoff;
    let nextMacro: MacroGauges = { ...step.macro };
    let nextMandate: MandateState = { ...step.mandate };

    if (leverSet.has('defection-levy')) {
      if (playerCategory === 'defective') {
        playerPayoff = Math.max(0, playerPayoff - 2);
      }
      if (opponentCategory === 'defective') {
        opponentPayoff = Math.max(0, opponentPayoff - 2);
      }
      if (isMutualCoop) {
        nextMacro.stability = clampGauge(nextMacro.stability + 1);
      }
    }

    if (leverSet.has('shared-escrow')) {
      if (isMutualCoop) {
        playerPayoff += 2;
        opponentPayoff += 2;
      } else if (
        playerCategory === 'defective' &&
        opponentCategory !== 'defective'
      ) {
        const transfer = Math.min(2, playerPayoff);
        playerPayoff -= transfer;
        opponentPayoff += transfer;
      } else if (
        opponentCategory === 'defective' &&
        playerCategory !== 'defective'
      ) {
        const transfer = Math.min(2, opponentPayoff);
        opponentPayoff -= transfer;
        playerPayoff += transfer;
      }
      const escrowConcAdd = leverSet.has('concentration-cap') ? 2 : 4;
      nextMacro.concentration = clampGauge(
        nextMacro.concentration + escrowConcAdd,
      );
    }

    if (leverSet.has('public-backstop')) {
      if (
        step.activeRegimes.includes('systemic-fragility') &&
        nextMandate.score < 100
      ) {
        const cushionedScore = Math.min(100, nextMandate.score + 4);
        const cushionApplied = cushionedScore - nextMandate.score;
        nextMandate = {
          ...nextMandate,
          score: cushionedScore,
          lastDelta: nextMandate.lastDelta + cushionApplied,
          lastReason:
            cushionApplied > 0 && nextMandate.lastReason.length > 0
              ? `${nextMandate.lastReason}; public-backstop relief (+${cushionApplied})`
              : nextMandate.lastReason,
        };
      }
      if (moralHazardProfile && opponentCategory === 'defective') {
        nextMacro.concentration = clampGauge(nextMacro.concentration + 3);
        nextMacro.stability = clampGauge(nextMacro.stability - 2);
      }
    }

    if (leverSet.has('concentration-cap')) {
      if (nextMacro.concentration > 55) {
        nextMacro.concentration = clampGauge(nextMacro.concentration - 4);
      } else if (nextMacro.concentration > macro.concentration + 1) {
        nextMacro.concentration = clampGauge(macro.concentration + 1);
      }

      if (
        isMutualCoop &&
        (archetype.id === 'stag-hunt' || archetype.id === 'public-goods')
      ) {
        playerPayoff = Math.max(0, playerPayoff - 1);
        opponentPayoff = Math.max(0, opponentPayoff - 1);
      }
    }

    const nextActiveRegimes =
      leverSet.size > 0 ? evaluateRegimes(nextMacro) : [...step.activeRegimes];
    const newlyTriggeredRegimes =
      leverSet.size > 0
        ? nextActiveRegimes.filter((regime) => !activeRegimes.includes(regime))
        : [...step.record.newlyTriggeredRegimes];

    const revoked = nextMandate.score < nextMandate.floor;
    nextMandate = {
      ...nextMandate,
      revoked,
      revokedRound: revoked ? round : null,
      lastDelta: nextMandate.score - step.record.mandateBefore,
    };

    const record: RoundRecord = {
      ...step.record,
      playerPayoff,
      opponentPayoff,
      mandateAfter: nextMandate.score,
      mandateDelta: nextMandate.lastDelta,
      mandateReason: nextMandate.lastReason,
      macroAfter: { ...nextMacro },
      activeRegimes: [...nextActiveRegimes],
      newlyTriggeredRegimes: [...newlyTriggeredRegimes],
    };

    rounds.push(record);
    playerTotal += record.playerPayoff;
    opponentTotal += record.opponentPayoff;
    macro = nextMacro;
    mandate = nextMandate;
    opponentPrincipal = step.opponentPrincipal;
    activeRegimes = nextActiveRegimes;

    if (mandate.revoked) {
      break;
    }
  }

  const unintendedConsequences = evaluateUnintendedConsequences({
    leverSet,
    reformedConfig,
    reformedMacro: macro,
  });

  const moralHazardTriggered = unintendedConsequences.some(
    (item) => item.id === 'moral-hazard',
  );
  const overrides = buildProjectionOverrides(leverSet, moralHazardTriggered);

  const reformedProjection = projectMacroTrajectory({
    config: reformedConfig,
    rounds,
    macro,
    overrides,
  });

  const reformed: PolicyEncoreResult['reformed'] = {
    rounds,
    playerTotal,
    opponentTotal,
    deltaPlayerTotal: playerTotal - baseline.playerTotal,
    finalMandate: mandate.score,
    mandateHeld: !mandate.revoked,
    revokedRound: mandate.revokedRound,
    overrideCount: opponentPrincipal.overrideCount,
    finalMacro: { ...macro },
    finalRegimes: [...activeRegimes],
    projection: reformedProjection,
  };

  const verdict = buildVerdict({
    selectedLevers: [...selectedLevers],
    posture,
    baseline,
    reformed,
    unintendedConsequences,
  });

  return {
    selectedLevers: [...selectedLevers],
    posture,
    verdictHeadline: verdict.headline,
    verdictSummary: verdict.summary,
    baseline,
    reformed,
    unintendedConsequences,
  };
}
