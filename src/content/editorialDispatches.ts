import { getArchetype } from '../engine/archetypes';
import type {
  ActionId,
  DomainId,
  EditorialDispatch,
  EditorialPositionEssay,
  IllustrationMotifId,
  PhilosopherId,
  PrincipleId,
  ScenarioConfig,
  SocraticObjection,
} from '../engine/types';
import { CORPORATE_DISPATCHES } from './corporateDispatches';
import { FRONTIER_DISPATCHES } from './frontierDispatches';
import { POLICY_DISPATCHES } from './policyDispatches';

export const HAND_CRAFTED_DISPATCHES: Record<string, EditorialDispatch> = {
  ...CORPORATE_DISPATCHES,
  ...POLICY_DISPATCHES,
  ...FRONTIER_DISPATCHES,
};

export const HAND_CRAFTED_DISPATCH_IDS: readonly string[] = Object.keys(
  HAND_CRAFTED_DISPATCHES,
);

const DOMAIN_MOTIFS: Record<DomainId, IllustrationMotifId> = {
  corporate: 'scales-of-quorum',
  policy: 'civic-forum',
  frontier: 'frontier-loom',
};

const DOMAIN_LEAD_PHILOSOPHERS: Record<DomainId, [PhilosopherId, PhilosopherId]> = {
  corporate: ['kant', 'aristotle'],
  policy: ['rawls', 'arendt'],
  frontier: ['sen', 'mill'],
};

const PHILOSOPHER_DISPLAY_NAMES: Record<PhilosopherId, string> = {
  aristotle: 'Aristotle',
  kant: 'Immanuel Kant',
  mill: 'John Stuart Mill',
  rawls: 'John Rawls',
  machiavelli: 'Niccolo Machiavelli',
  arendt: 'Hannah Arendt',
  confucius: 'Confucius',
  zhuangzi: 'Zhuangzi',
  sen: 'Amartya Sen',
};

function buildPositionEssays(
  scenario: ScenarioConfig,
  leadPhilosophers: [PhilosopherId, PhilosopherId],
): Record<ActionId, EditorialPositionEssay> {
  const archetype = getArchetype(scenario.archetype);
  const categoryByAction = new Map(
    archetype.actions.map((action) => [action.id, action.category]),
  );

  const essays: Record<ActionId, EditorialPositionEssay> = {};

  for (const [actionId, copy] of Object.entries(scenario.actionCopy)) {
    const category = categoryByAction.get(actionId) ?? 'mixed';
    const trimmedDescription = copy.description.replace(/\.$/, '');

    if (category === 'cooperative') {
      essays[actionId] = {
        heading: copy.label,
        argument: `Choosing to ${trimmedDescription.charAt(0).toLowerCase()}${trimmedDescription.slice(1)} treats shared rules as worth keeping. If ${scenario.counterpartyName} matches that restraint, both sides protect stability and build trust across ${scenario.domainLabel.toLowerCase()}.`,
        moralCost: `Holding back alone leaves you exposed if ${scenario.counterpartyName} breaks ranks, which will test the patience of your ${scenario.playerPrincipalLabel}.`,
        philosopherVoice: leadPhilosophers[0],
      };
    } else if (category === 'defective') {
      essays[actionId] = {
        heading: copy.label,
        argument: `Moving fast to ${trimmedDescription.charAt(0).toLowerCase()}${trimmedDescription.slice(1)} puts immediate leverage first. It keeps you from being caught off guard if ${scenario.counterpartyName} looks out only for itself.`,
        moralCost: `Going it alone invites retaliation, hurts shared trust, and passes the damage on to others.`,
        philosopherVoice: 'machiavelli',
      };
    } else {
      essays[actionId] = {
        heading: copy.label,
        argument: `Opting to ${trimmedDescription.charAt(0).toLowerCase()}${trimmedDescription.slice(1)} looks for middle ground between full trust and an open fight. It keeps your options open while testing whether ${scenario.counterpartyName} will meet you halfway.`,
        moralCost: `A cautious move can look indecisive to your ${scenario.playerPrincipalLabel}, while still not building enough trust for a lasting deal.`,
        philosopherVoice: leadPhilosophers[1],
      };
    }
  }

  return essays;
}

