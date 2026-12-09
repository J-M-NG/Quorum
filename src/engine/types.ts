export type DomainId = 'corporate' | 'policy' | 'frontier';

export type ArchetypeId =
  | 'prisoners-dilemma'
  | 'stag-hunt'
  | 'public-goods'
  | 'ultimatum'
  | 'hawk-dove'
  | 'signalling'
  | 'sealed-bid-auction';

export type ActionId = string;

export type ObjectiveId =
  | 'utilitarian'
  | 'realist'
  | 'deontologist'
  | 'reciprocator'
  | 'rawlsian'
  | 'egoist'
  | 'virtue-steward'
  | 'opportunist';

export type LensId =
  | 'quarterly-board'
  | 'loss-aversion'
  | 'regulatory-capture'
  | 'overconfidence'
  | 'institutional-inertia';

export type ModifierId =
  | 'noisy-signals'
  | 'asymmetric-stakes'
  | 'reputation-spillover'
  | 'shadow-of-the-future'
  | 'exit-option'
  | 'third-party-audit'
  | 'capital-lock-in'
  | 'winner-takes-most';

export type DiligenceKind = 'filings-check' | 'channel-check' | 'regulatory-sounding';

export type RegimeShiftId = 'trust-collapse' | 'systemic-fragility' | 'monopoly-capture';

export type PrincipalBias = 'short-term-returns' | 'stability-first' | 'market-share';

export type ConfidenceLevel = 50 | 75 | 90;

export interface PayoffPair {
  player: number;
  opponent: number;
}

export interface ArchetypeActionMeta {
  id: ActionId;
  category: 'cooperative' | 'mixed' | 'defective';
  defaultLabel: string;
}

export interface MacroGauges {
  trust: number;
  stability: number;
  concentration: number;
}

export interface MacroDelta {
  trust: number;
  stability: number;
  concentration: number;
}

export interface ArchetypeDefinition {
  id: ArchetypeId;
  name: string;
  summary: string;
  actions: ArchetypeActionMeta[];
  payoffMatrix: Record<ActionId, Record<ActionId, PayoffPair>>;
  macroImpact: (playerAction: ActionId, opponentAction: ActionId) => MacroDelta;
}

export interface RegimeEvent {
  id: RegimeShiftId;
  label: string;
  round: number;
  effectSummary: string;
}

export interface MandateState {
  score: number;
  floor: number;
  principalLabel: string;
  principalBias: PrincipalBias;
  revoked: boolean;
  revokedRound: number | null;
  lastDelta: number;
  lastReason: string;
}

export interface OpponentPrincipalState {
  pressure: number;
  pressureThreshold: number;
  principalLabel: string;
  overrideActive: boolean;
  overrideCount: number;
}

export interface OpponentProfile {
  objective: ObjectiveId;
  lens: LensId;
  initialPressure: number;
  pressureThreshold: number;
}

export interface DiligenceFinding {
  kind: DiligenceKind;
  roundUsed: number;
  headline: string;
  evidence: string;
  eliminatedObjectives?: ObjectiveId[];
  implicatedLens?: LensId;
  regimeHint?: string;
}

export interface DiligenceState {
  tokensRemaining: number;
  maxTokens: number;
  usedKinds: DiligenceKind[];
  findings: DiligenceFinding[];
}

export interface MidRunHypothesis {
  submittedAfterRound: number;
  suspectedObjective: ObjectiveId;
  suspectedLens: LensId;
  predictedNextMove: ActionId;
  confidence: ConfidenceLevel;
}

export interface CalibrationResult {
  totalScore: number;
  objectiveCorrect: boolean;
  lensCorrect: boolean;
  predictionCorrect: boolean;
  brierScore: number;
  confidenceBonusOrPenalty: number;
  summary: string;
}

export interface RoundRecord {
  round: number;
  playerAction: ActionId;
  opponentAction: ActionId;
  observedOpponentAction: ActionId;
  signalNoisy: boolean;
  playerPayoff: number;
  opponentPayoff: number;
  paretoOptimalPlayerPayoff: number;
  mandateBefore: number;
  mandateAfter: number;
  mandateDelta: number;
  mandateReason: string;
  opponentPrincipalOverride: boolean;
  macroBefore: MacroGauges;
  macroAfter: MacroGauges;
  activeRegimes: RegimeShiftId[];
  newlyTriggeredRegimes: RegimeShiftId[];
  narrativeNote: string;
}

export interface ScenarioActionCopy {
  label: string;
  shortLabel: string;
  description: string;
}

export interface ScenarioConfig {
  id: string;
  domain: DomainId;
  domainLabel: string;
  archetype: ArchetypeId;
  title: string;
  framing: string;
  playerRole: string;
  counterpartyName: string;
  counterpartyPublicBrief: string;
  playerPrincipalLabel: string;
  playerPrincipalBias: PrincipalBias;
  opponentPrincipalLabel: string;
  actionCopy: Record<ActionId, ScenarioActionCopy>;
  diligencePrompts: Record<DiligenceKind, { label: string; scope: string }>;
}

