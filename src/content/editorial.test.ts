import { describe, expect, it } from 'vitest';
import type { PrincipleId } from '../engine/types';
import { CORPORATE_DISPATCHES } from './corporateDispatches';
import {
  getEditorialDispatch,
  HAND_CRAFTED_DISPATCH_IDS,
} from './editorialDispatches';
import { SCENARIOS } from './scenarios';

const ALL_PRINCIPLE_IDS: readonly PrincipleId[] = [
  'duty-before-outcome',
  'greatest-shared-good',
  'protect-the-vulnerable',
  'practical-prudence',
  'relational-harmony',
  'institutional-responsibility',
];

const EMOJI_REGEX = /\p{Extended_Pictographic}/u;

function collectStrings(value: unknown): string[] {
  if (typeof value === 'string') {
    return [value];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item) => collectStrings(item));
  }
  if (value && typeof value === 'object') {
    return Object.values(value).flatMap((entry) => collectStrings(entry));
  }
  return [];
}

describe('Editorial dispatches', () => {
  it('provides hand-crafted dispatches for all 7 Corporate Strategy & Markets scenarios', () => {
    const corporateScenarios = SCENARIOS.filter((s) => s.domain === 'corporate');
    expect(corporateScenarios).toHaveLength(7);
    expect(HAND_CRAFTED_DISPATCH_IDS).toHaveLength(7);

    for (const scenario of corporateScenarios) {
      expect(CORPORATE_DISPATCHES[scenario.id]).toBeDefined();
      const dispatch = getEditorialDispatch(scenario);
      expect(dispatch.handCrafted).toBe(true);
      expect(dispatch.scenarioId).toBe(scenario.id);
      expect(dispatch.openingEssay).toHaveLength(3);
    }
  });

  it('resolves complete 3-chapter editorial dispatches for all 21 scenarios', () => {
    expect(SCENARIOS).toHaveLength(21);

    for (const scenario of SCENARIOS) {
      const dispatch = getEditorialDispatch(scenario);

      expect(dispatch.scenarioId).toBe(scenario.id);
      expect(dispatch.kicker.trim().length).toBeGreaterThan(0);
      expect(dispatch.subtitle.trim().length).toBeGreaterThan(0);
      expect(dispatch.leadPhilosophers).toHaveLength(2);
      expect(dispatch.openingEssay.length).toBeGreaterThanOrEqual(2);
      for (const paragraph of dispatch.openingEssay) {
        expect(paragraph.trim().length).toBeGreaterThan(0);
      }

      if (scenario.domain === 'policy') {
        expect(dispatch.handCrafted).toBe(false);
        expect(dispatch.motif).toBe('civic-forum');
      } else if (scenario.domain === 'frontier') {
        expect(dispatch.handCrafted).toBe(false);
        expect(dispatch.motif).toBe('frontier-loom');
      }

      const actionIds = Object.keys(scenario.actionCopy);
      for (const actionId of actionIds) {
        const position = dispatch.positionEssays[actionId];
        expect(position, `Missing position essay for ${scenario.id}:${actionId}`).toBeDefined();
        expect(position.heading.trim().length).toBeGreaterThan(0);
        expect(position.argument.trim().length).toBeGreaterThan(0);
        expect(position.moralCost.trim().length).toBeGreaterThan(0);
        expect(position.philosopherVoice.trim().length).toBeGreaterThan(0);
      }

      expect(dispatch.escalationProse.cooperativeResponse.trim().length).toBeGreaterThan(0);
      expect(dispatch.escalationProse.mixedResponse.trim().length).toBeGreaterThan(0);
      expect(dispatch.escalationProse.defectiveResponse.trim().length).toBeGreaterThan(0);

      for (const principleId of ALL_PRINCIPLE_IDS) {
        const objection = dispatch.socraticObjections[principleId];
        expect(
          objection,
          `Missing Socratic objection for ${scenario.id}:${principleId}`,
        ).toBeDefined();
        expect(objection.challenger.trim().length).toBeGreaterThan(0);
        expect(objection.objectionHeading.trim().length).toBeGreaterThan(0);
        expect(objection.objectionBody.trim().length).toBeGreaterThan(0);
        expect(objection.sharpQuestion.trim().length).toBeGreaterThan(0);
      }

      expect(dispatch.closingReflections.heldPrinciple.trim().length).toBeGreaterThan(0);
      expect(dispatch.closingReflections.revisedPrinciple.trim().length).toBeGreaterThan(0);
      expect(dispatch.closingReflections.mandateLost.trim().length).toBeGreaterThan(0);
    }
  });

  it('contains zero em dashes and zero emojis across all corporate and resolved dispatches', () => {
    const allStrings: string[] = [
      ...collectStrings(CORPORATE_DISPATCHES),
      ...SCENARIOS.flatMap((scenario) => collectStrings(getEditorialDispatch(scenario))),
    ];

    expect(allStrings.length).toBeGreaterThan(0);

    for (const text of allStrings) {
      expect(text.includes('\u2014'), `Found em dash in: "${text}"`).toBe(false);
      expect(EMOJI_REGEX.test(text), `Found emoji in: "${text}"`).toBe(false);
    }
  });
});
