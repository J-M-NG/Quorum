import { describe, expect, it } from 'vitest';
import type {
  ArchetypeId,
  ConceptCard,
  DiligenceKind,
  DomainId,
  LensId,
  ModifierId,
  ObjectiveId,
  OutcomeTag,
  PrincipalBias,
} from '../engine/types';
import {
  CONCEPT_CARDS,
  HISTORICAL_CASES,
  SCENARIOS,
  getConceptCard,
  getScenarioById,
  matchHistoricalCase,
} from './index';

const EXPECTED_ACTION_IDS: Record<ArchetypeId, string[]> = {
  'prisoners-dilemma': ['cooperate', 'defect'],
  'stag-hunt': ['hunt-stag', 'hunt-hare'],
  'public-goods': ['contribute-full', 'contribute-half', 'free-ride'],
  ultimatum: ['fair-split', 'firm-offer', 'hardball-ultimatum'],
  'hawk-dove': ['yield-dove', 'escalate-hawk'],
  signalling: ['costly-signal', 'cheap-talk', 'bluff-conceal'],
  'sealed-bid-auction': ['disciplined-bid', 'market-bid', 'overbid-blitz'],
};

const ALL_DOMAINS: DomainId[] = ['corporate', 'policy', 'frontier'];
const EXPECTED_DOMAIN_LABELS: Record<DomainId, string> = {
  corporate: 'Corporate Strategy & Markets',
  policy: 'Public Policy & Macro',
  frontier: 'Frontier Tech & Capital Allocation',
};
const ALL_ARCHETYPES: ArchetypeId[] = [
  'prisoners-dilemma',
  'stag-hunt',
  'public-goods',
  'ultimatum',
  'hawk-dove',
  'signalling',
  'sealed-bid-auction',
];
const ALL_OBJECTIVES: ObjectiveId[] = [
  'utilitarian',
  'realist',
  'deontologist',
  'reciprocator',
  'rawlsian',
  'egoist',
  'virtue-steward',
  'opportunist',
];
const ALL_LENSES: LensId[] = [
  'quarterly-board',
  'loss-aversion',
  'regulatory-capture',
  'overconfidence',
  'institutional-inertia',
];
const ALL_MODIFIERS: ModifierId[] = [
  'noisy-signals',
  'asymmetric-stakes',
  'reputation-spillover',
  'shadow-of-the-future',
  'exit-option',
  'third-party-audit',
  'capital-lock-in',
  'winner-takes-most',
];
const ALL_DILIGENCE_KINDS: DiligenceKind[] = [
  'filings-check',
  'channel-check',
  'regulatory-sounding',
];
const ALL_OUTCOME_TAGS: OutcomeTag[] = [
  'cooperation',
  'defection-trap',
  'mandate-revoked',
  'regime-collapse',
  'capture',
];
const ALL_PRINCIPAL_BIASES: PrincipalBias[] = [
  'short-term-returns',
  'stability-first',
  'market-share',
];

function collectStrings(value: unknown): string[] {
  if (typeof value === 'string') {
    return [value];
  }
  if (Array.isArray(value)) {
    return value.flatMap((entry) => collectStrings(entry));
  }
  if (value !== null && typeof value === 'object') {
    return Object.values(value).flatMap((entry) => collectStrings(entry));
  }
  return [];
}

