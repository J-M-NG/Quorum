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
    id: 'ultimatum',
    category: 'archetype',
    title: 'Ultimatum Bargaining',
    summary:
      'One side proposes how to divide a shared surplus while the other decides whether to accept or reject the deal outright. Pushing too far past perceived fairness can trigger costly rejection even when accepting would still leave the responder materially better off.',
    watchFor:
      'Take-it-or-leave-it demands under tight deadlines that test whether a counterpart values fairness or reputation above near-term cash.',
  },
  {
    id: 'hawk-dove',
    category: 'archetype',
    title: 'Hawk-Dove Brinkmanship',
    summary:
      'Two rivals contest the same prize where yielding preserves peace at modest cost, escalating wins outright if the counterpart retreats, and simultaneous escalation inflicts severe mutual damage. Credible commitment matters, yet stubbornness on both sides produces collision.',
    watchFor:
      'Visible escalatory moves designed to convince you that the other side cannot back down without losing internal mandate.',
  },
  {
    id: 'signalling',
    category: 'archetype',
    title: 'Costly Signalling',
    summary:
      'When true intent or underlying quality is hidden, verbal promises are cheap to imitate and quickly discounted. Only verifiable actions that carry real cost or binding liability separate genuine commitment from strategic bluffing.',
    watchFor:
      'Polished public assurances paired with resistance to independent verification, binding covenants, or transparent disclosure.',
  },
  {
    id: 'sealed-bid-auction',
    category: 'archetype',
    title: 'Sealed-Bid Auction',
    summary:
      "Rivals submit confidential offers for scarce assets or concessions without seeing competing bids in real time. Overpaying to lock out competitors creates the winner's curse, turning victory at the auction table into long-term capital destruction.",
    watchFor:
      'Aggressive pre-emptive bids justified by fear of exclusion rather than disciplined long-run return thresholds.',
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
    id: 'virtue-steward',
    category: 'objective',
    title: 'Virtue Steward',
    summary:
      'Prioritises institutional integrity, long-term sector stewardship, and trustworthy conduct over tactical exploitation. Sustains cooperative standards even under moderate pressure, while refusing to enable reckless deterioration of shared norms.',
    watchFor:
      'Consistent preference for durable, trust-building moves and measured restraint even when short-term extraction is available.',
  },
  {
    id: 'opportunist',
    category: 'objective',
    title: 'Tactical Opportunist',
    summary:
      'Shifts rapidly between apparent cooperation and sharp extraction depending on where immediate leverage lies. Explores trust early when convenient, then pivots abruptly to defect whenever monitoring weakens or end-game temptation rises.',
    watchFor:
      'Reassuring cooperative gestures in low-stakes rounds followed by sudden defection as soon as exposure grows.',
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
    id: 'overconfidence',
    category: 'lens',
    title: 'Overconfidence Bias',
    summary:
      'Overestimates own bargaining leverage, execution edge, or capacity to outlast a counterpart in a stand-off. Leads decision-makers to discount retaliation risk, press aggressive demands, and underprice downside tail outcomes.',
    watchFor:
      'Repeated escalation or aggressive bidding despite rising friction and clear signs that the counterparty is not backing down.',
  },
  {
    id: 'institutional-inertia',
    category: 'lens',
    title: 'Institutional Inertia',
    summary:
      'Anchors decisions heavily to prior habits, legacy procedures, and committee consensus rather than rapid strategic adaptation. Slows both retaliation against defection and recovery once a breakdown becomes entrenched.',
    watchFor:
      'Delayed reactions after you change strategy, where the counterpart repeats its previous posture for several rounds before adjusting.',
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
    id: 'exit-option',
    category: 'modifier',
    title: 'Outside Exit Option',
    summary:
      'Provides a credible fallback alternative outside the current bilateral table, raising the floor below which a party will walk away. Strong exit options reduce tolerance for lopsided terms and sharpen bargaining leverage.',
    watchFor:
      'Lower patience for exploitative offers and firmer red lines when a counterparty can redeploy capital elsewhere.',
  },
  {
    id: 'third-party-audit',
    category: 'modifier',
    title: 'Third-Party Audit',
    summary:
      'Introduces independent external verification that reduces ambiguity and raises the penalty for hidden defection or misleading claims. Transparent scrutiny rewards verifiable commitment and shrinks the space for quiet opportunism.',
    watchFor:
      'Sharper reputational and payoff penalties for covert defection or bluffing once independent monitors scrutinise every round.',
  },
  {
    id: 'capital-lock-in',
    category: 'modifier',
    title: 'Capital Lock-In',
    summary:
      'Heavy upfront commitments and sunk infrastructure raise switching costs, making mid-course pivots expensive once paths diverge. Early choices cast long structural shadows across later rounds.',
    watchFor:
      'Escalating penalties for late strategic reversals and deeper vulnerability if a partner abandons a shared commitment.',
  },
  {
    id: 'winner-takes-most',
    category: 'modifier',
    title: 'Winner-Takes-Most Dynamics',
    summary:
      'Network effects, scale economies, or exclusive rights concentrate rewards heavily toward the leading actor rather than splitting value evenly. Amplifies both the upside of seizing early share and the danger of runaway market concentration.',
    watchFor:
      'Fierce early races for dominance that drive concentration gauges upward and heighten the risk of monopoly capture.',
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
