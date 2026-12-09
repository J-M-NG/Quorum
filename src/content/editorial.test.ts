import { describe, expect, it } from 'vitest';
import type { PhilosopherId, PrincipleId } from '../engine/types';
import { CORPORATE_DISPATCHES } from './corporateDispatches';
import {
  getEditorialDispatch,
  HAND_CRAFTED_DISPATCH_IDS,
  HAND_CRAFTED_DISPATCHES,
} from './editorialDispatches';
import { FRONTIER_DISPATCHES } from './frontierDispatches';
import { POLICY_DISPATCHES } from './policyDispatches';
import { SCENARIOS } from './scenarios';

const ALL_PRINCIPLE_IDS: readonly PrincipleId[] = [
  'duty-before-outcome',
  'greatest-shared-good',
  'protect-the-vulnerable',
  'practical-prudence',
  'relational-harmony',
  'institutional-responsibility',
];

const ALL_PHILOSOPHER_IDS: readonly PhilosopherId[] = [
  'aristotle',
  'kant',
  'mill',
  'rawls',
  'machiavelli',
  'arendt',
  'confucius',
  'zhuangzi',
  'sen',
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

describe('Editorial dispatches (full 21 Balanced Triad catalogue)', () => {
  it('provides hand-crafted dispatches for all 21 Balanced Triad scenarios across Corporate, Policy, and Frontier domains', () => {
    expect(SCENARIOS).toHaveLength(21);
    expect(Object.keys(CORPORATE_DISPATCHES)).toHaveLength(7);
    expect(Object.keys(POLICY_DISPATCHES)).toHaveLength(7);
    expect(Object.keys(FRONTIER_DISPATCHES)).toHaveLength(7);
    expect(HAND_CRAFTED_DISPATCH_IDS).toHaveLength(21);

    const uniqueMotifs = new Set<string>();
    const leadThinkersSeen = new Set<PhilosopherId>();

    for (const scenario of SCENARIOS) {
      expect(HAND_CRAFTED_DISPATCHES[scenario.id]).toBeDefined();
      const dispatch = getEditorialDispatch(scenario);
      expect(dispatch.handCrafted).toBe(true);
      expect(dispatch.scenarioId).toBe(scenario.id);
      expect(dispatch.openingEssay).toHaveLength(3);
      uniqueMotifs.add(dispatch.motif);
      leadThinkersSeen.add(dispatch.leadPhilosophers[0]);
      leadThinkersSeen.add(dispatch.leadPhilosophers[1]);
    }

    expect(uniqueMotifs.size).toBe(21);
    for (const thinker of ALL_PHILOSOPHER_IDS) {
      expect(
        leadThinkersSeen.has(thinker),
        `Expected philosopher "${thinker}" to appear as a lead thinker across the 21 dispatches`,
      ).toBe(true);
    }
  });

  it('resolves complete 3-chapter editorial dispatches with 100% action and Socratic principle coverage', () => {
    for (const scenario of SCENARIOS) {
      const dispatch = getEditorialDispatch(scenario);

      expect(dispatch.kicker.trim().length).toBeGreaterThan(0);
      expect(dispatch.subtitle.trim().length).toBeGreaterThan(0);
      expect(dispatch.leadPhilosophers).toHaveLength(2);
      for (const paragraph of dispatch.openingEssay) {
        expect(paragraph.trim().length).toBeGreaterThan(40);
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

      expect(dispatch.escalationProse.cooperativeResponse.trim().length).toBeGreaterThan(40);
      expect(dispatch.escalationProse.mixedResponse.trim().length).toBeGreaterThan(40);
      expect(dispatch.escalationProse.defectiveResponse.trim().length).toBeGreaterThan(40);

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

  it('contains zero em dashes and zero emojis across all 21 dispatches', () => {
    const allStrings: string[] = [
      ...collectStrings(HAND_CRAFTED_DISPATCHES),
      ...SCENARIOS.flatMap((scenario) => collectStrings(getEditorialDispatch(scenario))),
    ];

    expect(allStrings.length).toBeGreaterThan(0);

    for (const text of allStrings) {
      expect(text.includes('\u2014'), `Found em dash in: "${text}"`).toBe(false);
      expect(EMOJI_REGEX.test(text), `Found emoji in: "${text}"`).toBe(false);
    }
  });
});