describe('Wave 2 Balanced Triad content validation', () => {
  it('defines exactly 21 scenarios: 7 per domain, 3 per archetype, and unique (domain, archetype) pairs', () => {
    expect(SCENARIOS).toHaveLength(21);

    const uniqueIds = new Set(SCENARIOS.map((scenario) => scenario.id));
    expect(uniqueIds.size).toBe(21);

    const uniquePairs = new Set(
      SCENARIOS.map((scenario) => `${scenario.domain}:${scenario.archetype}`),
    );
    expect(uniquePairs.size).toBe(21);

    for (const domain of ALL_DOMAINS) {
      const domainScenarios = SCENARIOS.filter((scenario) => scenario.domain === domain);
      expect(domainScenarios).toHaveLength(7);
      for (const scenario of domainScenarios) {
        expect(scenario.domainLabel).toBe(EXPECTED_DOMAIN_LABELS[domain]);
      }
      const domainArchetypes = domainScenarios.map((scenario) => scenario.archetype);
      expect([...domainArchetypes].sort()).toEqual([...ALL_ARCHETYPES].sort());
    }

    for (const archetype of ALL_ARCHETYPES) {
      const archetypeScenarios = SCENARIOS.filter(
        (scenario) => scenario.archetype === archetype,
      );
      expect(archetypeScenarios).toHaveLength(3);
      const archetypeDomains = archetypeScenarios.map((scenario) => scenario.domain);
      expect([...archetypeDomains].sort()).toEqual([...ALL_DOMAINS].sort());
    }

    const representedBiases = new Set(
      SCENARIOS.map((scenario) => scenario.playerPrincipalBias),
    );
    expect([...representedBiases].sort()).toEqual([...ALL_PRINCIPAL_BIASES].sort());

    expect(getScenarioById('corp-cloud-truce')?.playerPrincipalBias).toBe('short-term-returns');
    expect(getScenarioById('policy-grid-compact')?.playerPrincipalBias).toBe('stability-first');
    expect(getScenarioById('frontier-safety-pool')?.playerPrincipalBias).toBe('market-share');
    expect(getScenarioById('unknown-scenario')).toBeUndefined();
  });

  it('covers 100% of archetype action IDs and all 3 diligence kinds in every scenario', () => {
    for (const scenario of SCENARIOS) {
      const expectedActions = EXPECTED_ACTION_IDS[scenario.archetype];
      const definedActions = Object.keys(scenario.actionCopy);

      expect(definedActions.sort()).toEqual([...expectedActions].sort());
      for (const actionId of expectedActions) {
        const copy = scenario.actionCopy[actionId];
        expect(copy.label.trim().length).toBeGreaterThan(0);
        expect(copy.shortLabel.trim().length).toBeGreaterThan(0);
        expect(copy.description.trim().length).toBeGreaterThan(0);
      }

      expect(Object.keys(scenario.diligencePrompts).sort()).toEqual(
        [...ALL_DILIGENCE_KINDS].sort(),
      );
      for (const kind of ALL_DILIGENCE_KINDS) {
        const prompt = scenario.diligencePrompts[kind];
        expect(prompt.label.trim().length).toBeGreaterThan(0);
        expect(prompt.scope.trim().length).toBeGreaterThan(0);
      }

      expect(scenario.title.trim().length).toBeGreaterThan(0);
      expect(scenario.framing.trim().length).toBeGreaterThan(0);
      expect(scenario.playerRole.trim().length).toBeGreaterThan(0);
      expect(scenario.counterpartyName.trim().length).toBeGreaterThan(0);
      expect(scenario.counterpartyPublicBrief.trim().length).toBeGreaterThan(0);
      expect(scenario.playerPrincipalLabel.trim().length).toBeGreaterThan(0);
      expect(scenario.opponentPrincipalLabel.trim().length).toBeGreaterThan(0);
    }
  });

  it('provides 14 grounded historical cases covering all 7 archetypes and 3 domains', () => {
    expect(HISTORICAL_CASES).toHaveLength(14);

    const uniqueIds = new Set(HISTORICAL_CASES.map((item) => item.id));
    expect(uniqueIds.size).toBe(14);

    const caseDomains = new Set(HISTORICAL_CASES.map((item) => item.domain));
    const caseArchetypes = new Set(HISTORICAL_CASES.map((item) => item.archetype));
    expect([...caseDomains].sort()).toEqual([...ALL_DOMAINS].sort());
    expect([...caseArchetypes].sort()).toEqual([...ALL_ARCHETYPES].sort());

    for (const domain of ALL_DOMAINS) {
      for (const archetype of ALL_ARCHETYPES) {
        for (const outcomeTag of ALL_OUTCOME_TAGS) {
          const matched = matchHistoricalCase(domain, archetype, outcomeTag);
          expect(HISTORICAL_CASES).toContain(matched);
          expect(matched.id.trim().length).toBeGreaterThan(0);
          expect(matched.title.trim().length).toBeGreaterThan(0);
          expect(matched.year.trim().length).toBeGreaterThan(0);
          expect(matched.summary.trim().length).toBeGreaterThan(0);
          expect(matched.lesson.trim().length).toBeGreaterThan(0);
          expect(matched.outcomeTags.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it('provides 29 unique concept cards covering every archetype, objective, lens, modifier, and principal-agent', () => {
    const expectedCategoryById: Record<string, ConceptCard['category']> = {
      ...Object.fromEntries(ALL_ARCHETYPES.map((id) => [id, 'archetype' as const])),
      ...Object.fromEntries(ALL_OBJECTIVES.map((id) => [id, 'objective' as const])),
      ...Object.fromEntries(ALL_LENSES.map((id) => [id, 'lens' as const])),
      ...Object.fromEntries(ALL_MODIFIERS.map((id) => [id, 'modifier' as const])),
      'principal-agent': 'framework',
    };
    const expectedIds = Object.keys(expectedCategoryById);

    expect(expectedIds).toHaveLength(29);
    expect(CONCEPT_CARDS).toHaveLength(29);

    const uniqueIds = new Set(CONCEPT_CARDS.map((card) => card.id));
    expect(uniqueIds.size).toBe(29);

    for (const id of expectedIds) {
      const card = getConceptCard(id);
      expect(card.id).toBe(id);
      expect(card.category).toBe(expectedCategoryById[id]);
      expect(card.title.trim().length).toBeGreaterThan(0);
      expect(card.summary.trim().length).toBeGreaterThan(0);
      expect(card.watchFor.trim().length).toBeGreaterThan(0);
    }

    const fallback = getConceptCard('non-existent-concept');
    expect(CONCEPT_CARDS).toContain(fallback);
  });

  it('contains zero em dashes, zero en dashes, and zero emojis across all scenario, case, and concept copy', () => {
    const allStrings = [
      ...collectStrings(SCENARIOS),
      ...collectStrings(HISTORICAL_CASES),
      ...collectStrings(CONCEPT_CARDS),
    ];

    expect(allStrings.length).toBeGreaterThan(0);

    const emojiRegex = /\p{Extended_Pictographic}/u;
    for (const text of allStrings) {
      expect(text).not.toContain('\u2014');
      expect(text).not.toContain('\u2013');
      expect(emojiRegex.test(text)).toBe(false);
    }
  });
});
