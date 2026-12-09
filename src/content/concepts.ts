import type { ConceptCard } from '../engine/types';

export const CONCEPT_CARDS: ConceptCard[] = [
  {
    id: 'prisoners-dilemma',
    category: 'archetype',
    title: "Prisoner's Dilemma",
    summary:
      'Both sides do better if they hold back, yet each is tempted to break ranks for a quick unilateral gain. Without credible enforcement or a long horizon, narrow self-interest drags both players into mutual loss.',
    watchFor:
      'Early concessions followed by sudden opportunism once a counterparty comes under pressure to show fast results.',
  },
  {
    id: 'stag-hunt',
    category: 'archetype',
    title: 'Stag Hunt',
    summary:
      'Committing together unlocks the biggest prize, while a smaller fallback stays open on your own. Neither side gains by betraying a committed partner; the real risk is doubting that the other will actually move with you.',
    watchFor:
      'Mixed signals or missed milestones that push a cautious partner back towards a safe solo fallback.',
  },
  {
    id: 'public-goods',
    category: 'archetype',
    title: 'Public Goods Dilemma',
    summary:
      'Shared infrastructure benefits everyone no matter who pays for it, tempting participants to chip in half-heartedly or free-ride. When too many hold back, the common resource runs down and everyone pays the price.',
    watchFor:
      'Token contributions dressed up as full support while a rival pours its real budget into private competitive bets.',
  },
  {
    id: 'ultimatum',
    category: 'archetype',
    title: 'Ultimatum Bargaining',
    summary:
      'One side proposes how to split a shared surplus and the other decides whether to take it or walk away. Push too far past what looks fair and the responder may reject the deal, even if saying yes would leave them better off in cash terms.',
    watchFor:
      'Take-it-or-leave-it demands under tight deadlines that test whether the other side values fairness and reputation over immediate cash.',
  },
  {
    id: 'hawk-dove',
    category: 'archetype',
    title: 'Hawk-Dove Brinkmanship',
    summary:
      'Two rivals fight over the same prize. Yielding keeps the peace at a modest cost, escalating wins outright if the other side blinks, and mutual escalation inflicts heavy damage on both. Credible resolve counts, though stubbornness on both sides ends in a crash.',
    watchFor:
      'Public escalations designed to convince you that the other side cannot back down without losing its internal mandate.',
  },
  {
    id: 'signalling',
    category: 'archetype',
    title: 'Costly Signalling',
    summary:
      'When true intent or quality is hidden, verbal promises are cheap to fake and easy to ignore. Only verifiable moves that carry a real cost or binding liability separate genuine commitment from bluffing.',
    watchFor:
      'Polished public assurances paired with resistance to independent checks, binding covenants, or open disclosure.',
  },
  {
    id: 'sealed-bid-auction',
    category: 'archetype',
    title: 'Sealed-Bid Auction',
    summary:
      "Rivals submit confidential bids for scarce assets without seeing what others are offering. Overpaying just to shut competitors out triggers the winner's curse, turning a win at the table into years of capital destruction.",
    watchFor:
      'Aggressive pre-emptive bids driven by fear of being locked out instead of disciplined return thresholds.',
  },
  {
    id: 'utilitarian',
    category: 'objective',
    title: 'Utilitarian Optimiser',
    summary:
      'Judges each move by the total value created across both parties and the wider system. Favours cooperation whenever the joint payoff beats what either side could grab alone.',
    watchFor:
      'Willingness to absorb small short-term hits to protect shared surplus, right up until repeated defection shrinks the whole pie.',
  },
  {
    id: 'realist',
    category: 'objective',
    title: 'Relative-Gains Realist',
    summary:
      'Cares about relative standing above absolute payoff, treating any gap in your favour as a strategic threat. Prepared to burn mutual surplus if that stops a rival from pulling ahead.',
    watchFor:
      'Sharp retaliation whenever you build a cumulative lead, even if both sides were profiting from restraint.',
  },
  {
    id: 'deontologist',
    category: 'objective',
    title: 'Principled Deontologist',
    summary:
      'Sticks to binding commitments and rule-based norms despite shifting tactical temptation. Keeps agreements faithfully while the rules hold, then pushes back hard once a norm is visibly broken.',
    watchFor:
      'Steady, predictable adherence to stated rules right up until a clear breach crosses an ethical or contractual line.',
  },
  {
    id: 'reciprocator',
    category: 'objective',
    title: 'Conditional Reciprocator',
    summary:
      'Mirrors what you actually do with a clear memory, rewarding steady cooperation and answering defection in kind. Forgives an isolated slip only after reliable cooperative moves return.',
    watchFor:
      'Direct matching of your last move, including accidental escalation when noisy reporting distorts how your choice looked.',
  },
  {
    id: 'rawlsian',
    category: 'objective',
    title: 'Rawlsian Stabiliser',
    summary:
      'Focuses on protecting the worst-off outcome and holding a stable floor ahead of chasing peak upside. Leans towards defensive coordination whenever fragility or downside risk climbs.',
    watchFor:
      'A strong preference for safe, floor-preserving moves as soon as trust or stability dips across the sector.',
  },
  {
    id: 'egoist',
    category: 'objective',
    title: 'Self-Interest Egoist',
    summary:
      'Chases its own cumulative return with little regard for the other side or wider spillovers. Cooperates only while future retaliation or principal oversight makes defection a bad bet.',
    watchFor:
      'Opportunistic defection late in the run, or whenever monitoring slips and retaliation looks unlikely.',
  },
  {
    id: 'virtue-steward',
    category: 'objective',
    title: 'Virtue Steward',
    summary:
      'Puts institutional integrity, long-term sector health, and trustworthy conduct ahead of tactical extraction. Holds cooperative standards under moderate pressure while refusing to excuse reckless norm-breaking.',
    watchFor:
      'A steady bias towards durable, trust-building moves and measured restraint even when a quick grab is on the table.',
  },
  {
    id: 'opportunist',
    category: 'objective',
    title: 'Tactical Opportunist',
    summary:
      'Switches quickly between friendly cooperation and sharp extraction depending on where the immediate leverage sits. Tests trust early when it is cheap, then defects abruptly once oversight loosens or the end-game approaches.',
    watchFor:
      'Warm cooperative gestures in low-stakes rounds followed by sudden defection as soon as your exposure grows.',
  },
  {
    id: 'quarterly-board',
    category: 'lens',
    title: 'Quarterly Board Pressure',
    summary:
      "Shortens time horizons so this quarter's numbers outweigh long-term trust or joint surplus. Under board pressure, a counterparty discounts future value heavily and chases fast deliverables.",
    watchFor:
      'Sudden pivots from cooperative positioning to near-term margin grabs as performance pressure mounts.',
  },
  {
    id: 'loss-aversion',
    category: 'lens',
    title: 'Loss Aversion Bias',
    summary:
      'Feels potential losses far more sharply than equivalent gains, amplifying defensive reactions after a hit. Even an ambiguous setback can trigger a protective retreat or pre-emptive defection.',
    watchFor:
      'Overreaction to minor shortfalls or noisy signals, where one bad round locks in a defensive posture.',
  },
  {
    id: 'regulatory-capture',
    category: 'lens',
    title: 'Regulatory Exposure Lens',
    summary:
      'Filters every move through the risk of antitrust scrutiny, concentration limits, or public-interest intervention. Tries to avoid dominance penalties or visible collusion triggers that invite formal remedies.',
    watchFor:
      'Sudden restraint or public distance-taking when industry concentration rises or joint action draws outside scrutiny.',
  },
  {
    id: 'overconfidence',
    category: 'lens',
    title: 'Overconfidence Bias',
    summary:
      'Overrates its own bargaining leverage, execution edge, or stamina in a stand-off. Leads decision-makers to brush off retaliation risk, press aggressive demands, and underprice tail losses.',
    watchFor:
      'Repeated escalation or aggressive bidding despite rising friction and clear proof that the other side is not blinking.',
  },
  {
    id: 'institutional-inertia',
    category: 'lens',
    title: 'Institutional Inertia',
    summary:
      'Sticks closely to old habits, legacy processes, and committee consensus instead of adapting quickly. Slows both retaliation against defection and recovery once a breakdown sets in.',
    watchFor:
      'Slow reactions after you shift strategy, with the counterparty repeating its old posture for several rounds before adjusting.',
  },
  {
    id: 'noisy-signals',
    category: 'modifier',
    title: 'Noisy Signals',
    summary:
      'What the other side sees does not always match what you meant, thanks to reporting lags, operational friction, or middlemen. A cautious move can look like a breach and spark unintended retaliation.',
    watchFor:
      'Surprise hostility right after you played it safe, which often points to signal distortion instead of deliberate malice.',
  },
  {
    id: 'asymmetric-stakes',
    category: 'modifier',
    title: 'Asymmetric Stakes',
    summary:
      'One side stands to gain or lose much more from the same outcome, shifting who holds leverage and who faces real danger. Commitments that look equal on paper rarely carry equal risk.',
    watchFor:
      'Counterparties pushing harder for concessions when they know a breakdown hurts your mandate more than theirs.',
  },
  {
    id: 'reputation-spillover',
    category: 'modifier',
    title: 'Reputation Spillover',
    summary:
      'Choices at this table carry past the room into wider market trust and partner expectations. Aggressive extraction damages sector credibility faster than single-round numbers suggest.',
    watchFor:
      'Rapid trust erosion after visible breaches, making credible commitments much more expensive to rebuild later.',
  },
  {
    id: 'shadow-of-the-future',
    category: 'modifier',
    title: 'Shadow of the Future',
    summary:
      'When both sides expect to deal with each other for a long time, ongoing cooperation beats a one-off defection. As the end of the run approaches, that disciplining shadow fades.',
    watchFor:
      'Late-round opportunistic moves once the remaining runway is too short for retaliation to hurt.',
  },
  {
    id: 'exit-option',
    category: 'modifier',
    title: 'Outside Exit Option',
    summary:
      'Gives a party a credible fallback outside the current deal, raising the floor below which it will walk away. Strong outside options cut patience for lopsided terms and sharpen bargaining power.',
    watchFor:
      'Firmer red lines and less tolerance for one-sided offers when a counterparty can move its capital elsewhere.',
  },
  {
    id: 'third-party-audit',
    category: 'modifier',
    title: 'Third-Party Audit',
    summary:
      'Brings in independent verification that clears up ambiguity and raises the cost of hidden defection or misleading claims. Open scrutiny rewards verifiable commitment and leaves little room for covert opportunism.',
    watchFor:
      'Stiffer reputational and financial penalties for covert defection or bluffing once independent monitors check every round.',
  },
  {
    id: 'capital-lock-in',
    category: 'modifier',
    title: 'Capital Lock-In',
    summary:
      'Heavy upfront spending and sunk infrastructure make switching costly once paths split. Early commitments cast a long shadow across later rounds.',
    watchFor:
      'Steeper penalties for late course changes and sharper exposure if a partner walks away from a shared build.',
  },
  {
    id: 'winner-takes-most',
    category: 'modifier',
    title: 'Winner-Takes-Most Dynamics',
    summary:
      'Network effects, scale advantages, or exclusive rights funnel most of the reward to the leader instead of splitting it evenly. That raises both the prize for moving early and the risk of runaway market concentration.',
    watchFor:
      'Fierce early races for share that push concentration gauges up and raise the danger of monopoly capture.',
  },
  {
    id: 'principal-agent',
    category: 'framework',
    title: 'Principal-Agent Tension',
    summary:
      'Decision-makers rarely act purely for themselves; they answer to boards, shareholders, ministries, or committees whose priorities can clash with a stable deal. Even a cooperative counterpart can be overruled when its principal runs out of patience.',
    watchFor:
      'Mandate pressure building behind the scenes on both sides, turning a workable truce into a forced escalation.',
  },
];

const FALLBACK_CONCEPT_CARD: ConceptCard =
  CONCEPT_CARDS.find((card) => card.id === 'principal-agent') ?? CONCEPT_CARDS[0];

export function getConceptCard(id: string): ConceptCard {
  return CONCEPT_CARDS.find((card) => card.id === id) ?? FALLBACK_CONCEPT_CARD;
}
