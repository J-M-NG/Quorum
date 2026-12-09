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
        argument: `Choosing to ${trimmedDescription.charAt(0).toLowerCase()}${trimmedDescription.slice(1)} treats shared norms as a durable foundation rather than a temporary tactic. If ${scenario.counterpartyName} reciprocates, both sides preserve collective stability and strengthen institutional trust across ${scenario.domainLabel.toLowerCase()}.`,
        moralCost: `Unilateral restraint exposes you to exploitation if ${scenario.counterpartyName} defects, testing the patience of your ${scenario.playerPrincipalLabel}.`,
        philosopherVoice: leadPhilosophers[0],
      };
    } else if (category === 'defective') {
      essays[actionId] = {
        heading: copy.label,
        argument: `Moving decisively to ${trimmedDescription.charAt(0).toLowerCase()}${trimmedDescription.slice(1)} prioritises immediate strategic leverage under live institutional pressure. It refuses to leave your side exposed if ${scenario.counterpartyName} acts purely on self-interest.`,
        moralCost: `Aggressive unilateralism risks triggering mutual retaliation, eroding shared legitimacy, and transferring systemic costs onto wider stakeholders.`,
        philosopherVoice: 'machiavelli',
      };
    } else {
      essays[actionId] = {
        heading: copy.label,
        argument: `Opting to ${trimmedDescription.charAt(0).toLowerCase()}${trimmedDescription.slice(1)} seeks a calibrated middle ground between full mutual commitment and open breakdown. It preserves tactical flexibility while testing whether ${scenario.counterpartyName} is prepared to meet halfway.`,
        moralCost: `A hedged posture can be read as hesitation by your ${scenario.playerPrincipalLabel} while still falling short of the trust required for lasting settlement.`,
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
      objectionHeading: 'Steadfast rules do not bind a rival who ignores them',
      objectionBody: `Holding to an unyielding maxim in ${scenario.title} honours moral consistency, yet ${scenario.counterpartyName} answers to its own ${scenario.opponentPrincipalLabel} rather than your code. When strict duty invites unilateral loss, principled restraint can quietly surrender the field.`,
      sharpQuestion: `What authority survives in a rule if your ${scenario.playerPrincipalLabel} pays the full cost of ${scenario.counterpartyName} breaking it?`,
    },
    'greatest-shared-good': {
      challenger: 'kant',
      objectionHeading: 'Aggregate welfare can mask unfair trade-offs',
      objectionBody: `Weighing ${scenario.title} strictly by total shared benefit risks treating binding commitments as negotiable inputs whenever forecasts shift. Even an appealing collective projection loses moral force if it rests on shortcuts that stakeholders never consented to accept.`,
      sharpQuestion: `Are you genuinely safeguarding the widest public good, or using projected totals to justify a compromise of principle?`,
    },
    'protect-the-vulnerable': {
      challenger: 'aristotle',
      objectionHeading: 'Protection without strategic durability fades quickly',
      objectionBody: `Placing the most exposed stakeholders at the centre of ${scenario.title} reflects genuine moral seriousness, yet institutions cannot shield anyone once their own standing erodes. Practical wisdom asks how your protective stance endures if ${scenario.counterpartyName} presses an advantage.`,
      sharpQuestion: `How will you protect the most vulnerable participants tomorrow if your stance weakens your capacity to govern today?`,
    },
    'practical-prudence': {
      challenger: 'arendt',
      objectionHeading: 'Pragmatism easily slides into quiet evasion',
      objectionBody: `Calibrated flexibility sounds sensible amid the pressures of ${scenario.title}, yet institutional norms rarely collapse through grand defiance; they erode through small, reasonable-sounding accommodations. Calling every concession prudent can obscure the exact moment a standard was abandoned.`,
      sharpQuestion: `Where does measured judgement end and convenient accommodation of ${scenario.counterpartyName} begin?`,
    },
    'relational-harmony': {
      challenger: 'sen',
      objectionHeading: 'Cordial alignment is not the same as real fairness',
      objectionBody: `Preserving smooth relations with ${scenario.counterpartyName} lowers immediate friction, yet polite equilibrium between two powerful institutions can leave wider public needs unaddressed. True capability demands examining whether harmony delivers tangible improvements on the ground.`,
      sharpQuestion: `If harmony with ${scenario.counterpartyName} postpones necessary reform, whose interests are truly being served?`,
    },
    'institutional-responsibility': {
      challenger: 'zhuangzi',
      objectionHeading: 'Rigid guardianship can mistake control for stewardship',
      objectionBody: `Defending the formal charter of your office in ${scenario.title} reflects admirable seriousness, yet institutions exist to serve living communities rather than their own permanence. Clinging tightly to yesterday framework can prevent the adaptation required by shifting realities.`,
      sharpQuestion: `Are you protecting a living public trust, or defending institutional pride long after the landscape has moved?`,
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
    subtitle: `${scenario.playerRole} weighs shared order against strategic self-defence opposite ${scenario.counterpartyName}.`,
    leadPhilosophers,
    openingEssay: [
      `${scenario.framing} Seated as ${scenario.playerRole}, you face a decision whose consequences will outlast the immediate review cycle of your ${scenario.playerPrincipalLabel}.`,
      `Across the table stands ${scenario.counterpartyName}, described in public briefings as a ${scenario.counterpartyPublicBrief.charAt(0).toLowerCase()}${scenario.counterpartyPublicBrief.slice(1)} Its leadership reports to the ${scenario.opponentPrincipalLabel}, creating an asymmetric contest of horizons where every visible move reshapes trust across the wider system.`,
      `Beneath the mechanics of ${archetype.name} lies a deeper philosophical tension framed by ${firstPhilosopher} and ${secondPhilosopher}. One asks what enduring standard of fairness or stewardship should govern the settlement; the other presses for clear-eyed accountability to real-world consequences when counterparties face competing pressures of their own.`,
    ],
    positionEssays: buildPositionEssays(scenario, leadPhilosophers),
    escalationProse: {
      cooperativeResponse: `${scenario.counterpartyName} has answered with visible restraint, signalling willingness to honour shared rules even under scrutiny from its ${scenario.opponentPrincipalLabel}. Early stability across the corridor suggests that mutual discipline remains achievable if both offices stay steady.\n\nYet calm rarely eliminates internal pressure. Your ${scenario.playerPrincipalLabel} continues to measure near-term returns closely, reminding you that cooperative order survives only while leaders can defend its value at home.`,
      mixedResponse: `Signals from ${scenario.counterpartyName} remain carefully hedged, blending constructive public language with selective safeguards aimed at appeasing its ${scenario.opponentPrincipalLabel}. Neither open breakdown nor full alignment has settled the room.\n\nThat ambiguity leaves you on a narrow ridge: committing further without verification invites unilateral exposure, whereas retaliating prematurely could extinguish a settlement that is still within reach.`,
      defectiveResponse: `${scenario.counterpartyName} has moved sharply toward unilateral advantage, prioritising near-term leverage under mounting pressure from its ${scenario.opponentPrincipalLabel}. Whatever informal understanding held at the start of ${scenario.title} is now under severe strain.\n\nInside your own organisation, calls to respond in kind are growing louder by the hour. The choice before you is no longer theoretical: it is whether your stated principle can withstand live escalation without losing your mandate.`,
    },
    socraticObjections: buildSocraticObjections(scenario),
    closingReflections: {
      heldPrinciple: `You carried your opening commitment through the full arc of ${scenario.title}, refusing to let pressure from ${scenario.counterpartyName} rewrite the standard you set at the outset. In high-stakes governance, consistency creates a legible record that outlasts any single cycle, even when the immediate ledger feels unforgiving.`,
      revisedPrinciple: `Confronted by shifting evidence and live pressure from ${scenario.counterpartyName}, you revised your initial posture rather than let an untested commitment collide with reality. Reassessment under uncertainty can be a mark of mature judgement, provided the institution remembers why it moved and what boundaries still hold.`,
      mandateLost: `Your ${scenario.playerPrincipalLabel} withdrew its backing before the full consequences of your stance in ${scenario.title} could mature. Strategic ethics is always tested against institutional patience, and even a coherent diagnosis cannot govern once the mandate to act has expired.`,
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