function buildSocraticObjections(
  scenario: ScenarioConfig,
): Record<PrincipleId, SocraticObjection> {
  return {
    'duty-before-outcome': {
      challenger: 'machiavelli',
      objectionHeading: 'Your rules do not bind a rival who ignores them',
      objectionBody: `Sticking to a strict rule in ${scenario.title} keeps your hands clean, but ${scenario.counterpartyName} answers to its own ${scenario.opponentPrincipalLabel}, not to your code. When strict duty hands a rival an easy win, restraint can simply give away the field.`,
      sharpQuestion: `What good is a rule if your ${scenario.playerPrincipalLabel} pays the bill while ${scenario.counterpartyName} breaks it?`,
    },
    'greatest-shared-good': {
      challenger: 'kant',
      objectionHeading: 'Big totals can hide unfair trade-offs',
      objectionBody: `Judging ${scenario.title} only by total combined benefit turns firm promises into bargaining chips as soon as the forecast shifts. A big overall number rings hollow if it relies on shortcuts that people never agreed to.`,
      sharpQuestion: `Are you protecting the wider good, or using forecast numbers to excuse a broken promise?`,
    },
    'protect-the-vulnerable': {
      challenger: 'aristotle',
      objectionHeading: 'You cannot protect anyone if you lose your footing',
      objectionBody: `Putting the most exposed people first in ${scenario.title} shows real care, but you cannot shield anyone once your own authority gives way. Ask whether your stance can survive if ${scenario.counterpartyName} presses its advantage.`,
      sharpQuestion: `How will you protect the most vulnerable tomorrow if today's stance costs you your ability to act?`,
    },
    'practical-prudence': {
      challenger: 'arendt',
      objectionHeading: 'Flexibility can slip into giving in',
      objectionBody: `Staying flexible sounds sensible under pressure in ${scenario.title}. In practice, standards rarely collapse all at once; they wear down through small, reasonable-sounding concessions. Calling every retreat prudent makes it hard to tell when you dropped a line that mattered.`,
      sharpQuestion: `Where does good judgement end and giving in to ${scenario.counterpartyName} begin?`,
    },
    'relational-harmony': {
      challenger: 'sen',
      objectionHeading: 'Keeping the peace is not the same as fairness',
      objectionBody: `Keeping relations smooth with ${scenario.counterpartyName} lowers friction today, but a cosy truce between two big players can leave wider public needs untouched. Check whether harmony actually improves things for everyone else.`,
      sharpQuestion: `If staying polite with ${scenario.counterpartyName} delays needed change, who really benefits?`,
    },
    'institutional-responsibility': {
      challenger: 'zhuangzi',
      objectionHeading: 'Defending the rulebook can block needed change',
      objectionBody: `Protecting the formal brief of your office in ${scenario.title} shows discipline, but institutions exist to serve people, not just themselves. Clinging to an old playbook can stop you from adapting when the facts change.`,
      sharpQuestion: `Are you defending a real public trust, or just protecting old habits after the ground has shifted?`,
    },
  };
}

function buildFallbackDispatch(scenario: ScenarioConfig): EditorialDispatch {
  const motif = DOMAIN_MOTIFS[scenario.domain];
  const leadPhilosophers = DOMAIN_LEAD_PHILOSOPHERS[scenario.domain];
  const archetype = getArchetype(scenario.archetype);
  const firstPhilosopher = PHILOSOPHER_DISPLAY_NAMES[leadPhilosophers[0]];
  const secondPhilosopher = PHILOSOPHER_DISPLAY_NAMES[leadPhilosophers[1]];

  return {
    scenarioId: scenario.id,
    motif,
    kicker: `${scenario.domainLabel} | Editorial Dispatch`,
    subtitle: `${scenario.playerRole} weighs shared rules against self-defence opposite ${scenario.counterpartyName}.`,
    leadPhilosophers,
    openingEssay: [
      `${scenario.framing} As ${scenario.playerRole}, your call here will outlast the next review cycle of your ${scenario.playerPrincipalLabel}.`,
      `Across the table sits ${scenario.counterpartyName}, described in public briefings as a ${scenario.counterpartyPublicBrief.charAt(0).toLowerCase()}${scenario.counterpartyPublicBrief.slice(1)} Its leaders answer to the ${scenario.opponentPrincipalLabel}, so both sides face different deadlines and every move shifts trust.`,
      `Behind ${archetype.name} sits an older debate between ${firstPhilosopher} and ${secondPhilosopher}. One asks which fair standard should anchor the deal. The other insists on facing real-world results when the other side has its own pressures to answer.`,
    ],
    positionEssays: buildPositionEssays(scenario, leadPhilosophers),
    escalationProse: {
      cooperativeResponse: `${scenario.counterpartyName} has responded with restraint, showing it is willing to keep shared rules even under scrutiny from its ${scenario.opponentPrincipalLabel}. That early calm suggests mutual trust is still within reach if both sides hold steady.\n\nCalm outside rarely stops pressure at home, though. Your ${scenario.playerPrincipalLabel} is still watching short-term results closely, so cooperation only lasts while you can justify it.`,
      mixedResponse: `${scenario.counterpartyName} is hedging its bets, mixing friendly public remarks with safeguards meant to keep its ${scenario.opponentPrincipalLabel} happy. Neither an open split nor full trust has taken hold.\n\nThat puts you in a tight spot. Pushing further without proof leaves you exposed, while hitting back too soon could wreck a deal that can still work.`,
      defectiveResponse: `${scenario.counterpartyName} has broken for a quick advantage, chasing leverage under pressure from its ${scenario.opponentPrincipalLabel}. Whatever informal understanding held at the start of ${scenario.title} is now cracking fast.\n\nInside your own organisation, calls to hit back are growing louder. The real test is here: can your stated principle survive live pressure without costing you your mandate?`,
    },
    socraticObjections: buildSocraticObjections(scenario),
    closingReflections: {
      heldPrinciple: `You stuck to your opening principle all the way through ${scenario.title}, refusing to let pressure from ${scenario.counterpartyName} move your line. Keeping your word leaves a clear record that outlasts any single cycle, even when the short-term cost stings.`,
      revisedPrinciple: `Faced with new facts and live pressure from ${scenario.counterpartyName}, you changed course instead of clinging to a plan that no longer fit. Adjusting under pressure can show good judgement, provided everyone remembers why you moved and which lines still hold.`,
      mandateLost: `Your ${scenario.playerPrincipalLabel} pulled its backing before your plan in ${scenario.title} could pay off. Principles in practice always face a test of patience, and even a sound strategy stops working once you lose the mandate to carry it out.`,
    },
    handCrafted: false,
  };
}

export function getEditorialDispatch(scenario: ScenarioConfig): EditorialDispatch {
  const handCrafted = HAND_CRAFTED_DISPATCHES[scenario.id];
  if (handCrafted) {
    return handCrafted;
  }
  return buildFallbackDispatch(scenario);
}
