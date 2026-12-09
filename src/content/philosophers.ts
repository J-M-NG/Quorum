import type { PhilosopherId, PhilosopherProfile } from '../engine/types';

export const PHILOSOPHERS: Record<PhilosopherId, PhilosopherProfile> = {
  aristotle: {
    id: 'aristotle',
    name: 'Aristotle',
    era: '384 to 322 BCE',
    tradition: 'Virtue Ethics',
    coreThesis:
      'Ethical leadership is forged through practical wisdom (phronesis) and steady habits of character, aiming at human flourishing (eudaimonia) rather than narrow compliance or short-term gain.',
    keyTension:
      'Virtuous restraint can look like weakness when rivals reward aggressive opportunism, yet abandoning character for tactical advantage corrodes the very civic order it claims to defend.',
    signatureQuote:
      'We become just by doing just acts, temperate by doing temperate acts, brave by doing brave acts.',
    citation: 'Nicomachean Ethics, Book II, Chapter 1 (c. 340 BCE)',
  },
  kant: {
    id: 'kant',
    name: 'Immanuel Kant',
    era: '1724 to 1804',
    tradition: 'Deontological Ethics',
    coreThesis:
      'Moral duty rests on universal rational principles that bind every agent equally, forbidding the use of other people or institutions merely as instruments for strategic advantage.',
    keyTension:
      'Uncompromising fidelity to duty preserves moral integrity even under pressure, but refuses to bend a rule even when a calculated exception might avert severe immediate losses.',
    signatureQuote:
      'Act in such a way that you treat humanity, whether in your own person or in the person of any other, never merely as a means to an end, but always at the same time as an end.',
    citation: 'Groundwork of the Metaphysics of Morals (1785)',
  },
  mill: {
    id: 'mill',
    name: 'John Stuart Mill',
    era: '1806 to 1873',
    tradition: 'Classical Utilitarianism',
    coreThesis:
      'Policies and strategic choices should be judged impartially by their net consequences for aggregate welfare, favouring durable shared surplus over partisan or parochial wins.',
    keyTension:
      'Weighing outcomes across all affected stakeholders clarifies systemic trade-offs, yet pure aggregation risks sacrificing minority protections or binding norms whenever the sums appear favourable.',
    signatureQuote:
      'Actions are right in proportion as they tend to promote happiness, wrong as they tend to produce the reverse of happiness.',
    citation: 'Utilitarianism, Chapter 2 (1861)',
  },
  rawls: {
    id: 'rawls',
    name: 'John Rawls',
    era: '1921 to 2002',
    tradition: 'Justice as Fairness',
    coreThesis:
      'Fair institutions are those that rational agents would endorse behind a veil of ignorance, ensuring basic liberties and arranging inequalities only to the greatest benefit of the least advantaged.',
    keyTension:
      'Insisting on a protective floor prevents exploitative bargains, but can provoke deadlock with powerful counterparties who expect asymmetric concessions.',
    signatureQuote:
      'Justice is the first virtue of social institutions, as truth is of systems of thought.',
    citation: 'A Theory of Justice, Chapter 1 (1971)',
  },
  machiavelli: {
    id: 'machiavelli',
    name: 'Niccolo Machiavelli',
    era: '1469 to 1527',
    tradition: 'Political Realism',
    coreThesis:
      'Effective stewardship begins with the world as it actually operates rather than as moralists wish it to be, requiring unsentimental attention to power, survival, and credible leverage.',
    keyTension:
      'Hard-headed pragmatism shields an institution from naive exploitation, yet normalising pre-emptive defection can trigger mutual distrust and trap every actor in a harsher equilibrium.',
    signatureQuote:
      'A ruler who wishes to maintain his power must learn how not to be good, and to use or not use that knowledge according to necessity.',
    citation: 'The Prince, Chapter XV (1532)',
  },
  arendt: {
    id: 'arendt',
    name: 'Hannah Arendt',
    era: '1906 to 1975',
    tradition: 'Civic Republicanism & Responsibility',
    coreThesis:
      'Political life depends on plural public action and independent judgement, demanding that office-holders answer personally for their decisions rather than sheltering behind routine or narrow mandates.',
    keyTension:
      'Speaking and acting from independent civic judgement keeps public accountability alive, yet puts the decision-maker at odds with principals who demand uncritical execution.',
    signatureQuote:
      'Action, as distinguished from fabrication, is never possible in isolation; to be isolated is to be deprived of the capacity to act.',
    citation: 'The Human Condition, Chapter V (1958)',
  },
  confucius: {
    id: 'confucius',
    name: 'Confucius',
    era: '551 to 479 BCE',
    tradition: 'Confucian Role Ethics',
    coreThesis:
      'Stable communities rest on reciprocal trust (xin), ritual propriety (li), and the faithful fulfilment of relational duties, where moral authority grows from example rather than coercion.',
    keyTension:
      'Honouring role obligations and reciprocity sustains long-term partnerships, yet faces acute strain when a counterparty treats restraint as an invitation to extract unilateral concessions.',
    signatureQuote:
      'Do not impose on others what you yourself do not desire.',
    citation: 'Analects, 15.24 (c. 5th century BCE)',
  },
  zhuangzi: {
    id: 'zhuangzi',
    name: 'Zhuangzi',
    era: 'c. 369 to 286 BCE',
    tradition: 'Daoist Perspectivism',
    coreThesis:
      'Every rigid framework reflects a partial vantage point; wise conduct recognises shifting contexts, avoids brittle dogma, and adapts fluidly to the grain of unfolding circumstances.',
    keyTension:
      'Perspective-shifting agility exposes blind spots in fixed doctrines, yet excessive detachment can blur into opportunism when counterparties need dependable commitments.',
    signatureQuote:
      'A path is made by walking on it; things are what they are called.',
    citation: 'Zhuangzi, Chapter 2, Qiwulun (c. 4th century BCE)',
  },
  sen: {
    id: 'sen',
    name: 'Amartya Sen',
    era: 'b. 1933',
    tradition: 'Capabilities & Comparative Justice',
    coreThesis:
      'Rather than waiting for a single perfect blueprint, practical justice advances through public reasoning and comparative reforms that expand the real freedoms people have to lead lives they value.',
    keyTension:
      'Comparative, pluralist reasoning accommodates competing values without paralysis, yet can frustrate actors seeking a single decisive rule to settle high-stakes disputes.',
    signatureQuote:
      'Justice cannot be indifferent to the lives that people can actually live.',
    citation: 'The Idea of Justice, Introduction (2009)',
  },
};

export const PHILOSOPHER_LIST: PhilosopherProfile[] = [
  PHILOSOPHERS.aristotle,
  PHILOSOPHERS.kant,
  PHILOSOPHERS.mill,
  PHILOSOPHERS.rawls,
  PHILOSOPHERS.machiavelli,
  PHILOSOPHERS.arendt,
  PHILOSOPHERS.confucius,
  PHILOSOPHERS.zhuangzi,
  PHILOSOPHERS.sen,
];

/**
 * Returns the PhilosopherProfile for a given PhilosopherId.
 */
export function getPhilosopher(id: PhilosopherId): PhilosopherProfile {
  const profile = PHILOSOPHERS[id];
  if (!profile) {
    throw new Error(`Unknown philosopher id: "${String(id)}"`);
  }
  return profile;
}