export type OutcomeTag =
  | 'cooperation'
  | 'defection-trap'
  | 'mandate-revoked'
  | 'regime-collapse'
  | 'capture';

export interface HistoricalCase {
  id: string;
  title: string;
  year: string;
  domain: DomainId;
  archetype: ArchetypeId;
  outcomeTags: OutcomeTag[];
  summary: string;
  lesson: string;
}

export interface ConceptCard {
  id: string;
  category: 'archetype' | 'objective' | 'lens' | 'modifier' | 'framework';
  title: string;
  summary: string;
  watchFor: string;
}

export interface CounterfactualOutcome {
  id: string;
  label: string;
  description: string;
  playerTotal: number;
  opponentTotal: number;
  finalMandate: number;
  mandateHeld: boolean;
  finalRegimes: RegimeShiftId[];
  deltaVsActual: number;
}

export interface DebriefPyramid {
  governingThought: string;
  framingSummary: string;
  outcomeScore: number;
  opponentScore: number;
  mandateHeld: boolean;
  mandateRevokedRound: number | null;
  calibration: CalibrationResult | null;
  incentiveMap: {
    trueObjective: ObjectiveId;
    trueObjectiveName: string;
    trueLens: LensId;
    trueLensName: string;
    opponentPrincipalLabel: string;
    opponentOverrideCount: number;
    playerPrincipalLabel: string;
    playerPrincipalSummary: string;
    hypothesisComparison: {
      objectiveMatch: boolean;
      lensMatch: boolean;
      predictionMatch: boolean;
    } | null;
  };
  valueLeakage: {
    actualPlayerTotal: number;
    paretoFrontierTotal: number;
    mandateSafeBestTotal: number;
    leakagePoints: number;
    counterfactuals: CounterfactualOutcome[];
  };
  philosophicalLens: {
    historicalCase: HistoricalCase;
    archetypeCard: ConceptCard;
    objectiveCard: ConceptCard;
    lensCard: ConceptCard;
    modifierCards: ConceptCard[];
  };
  macroProjection: MacroProjectionResult;
}

export type RunPhase = 'briefing' | 'playing' | 'checkpoint' | 'debrief' | 'encore';

export interface RunConfig {
  seed: string;
  isDailySeed: boolean;
  totalRounds: number;
  checkpointAfterRound: number;
  scenario: ScenarioConfig;
  modifiers: ModifierId[];
  opponentProfile: OpponentProfile;
  initialMacro: MacroGauges;
  initialMandate: MandateState;
  initialOpponentPrincipal: OpponentPrincipalState;
}

export interface RunState {
  config: RunConfig;
  phase: RunPhase;
  currentRound: number;
  playerTotal: number;
  opponentTotal: number;
  mandate: MandateState;
  opponentPrincipal: OpponentPrincipalState;
  macro: MacroGauges;
  activeRegimes: RegimeShiftId[];
  regimeEvents: RegimeEvent[];
  diligence: DiligenceState;
  rounds: RoundRecord[];
  hypothesis: MidRunHypothesis | null;
  debrief: DebriefPyramid | null;
}

export type CounterfactualPresetId =
  | 'actual'
  | 'pivot-after-round-3'
  | 'always-cooperative'
  | 'defection-first';

export interface CustomCounterfactualResult {
  playerActionPlan: ActionId[];
  rounds: RoundRecord[];
  playerTotal: number;
  opponentTotal: number;
  deltaVsActual: number;
  finalMandate: number;
  mandateHeld: boolean;
  revokedRound: number | null;
  finalMacro: MacroGauges;
  finalRegimes: RegimeShiftId[];
}

export type MacroEquilibriumLabel =
  | 'Cooperative lock-in'
  | 'Fragile mixed balance'
  | 'Defection cascade'
  | 'Captured concentration';

export interface MacroProjectionPoint {
  cycle: number;
  coopShare: number;
  trust: number;
  stability: number;
  concentration: number;
  activeRegimes: RegimeShiftId[];
}

export interface MacroTippingEvent {
  regime: RegimeShiftId;
  label: string;
  cycle: number;
  direction: 'triggered' | 'recovered';
}

export interface MacroProjectionResult {
  cycles: number;
  points: MacroProjectionPoint[];
  finalPoint: MacroProjectionPoint;
  equilibriumLabel: MacroEquilibriumLabel;
  tippingEvents: MacroTippingEvent[];
  summary: string;
}

export type PolicyLeverId =
  | 'mandatory-disclosure'
  | 'defection-levy'
  | 'shared-escrow'
  | 'mandate-horizon-extension'
  | 'concentration-cap'
  | 'public-backstop';

