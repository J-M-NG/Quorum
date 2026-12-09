import type { PhilosopherId, PhilosopherProfile } from '../engine/types';

export const PHILOSOPHERS: Record<PhilosopherId, PhilosopherProfile> = {
  aristotle: {
    id: 'aristotle',
    name: 'Aristotle',
    era: '384 to 322 BCE',
    tradition: 'Virtue Ethics',
    coreThesis:
      'Good judgement is a habit, not a checklist. Aristotle argues that practical wisdom (phronesis) comes from steady character and aiming for genuine human flourishing (eudaimonia), instead of chasing compliance or quick wins.',
    keyTension:
      'Restraint can look like weakness when rivals reward blunt opportunism. Drop your standards for a tactical edge, though, and you start hollowing out the civic order you set out to protect.',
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
      'Moral duty rests on rules that apply to everyone without exception. For Kant, you cannot treat people or institutions as disposable tools just because it helps you win an argument or close a deal.',
    keyTension:
      'Sticking to your duty keeps your integrity intact under pressure, even when breaking a rule once might stop a heavy immediate loss.',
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
      'Judge a policy by what it actually produces for everyone affected, counted impartially. Mill favours choices that leave the whole group better off over time, instead of handing out narrow wins to insiders.',
    keyTension:
      'Adding up outcomes makes big trade-offs plain to see, but pure arithmetic can tempt you into overriding minority rights or firm norms whenever the totals look good.',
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
      'Test any system by asking whether you would design it without knowing where you would land inside it. Rawls insists on basic liberties for all, allowing inequalities only when they improve the lot of the least advantaged.',
    keyTension:
      'Holding a firm floor stops exploitative deals, though it can stall talks with stronger counterparties who expect you to give ground.',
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
      'Start with how power actually works, not how moralists wish it worked. Machiavelli focuses on survival, credible leverage, and keeping an institution standing when rivals are ready to exploit softness.',
    keyTension:
      'Hard-headed realism stops you from being walked over, but if pre-emptive defection becomes your default, distrust spreads and everyone ends up trapped in a rougher game.',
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
      'Public life depends on people acting together and thinking for themselves. Arendt demands that office-holders answer personally for their choices instead of hiding behind procedure or a narrow brief.',
    keyTension:
      'Speaking from independent judgement keeps public accountability honest, even when it puts you on a collision course with principals who just want obedience.',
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
      'Durable communities are built on mutual trust (xin), shared norms of conduct (li), and taking your role seriously. In Confucian thought, real authority comes from setting an example, not from forcing compliance.',
    keyTension:
      'Honouring your obligations keeps partnerships alive for the long haul, but it comes under heavy strain when the other side treats your restraint as a free pass to take more.',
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
      'Every fixed framework only sees part of the picture. Zhuangzi values staying alert to changing conditions, dropping brittle dogma, and moving with the grain of events as they unfold.',
    keyTension:
      'Shifting perspective catches blind spots that rigid doctrines miss. Push detachment too far, however, and it starts to look like opportunism to partners who need to know where you stand.',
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
      'Do not wait around for a single perfect blueprint of justice. Sen focuses on open public debate and practical reforms that expand the real freedoms people have to live lives they actually value.',
    keyTension:
      'Comparing real options lets competing values coexist without gridlock, though it can frustrate people who want one clean rule to settle a high-stakes fight.',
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
