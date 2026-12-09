import type { ConceptCard } from '../engine/types';

export const CONCEPT_CARDS: ConceptCard[] = [
  {
    id: 'prisoners-dilemma',
    category: 'archetype',
    title: "Prisoner's Dilemma",
    summary:
      'Both sides earn higher mutual returns through restraint, yet each faces an individual temptation to defect and capture unilateral advantage. Without credible enforcement or long-horizon alignment, narrow self-interest pulls both players into mutual loss.',
    watchFor:
      'Early concessions followed by quiet opportunism when a counterparty faces rising pressure to show immediate gains.',
  },
  {
    id: 'stag-hunt',
    category: 'archetype',
    title: 'Stag Hunt',
    summary:
      "Joint commitment unlocks the highest collective prize, while a smaller fallback option remains available independently. Neither side gains by betraying a committed partner; the core risk is failing to trust that both will move together.",
    watchFor:
      'Ambiguous signals or missed investment milestones that cause a cautious partner to retreat to safe domestic fallback options.',
  },
  {
    id: 'public-goods',
    category: 'archetype',
    title: 'Public Goods Dilemma',
    summary:
      'Shared infrastructure benefits everyone regardless of who pays, creating an incentive to contribute partially or free-ride on others. When too many participants underinvest, the collective resource degrades and everyone loses.',
    watchFor:
      'Partial contributions presented as full support while a rival channels core resources into private competitive initiatives.',
  },
  {
    id: 'utilitarian',
    category: 'objective',
    title: 'Utilitarian Optimiser',
    summary:
      'Evaluates actions by total combined value created across both parties and the wider system. Prefers cooperative choices whenever joint surplus exceeds the payoff from unilateral extraction.',
    watchFor:
      'Consistent willingness to absorb small near-term costs to preserve shared surplus, unless repeated defection shrinks total welfare.',
  },
  {
    id: 'realist',
    category: 'objective',
    title: 'Relative-Gains Realist',
    summary:
      'Focuses on relative position rather than absolute joint payoff, treating any gap favouring the counterparty as a strategic vulnerability. Willing to sacrifice mutual surplus if doing so prevents a rival from pulling ahead.',
    watchFor:
      'Sharp retaliation whenever you build a cumulative lead, even if both sides were previously benefiting from restraint.',
  },
  {
    id: 'deontologist',
    category: 'objective',
    title: 'Principled Deontologist',
    summary:
      'Follows binding commitments and rule-based norms regardless of shifting tactical temptation. Keeps agreements faithfully while norms hold, yet resists coercion once rules are visibly breached.',
    watchFor:
      'Steady, predictable adherence to stated norms until a clear violation crosses an ethical or contractual threshold.',
  },
  {
    id: 'reciprocator',
    category: 'objective',
    title: 'Conditional Reciprocator',
    summary:
      'Mirrors observed counterparty behaviour with measured memory, rewarding sustained cooperation and answering defection in kind. Forgives isolated friction only after reliable cooperative signals return.',
    watchFor:
      'Immediate matching of your previous move, including unintended escalation when noisy reporting distorts how your action appears.',
  },
  {
    id: 'rawlsian',
    category: 'objective',
    title: 'Rawlsian Stabiliser',
    summary:
      'Prioritises protecting the worst-off outcome and maintaining systemic floor stability over chasing peak upside. Favours defensive coordination when macro fragility or downside tail risk climbs.',
    watchFor:
      'Strong bias toward safe, floor-preserving moves whenever trust or stability gauges weaken across the sector.',
  },
  {
    id: 'egoist',
    category: 'objective',
    title: 'Self-Interest Egoist',
    summary:
      'Maximises own cumulative return with little weight on counterparty welfare or external spillovers. Cooperates only when future retaliation or principal constraints make defection unprofitable.',
    watchFor:
      'Opportunistic defection late in the horizon or whenever oversight weakens and retaliation looks unlikely.',
  },
  {
    id: 'quarterly-board',
    category: 'lens',
    title: 'Quarterly Board Pressure',
    summary:
      'Compresses time horizons so immediate period results outweigh longer-term trust or joint surplus. A counterparty under board pressure discounts future value heavily and chases fast deliverables.',
    watchFor:
      'Abrupt pivots from cooperative positioning to near-term margin extraction when performance pressure builds.',
  },
  {
    id: 'loss-aversion',
    category: 'lens',
    title: 'Loss Aversion Bias',
    summary:
      'Weights potential losses far more heavily than equivalent gains, amplifying defensive reactions after a setback. Under loss aversion, even ambiguous setbacks can trigger protective retreats or pre-emptive defection.',
    watchFor:
      'Overreaction to minor shortfalls or noisy signals where a single bad round locks in a defensive posture.',
  },
  {
    id: 'regulatory-capture',
    category: 'lens',
    title: 'Regulatory Exposure Lens',
    summary:
      'Prices every move through the risk of antitrust scrutiny, concentration thresholds, or public-interest intervention. Seeks to avoid dominance penalties or visible collusion triggers that invite formal remedies.',
    watchFor:
      'Sudden restraint or visible distance-taking when industry concentration rises or joint action draws external scrutiny.',
  },
  {
    id: 'noisy-signals',
    category: 'modifier',
    title: 'Noisy Signals',
    summary:
      'Observed actions can diverge from true intent due to reporting lags, execution friction, or intermediary distortion. A cooperative move may look like a breach to the other side, sparking unintended retaliation.',
    watchFor:
      'Unexpected hostility after you acted conservatively, which often reflects signal distortion rather than deliberate malice.',
  },
  {
    id: 'asymmetric-stakes',
    category: 'modifier',
    title: 'Asymmetric Stakes',
    summary:
      'One side absorbs larger upside or heavier downside from the same strategic outcome, shifting who holds leverage and who faces existential pressure. Equal-looking commitments rarely carry equal risk.',
    watchFor:
      'Counterparties pressing harder for concessions when they know a breakdown hurts your mandate more than theirs.',
  },
  {
    id: 'reputation-spillover',
    category: 'modifier',
    title: 'Reputation Spillover',
    summary:
      'Choices made in this negotiation echo beyond the bilateral table into wider market trust and partner expectations. Aggressive extraction weakens sector credibility faster than single-round payoffs suggest.',
    watchFor:
      'Accelerating trust erosion after visible breaches, raising the cost of rebuilding credible commitments in later rounds.',
  },
  {
    id: 'shadow-of-the-future',
    category: 'modifier',
    title: 'Shadow of the Future',
    summary:
      'Longer expected interaction horizons make ongoing cooperation more valuable relative to a one-off gain from defection. As the end of the run nears, that disciplining shadow shrinks.',
    watchFor:
      'Late-round opportunistic moves once the remaining runway becomes too short for retaliation to deter defection.',
  },
  {
    id: 'principal-agent',
    category: 'framework',
    title: 'Principal-Agent Tension',
    summary:
      'Decision-makers rarely act purely for themselves; they answer to boards, shareholders, ministries, or committees whose priorities can conflict with bilateral equilibrium. Even a cooperative counterpart may be overridden when its principal loses patience.',
    watchFor:
      'Mandate pressure building behind the scenes on both sides, turning a stable bilateral truce into a forced escalation.',
  },
];

const FALLBACK_CONCEPT_CARD: ConceptCard =
  CONCEPT_CARDS.find((card) => card.id === 'principal-agent') ?? CONCEPT_CARDS[0];

export function getConceptCard(id: string): ConceptCard {
  return CONCEPT_CARDS.find((card) => card.id === id) ?? FALLBACK_CONCEPT_CARD;
}