export interface PolicyLeverDefinition {
  id: PolicyLeverId;
  name: string;
  mechanismSummary: string;
  tradeoffHint: string;
}

export type UnintendedConsequenceMechanism =
  | "Goodhart's Law"
  | 'Cobra Effect'
  | 'Moral Hazard'
  | 'Coordination Chill'
  | 'Club Capture'
  | 'Accountability Drift';

export interface UnintendedConsequence {
  id: string;
  mechanism: UnintendedConsequenceMechanism;
  severity: 'warning' | 'error';
  title: string;
  explanation: string;
  triggeredByLevers: PolicyLeverId[];
}

export type PolicyEncorePosture = 'actual' | 'cooperative';

export interface PolicyEncoreResult {
  selectedLevers: PolicyLeverId[];
  posture: PolicyEncorePosture;
  verdictHeadline: string;
  verdictSummary: string;
  baseline: {
    playerTotal: number;
    opponentTotal: number;
    finalMandate: number;
    mandateHeld: boolean;
    overrideCount: number;
    finalRegimes: RegimeShiftId[];
    projection: MacroProjectionResult;
  };
  reformed: {
    rounds: RoundRecord[];
    playerTotal: number;
    opponentTotal: number;
    deltaPlayerTotal: number;
    finalMandate: number;
    mandateHeld: boolean;
    revokedRound: number | null;
    overrideCount: number;
    finalMacro: MacroGauges;
    finalRegimes: RegimeShiftId[];
    projection: MacroProjectionResult;
  };
  unintendedConsequences: UnintendedConsequence[];
}

export type PhilosopherId =
  | 'aristotle'
  | 'kant'
  | 'mill'
  | 'rawls'
  | 'machiavelli'
  | 'arendt'
  | 'confucius'
  | 'zhuangzi'
  | 'sen';

export type PrincipleId =
  | 'duty-before-outcome'
  | 'greatest-shared-good'
  | 'protect-the-vulnerable'
  | 'practical-prudence'
  | 'relational-harmony'
  | 'institutional-responsibility';

export type IllustrationMotifId =
  | 'scales-of-quorum'
  | 'pricing-pillars'
  | 'clearing-bridge'
  | 'shield-lattice'
  | 'split-compass'
  | 'runway-horizon'
  | 'audit-prism'
  | 'spectrum-arch'
  | 'civic-forum'
  | 'frontier-loom'
  | 'carbon-border'
  | 'grid-pylons'
  | 'vaccine-vault'
  | 'sovereign-ledger'
  | 'maritime-strait'
  | 'anchor-pendulum'
  | 'offshore-turbines'
  | 'talent-atelier'
  | 'protocol-rings'
  | 'compute-cluster'
  | 'wafer-lattice'
  | 'metro-avenue'
  | 'benchmark-caliper'
  | 'baseload-dome';

export interface PhilosopherProfile {
  id: PhilosopherId;
  name: string;
  era: string;
  tradition: string;
  coreThesis: string;
  keyTension: string;
  signatureQuote: string;
  citation: string;
}

export interface PrincipleDefinition {
  id: PrincipleId;
  label: string;
  philosopherId: PhilosopherId;
  tradition: string;
  maxim: string;
  testQuestion: string;
  alignedCategories: Array<'cooperative' | 'mixed' | 'defective'>;
}

export interface EditorialPositionEssay {
  heading: string;
  argument: string;
  moralCost: string;
  philosopherVoice: PhilosopherId;
}

export interface SocraticObjection {
  challenger: PhilosopherId;
  objectionHeading: string;
  objectionBody: string;
  sharpQuestion: string;
}

export interface EditorialDispatch {
  scenarioId: string;
  motif: IllustrationMotifId;
  kicker: string;
  subtitle: string;
  leadPhilosophers: [PhilosopherId, PhilosopherId];
  openingEssay: string[];
  positionEssays: Record<ActionId, EditorialPositionEssay>;
  escalationProse: {
    cooperativeResponse: string;
    mixedResponse: string;
    defectiveResponse: string;
  };
  socraticObjections: Record<PrincipleId, SocraticObjection>;
  closingReflections: {
    heldPrinciple: string;
    revisedPrinciple: string;
    mandateLost: string;
  };
  handCrafted: boolean;
}

export interface PrincipleCommitment {
  principleId: PrincipleId;
  openingAction: ActionId;
  socraticStance: 'held' | 'revised' | null;
  decisiveAction: ActionId | null;
  marginNote: string;
}

export interface EditorialConsistencyResult {
  principleId: PrincipleId;
  principleLabel: string;
  philosopherName: string;
  alignedChapters: number;
  totalChapters: number;
  consistencyPct: number;
  verdict: 'Steadfast' | 'Pragmatic shift' | 'Principled tension';
  commentary: string;
}
