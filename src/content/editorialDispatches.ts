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
        argument: `Choosing to ${trimmedDescription.charAt(0).toLowerCase()}${trimmedDescription.slice(1)} treats shared rules as something worth keeping, not a disposable ploy. If ${scenario.counterpartyName} matches that restraint, both sides protect stability and build real trust across ${scenario.domainLabel.toLowerCase()}.`,
        moralCost: `Holding back on your own leaves you open to exploitation if ${scenario.counterpartyName} defects, which will test the patience of your ${scenario.playerPrincipalLabel}.`,
        philosopherVoice: leadPhilosophers[0],
      };
    } else if (category === 'defective') {
      essays[actionId] = {
        heading: copy.label,
        argument: `Moving fast to ${trimmedDescription.charAt(0).toLowerCase()}${trimmedDescription.slice(1)} puts immediate leverage first under real institutional pressure. It ensures your side is not left flat-footed if ${scenario.counterpartyName} looks out only for itself.`,
        moralCost: `Going it alone invites retaliation, damages shared credibility, and pushes the fallout onto wider stakeholders.`,
        philosopherVoice: 'machiavelli',
      };
    } else {
      essays[actionId] = {
        heading: copy.label,
        argument: `Opting to ${trimmedDescription.charAt(0).toLowerCase()}${trimmedDescription.slice(1)} tries to find workable middle ground between full commitment and an open rift. It keeps your options open while testing whether ${scenario.counterpartyName} will actually meet you halfway.`,
        moralCost: `A hedged move can look like indecision to your ${scenario.playerPrincipalLabel}, while still falling short of the trust needed for a lasting deal.`,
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
      objectionHeading: 'Firm rules do not bind a rival who ignores them',
      objectionBody: `Sticking to an unbending rule in ${scenario.title} keeps your own hands clean, but ${scenario.counterpartyName} answers to its own ${scenario.opponentPrincipalLabel}, not to your code. When strict duty hands a rival an easy win, restraint can simply give away the field.`,
      sharpQuestion: `What good is a rule if your ${scenario.playerPrincipalLabel} pays the entire bill while ${scenario.counterpartyName} breaks it?`,
    },
    'greatest-shared-good': {
      challenger: 'kant',
      objectionHeading: 'Big totals can hide unfair trade-offs',
      objectionBody: `Judging ${scenario.title} purely by total combined benefit turns firm commitments into bargaining chips the moment a forecast shifts. Even an impressive collective number rings hollow if it relies on shortcuts that stakeholders never agreed to.`,
      sharpQuestion: `Are you genuinely protecting the wider public good, or using projected totals to excuse a broken promise?`,
    },
    'protect-the-vulnerable': {
      challenger: 'aristotle',
      objectionHeading: 'Protection fades fast if you lose your footing',
      objectionBody: `Putting the most exposed stakeholders first in ${scenario.title} shows real seriousness, but an institution cannot shield anyone once its own authority gives way. Practical judgement asks whether your stance can survive if ${scenario.counterpartyName} presses its advantage.`,
      sharpQuestion: `How will you protect the most vulnerable tomorrow if today's stance strips away your capacity to govern?`,
    },
    'practical-prudence': {
      challenger: 'arendt',
      objectionHeading: 'Pragmatism can easily slip into evasion',
      objectionBody: `Staying flexible sounds sensible amid the pressures of ${scenario.title}. In practice, norms rarely fall to a dramatic stand; they wear down through small, reasonable-sounding compromises. Calling every concession prudent makes it hard to tell when a standard was actually dropped.`,
      sharpQuestion: `Where does measured judgement end and convenient accommodation of ${scenario.counterpartyName} begin?`,
    },
    'relational-harmony': {
      challenger: 'sen',
      objectionHeading: 'Polite alignment is not the same as fairness',
      objectionBody: `Keeping relations smooth with ${scenario.counterpartyName} cuts down immediate friction, but a cosy truce between two strong institutions can leave wider public needs untouched. Real progress means checking whether harmony actually improves things on the ground.`,
      sharpQuestion: `If staying cordial with ${scenario.counterpartyName} delays needed reform, who is really benefiting?`,
    },
    'institutional-responsibility': {
      challenger: 'zhuangzi',
      objectionHeading: 'Strict guardianship can confuse control with stewardship',
      objectionBody: `Defending the formal remit of your office in ${scenario.title} shows discipline, but institutions exist to serve living communities, not to preserve themselves. Clinging to yesterday's playbook can block the adaptation new realities demand.`,
      sharpQuestion: `Are you defending a living public trust, or protecting institutional pride long after the ground has shifted?`,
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
      `${scenario.framing} As ${scenario.playerRole}, you are making a call whose consequences will outlast the next review cycle of your ${scenario.playerPrincipalLabel}.`,
      `Across the table sits ${scenario.counterpartyName}, described in public briefings as a ${scenario.counterpartyPublicBrief.charAt(0).toLowerCase()}${scenario.counterpartyPublicBrief.slice(1)} Its leadership reports to the ${scenario.opponentPrincipalLabel}, which creates an uneven clash of timelines where every visible move shifts trust across the system.`,
      `Behind the structure of ${archetype.name} sits an older argument between ${firstPhilosopher} and ${secondPhilosopher}. One asks what lasting standard of fairness or stewardship should anchor the deal; the other insists on facing real-world consequences when the other side has its own pressures to answer.`,
    ],
    positionEssays: buildPositionEssays(scenario, leadPhilosophers),
    escalationProse: {
      cooperativeResponse: `${scenario.counterpartyName} has answered with clear restraint, showing it is prepared to honour shared rules even under scrutiny from its ${scenario.opponentPrincipalLabel}. That early calm suggests mutual discipline is still within reach if both sides hold steady.\n\nCalm outside rarely stops pressure inside, though. Your ${scenario.playerPrincipalLabel} is still watching short-term returns closely, a reminder that cooperation only survives while leaders can justify it at home.`,
      mixedResponse: `${scenario.counterpartyName} is hedging its bets, pairing constructive public remarks with selective safeguards meant to keep its ${scenario.opponentPrincipalLabel} satisfied. Neither open breakdown nor genuine alignment has taken hold.\n\nThat leaves you in a tight spot: pushing further without proof invites unilateral exposure, while hitting back too early could wreck a deal that is still salvageable.`,
      defectiveResponse: `${scenario.counterpartyName} has broken towards unilateral advantage, chasing immediate leverage under growing pressure from its ${scenario.opponentPrincipalLabel}. Whatever informal understanding held at the start of ${scenario.title} is now cracking fast.\n\nInside your own organisation, demands to hit back in kind are getting louder by the hour. This is no longer an abstract debate: can your stated principle survive live escalation without costing you your mandate?`,
    },
    socraticObjections: buildSocraticObjections(scenario),
    closingReflections: {
      heldPrinciple: `You carried your opening commitment all the way through ${scenario.title}, refusing to let pressure from ${scenario.counterpartyName} rewrite the standard you set at the start. In high-stakes governance, consistency leaves a clear record that outlasts any single cycle, even when the immediate numbers sting.`,
      revisedPrinciple: `Faced with new evidence and live pressure from ${scenario.counterpartyName}, you changed course instead of letting an untested commitment collide with reality. Adjusting under uncertainty can be a sign of sound judgement, as long as the organisation remembers why it moved and which lines still hold.`,
      mandateLost: `Your ${scenario.playerPrincipalLabel} pulled its backing before the full results of your stance in ${scenario.title} could play out. Ethics in practice is always tested against institutional patience, and even a sound plan stops mattering once you lose the mandate to carry it out.`,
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
