import type { ConceptCard } from '../engine/types';

export const CONCEPT_CARDS: ConceptCard[] = [
  {
    id: 'prisoners-dilemma',
    category: 'archetype',
    title: "Prisoner's Dilemma",
    summary:
      'Both sides win if they stick together, yet each is tempted to cheat for a quick gain. Without real enforcement or a long-term relationship, self-interest drags both sides into a worse outcome.',
    watchFor:
      'Early cooperation followed by a sudden grab once the other side feels pressure to show quick results.',
  },
  {
    id: 'stag-hunt',
    category: 'archetype',
    title: 'Stag Hunt',
    summary:
      'Working together unlocks the biggest prize, while a smaller, safer option stays open on your own. Neither side gains by betraying a partner; the real risk is losing faith that the other will stick with you.',
    watchFor:
      'Mixed signals or missed targets that push a cautious partner back to playing it safe alone.',
  },
  {
    id: 'public-goods',
    category: 'archetype',
    title: 'Public Goods Dilemma',
    summary:
      'Shared systems help everyone no matter who pays, which tempts people to hold back and free-ride. When too many players chip in too little, the shared resource runs down and everyone loses.',
    watchFor:
      'Small token payments dressed up as full support while a rival spends its real budget on private gains.',
  },
  {
    id: 'ultimatum',
    category: 'archetype',
    title: 'Ultimatum Bargaining',
    summary:
      'One side offers a split of the prize and the other can take it or walk away with nothing. Push too far past what feels fair and the other side will reject the deal, even if saying yes would pay them more.',
    watchFor:
      'Take-it-or-leave-it offers under tight deadlines that test whether the other side cares more about fairness than cash.',
  },
  {
    id: 'hawk-dove',
    category: 'archetype',
    title: 'Hawk-Dove Brinkmanship',
    summary:
      'Two rivals fight over the same prize. Backing down keeps the peace at a small cost, pushing hard wins if the other side blinks, and both pushing hard causes heavy damage all round.',
    watchFor:
      'Loud public threats meant to convince you that the other side cannot back down without losing face at home.',
  },
  {
    id: 'signalling',
    category: 'archetype',
    title: 'Costly Signalling',
    summary:
      'When true intent is hidden, spoken promises are cheap to fake and easy to ignore. Only clear actions that carry a real cost or binding risk separate genuine commitment from bluffing.',
    watchFor:
      'Smooth public promises paired with pushback against outside checks, binding rules, or open books.',
  },
  {
    id: 'sealed-bid-auction',
    category: 'archetype',
    title: 'Sealed-Bid Auction',
    summary:
      "Rivals put in secret bids for a scarce prize without seeing what others offer. Overpaying just to beat the room triggers the winner's curse, turning victory into years of heavy losses.",
    watchFor:
      'Aggressive bids driven by fear of missing out instead of what the asset is actually worth.',
  },
  {
    id: 'utilitarian',
    category: 'objective',
    title: 'Utilitarian Optimiser',
    summary:
      'Judges each move by the total value it creates for both sides and everyone else affected. Favours working together whenever the shared gain beats what either side could grab alone.',
    watchFor:
      'Willingness to take small short-term hits to protect the wider gain, right up until repeated cheating shrinks the whole pie.',
  },
  {
    id: 'realist',
    category: 'objective',
    title: 'Relative-Gains Realist',
    summary:
      'Cares more about staying ahead of you than about the total prize, treating any lead you build as a threat. Ready to burn shared value if that stops a rival from pulling ahead.',
    watchFor:
      'Sharp pushback whenever you pull ahead on points, even when both sides were doing well from cooperation.',
  },
  {
    id: 'deontologist',
    category: 'objective',
    title: 'Principled Deontologist',
    summary:
      'Sticks to firm rules and written promises even when cheating looks tempting. Keeps deals faithfully while the rules hold, then pushes back hard once a clear line is crossed.',
    watchFor:
      'Steady, predictable rule-keeping right up until a visible breach crosses a clear ethical or legal line.',
  },
  {
    id: 'reciprocator',
    category: 'objective',
    title: 'Conditional Reciprocator',
    summary:
      'Mirrors what you do with a clear memory, rewarding steady cooperation and answering cheating in kind. Forgives a single slip only after reliable cooperative moves return.',
    watchFor:
      'Direct copying of your last move, including accidental clashes when poor information makes a safe move look hostile.',
  },
  {
    id: 'rawlsian',
    category: 'objective',
    title: 'Rawlsian Stabiliser',
    summary:
      'Focuses on avoiding the worst-case outcome and keeping a safe floor before chasing big upside. Leans towards cautious teamwork whenever risk or instability rises.',
    watchFor:
      'A strong pull towards safe, steady moves as soon as trust or stability starts to dip.',
  },
  {
    id: 'egoist',
    category: 'objective',
    title: 'Self-Interest Egoist',
    summary:
      'Chases its own score with little thought for you or anyone else affected. Cooperates only while the threat of pushback or oversight makes cheating a bad bet.',
    watchFor:
      'Selfish moves late in the run, or whenever oversight slips and retaliation looks unlikely.',
  },
  {
    id: 'virtue-steward',
    category: 'objective',
    title: 'Virtue Steward',
    summary:
      'Puts trust, long-term health, and honest conduct ahead of quick grabs. Holds cooperative standards under moderate pressure while refusing to excuse reckless rule-breaking.',
    watchFor:
      'A steady habit of trust-building moves and calm restraint even when a quick win is sitting on the table.',
  },
  {
    id: 'opportunist',
    category: 'objective',
    title: 'Tactical Opportunist',
    summary:
      'Switches quickly between friendly teamwork and sharp self-interest depending on who holds the upper hand. Plays nice early when it is cheap, then breaks ranks once oversight loosens or the end nears.',
    watchFor:
      'Warm cooperative moves in low-stakes rounds followed by sudden betrayal as soon as you leave yourself open.',
  },
  {
    id: 'quarterly-board',
    category: 'lens',
    title: 'Quarterly Board Pressure',
    summary:
      "Shortens time horizons so this quarter's numbers matter more than long-term trust. Under board pressure, a counterpart values future gains less and chases fast wins.",
    watchFor:
      'Sudden shifts from steady cooperation to quick profit grabs as performance pressure builds.',
  },
  {
    id: 'loss-aversion',
    category: 'lens',
    title: 'Loss Aversion Bias',
    summary:
      'Feels losses much more sharply than equal gains, which fuels defensive reactions after a hit. Even an unclear setback can trigger a protective retreat or a pre-emptive strike.',
    watchFor:
      'Overreaction to small shortfalls or unclear signals, where one bad round locks in a defensive stance.',
  },
  {
    id: 'regulatory-capture',
    category: 'lens',
    title: 'Regulatory Exposure Lens',
    summary:
      'Judges every move by the risk of antitrust action, market-share caps, or government step-in. Tries to avoid penalties or anything that looks like illegal collusion.',
    watchFor:
      'Sudden caution or public distance-taking when market concentration rises or joint action draws outside scrutiny.',
  },
  {
    id: 'overconfidence',
    category: 'lens',
    title: 'Overconfidence Bias',
    summary:
      'Overrates its own strength, skill, or staying power in a stand-off. Leads leaders to brush off retaliation risk, make bold demands, and ignore worst-case losses.',
    watchFor:
      'Repeated escalation or aggressive bidding despite rising friction and clear proof that the other side is not blinking.',
  },
  {
    id: 'institutional-inertia',
    category: 'lens',
    title: 'Institutional Inertia',
    summary:
      'Sticks to old habits, slow processes, and committee agreement instead of changing fast. Slows down both retaliation against cheating and recovery once trust breaks.',
    watchFor:
      'Slow reactions after you change course, with the other side repeating its old move for several rounds before adjusting.',
  },
  {
    id: 'noisy-signals',
    category: 'modifier',
    title: 'Noisy Signals',
    summary:
      'What the other side sees does not always match what you meant, due to delays, mix-ups, or middlemen. A careful move can look like a breach and spark accidental pushback.',
    watchFor:
      'Surprise hostility right after you played it safe, which often points to a misread signal instead of bad faith.',
  },
  {
    id: 'asymmetric-stakes',
    category: 'modifier',
    title: 'Asymmetric Stakes',
    summary:
      'One side stands to gain or lose much more from the same result, shifting who holds leverage and who faces real danger. Promises that look equal on paper rarely carry equal risk.',
    watchFor:
      'Rivals pushing harder for concessions when they know a breakdown hurts your position more than theirs.',
  },
  {
    id: 'reputation-spillover',
    category: 'modifier',
    title: 'Reputation Spillover',
    summary:
      'Choices at this table carry past the room into wider market trust and partner expectations. Aggressive grabs hurt your standing across the sector faster than one round of numbers shows.',
    watchFor:
      'Fast trust loss after visible breaches, making future promises much harder and costlier to prove.',
  },
  {
    id: 'shadow-of-the-future',
    category: 'modifier',
    title: 'Shadow of the Future',
    summary:
      'When both sides expect to deal with each other for a long time, steady teamwork beats a one-off betrayal. As the end of the run nears, that check on bad behaviour fades.',
    watchFor:
      'Late-round selfish moves once too few rounds remain for retaliation to hurt.',
  },
  {
    id: 'exit-option',
    category: 'modifier',
    title: 'Outside Exit Option',
    summary:
      'Gives one side a real backup plan outside the current deal, raising the point at which it will walk away. Strong backup options cut patience for unfair terms and boost bargaining power.',
    watchFor:
      'Firmer red lines and less patience for one-sided offers when a rival can take its business elsewhere.',
  },
  {
    id: 'third-party-audit',
    category: 'modifier',
    title: 'Third-Party Audit',
    summary:
      'Brings in independent checks that clear up doubt and make hidden cheating or bluffing much costlier. Open scrutiny rewards honest action and leaves little room for quiet tricks.',
    watchFor:
      'Heavier penalties to trust and budget for hidden cheating or bluffing once independent monitors check every round.',
  },
  {
    id: 'capital-lock-in',
    category: 'modifier',
    title: 'Capital Lock-In',
    summary:
      'Heavy upfront spending makes changing course expensive once both sides commit. Early choices carry a long shadow across later rounds.',
    watchFor:
      'Steeper costs for late changes of direction and sharper losses if a partner walks away from a shared project.',
  },
  {
    id: 'winner-takes-most',
    category: 'modifier',
    title: 'Winner-Takes-Most Dynamics',
    summary:
      'Scale advantages or exclusive rights hand most of the prize to the leader instead of splitting it evenly. That raises both the reward for moving first and the risk of a monopoly.',
    watchFor:
      'Fierce early races for market share that push concentration up and raise the danger of one side taking over.',
  },
  {
    id: 'principal-agent',
    category: 'framework',
    title: 'Principal-Agent Tension',
    summary:
      'Leaders rarely act purely for themselves; they answer to boards, voters, ministries, or committees with their own goals. Even a willing partner can be overruled when its bosses lose patience.',
    watchFor:
      'Pressure building behind the scenes on both sides, turning a workable truce into a forced clash.',
  },
];

const FALLBACK_CONCEPT_CARD: ConceptCard =
  CONCEPT_CARDS.find((card) => card.id === 'principal-agent') ?? CONCEPT_CARDS[0];

export function getConceptCard(id: string): ConceptCard {
  return CONCEPT_CARDS.find((card) => card.id === id) ?? FALLBACK_CONCEPT_CARD;
}
