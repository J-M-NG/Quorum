import { describe, expect, it } from 'vitest';
import type {
  ArchetypeId,
  DiligenceKind,
  DomainId,
  LensId,
  ModifierId,
  ObjectiveId,
  OutcomeTag,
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
};

const ALL_DOMAINS: DomainId[] = ['corporate', 'policy', 'frontier'];
const ALL_ARCHETYPES: ArchetypeId[] = ['prisoners-dilemma', 'stag-hunt', 'public-goods'];
const ALL_OBJECTIVES: ObjectiveId[] = [
  'utilitarian',
  'realist',
  'deontologist',
  'reciprocator',
  'rawlsian',
  'egoist',
];
const ALL_LENSES: LensId[] = ['quarterly-board', 'loss-aversion', 'regulatory-capture'];
const ALL_MODIFIERS: ModifierId[] = [
  'noisy-signals',
  'asymmetric-stakes',
  'reputation-spillover',
  'shadow-of-the-future',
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

describe('Wave 1 content validation', () => {
  it('defines all 3 Balanced Triad scenarios across domains and archetypes', () => {
    expect(SCENARIOS).toHaveLength(3);

    const domains = SCENARIOS.map((scenario) => scenario.domain);
    const archetypes = SCENARIOS.map((scenario) => scenario.archetype);

    for (const domain of ALL_DOMAINS) {
      expect(domains).toContain(domain);
    }
    for (const archetype of ALL_ARCHETYPES) {
      expect(archetypes).toContain(archetype);
    }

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

      expect(scenario.playerRole.trim().length).toBeGreaterThan(0);
      expect(scenario.counterpartyName.trim().length).toBeGreaterThan(0);
      expect(scenario.counterpartyPublicBrief.trim().length).toBeGreaterThan(0);
      expect(scenario.playerPrincipalLabel.trim().length).toBeGreaterThan(0);
      expect(scenario.opponentPrincipalLabel.trim().length).toBeGreaterThan(0);
    }
  });

  it('provides 6 grounded historical cases and matchHistoricalCase always returns a valid case', () => {
    expect(HISTORICAL_CASES).toHaveLength(6);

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

  it('covers all archetypes, objectives, lenses, modifiers, and principal-agent in concept cards', () => {
    const expectedIds = [
      ...ALL_ARCHETYPES,
      ...ALL_OBJECTIVES,
      ...ALL_LENSES,
      ...ALL_MODIFIERS,
      'principal-agent',
    ];

    expect(CONCEPT_CARDS).toHaveLength(expectedIds.length);
    for (const id of expectedIds) {
      const card = getConceptCard(id);
      expect(card.id).toBe(id);
      expect(card.title.trim().length).toBeGreaterThan(0);
      expect(card.summary.trim().length).toBeGreaterThan(0);
      expect(card.watchFor.trim().length).toBeGreaterThan(0);
    }

    const fallback = getConceptCard('non-existent-concept');
    expect(CONCEPT_CARDS).toContain(fallback);
  });

  it('contains zero em dashes and zero emojis across all scenario, case, and concept copy', () => {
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
