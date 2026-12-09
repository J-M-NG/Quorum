import type { PhilosopherId, PhilosopherProfile } from '../engine/types';

export const PHILOSOPHERS: Record<PhilosopherId, PhilosopherProfile> = {
  aristotle: {
    id: 'aristotle',
    name: 'Aristotle',
    era: '384 to 322 BCE',
    tradition: 'Virtue Ethics',
    coreThesis:
      'Good judgement is a habit you build over time, not a list of rules. Aristotle says steady character and practical wisdom matter more than chasing quick wins.',
    keyTension:
      'Showing restraint can look weak when rivals grab every advantage. Drop your standards to keep up, though, and you end up breaking the trust you wanted to protect.',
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
      'Rules should apply to everyone equally, with no special exceptions. For Kant, you must treat people fairly in their own right, never as tools to get what you want.',
    keyTension:
      'Sticking to your principles keeps your word intact under pressure, even when bending a rule once could save you from a heavy loss.',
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
      'Judge every choice by the real results it brings for everyone affected. Mill backs policies that leave the whole group better off in the long run, not just a few insiders.',
    keyTension:
      'Counting total outcomes makes big trade-offs clear, but pure numbers can tempt you to sacrifice a smaller group whenever the overall score looks good.',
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
      'Test any system by asking if you would build it without knowing where you would end up inside it. Rawls says everyone deserves basic fairness, and gaps are only right if they help the worst off.',
    keyTension:
      'Holding a firm floor stops unfair deals, though it can slow down talks with stronger rivals who expect you to give ground.',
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
      'Start with how power really works, not how you wish it worked. Machiavelli focuses on survival, real leverage, and holding your ground when rivals are ready to exploit weakness.',
    keyTension:
      'Hard-headed realism keeps you from being pushed around. Strike first too often, though, and distrust spreads until everyone is stuck in a tougher fight.',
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
      'Public life works only when people think for themselves and act together. Arendt insists that leaders answer personally for their choices instead of hiding behind rules or orders.',
    keyTension:
      'Using your own judgement keeps public life honest, even when it puts you at odds with bosses who simply want you to fall in line.',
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
      'Strong communities run on trust, shared habits of respect, and taking your role seriously. For Confucius, real authority comes from setting a good example, not forcing people to obey.',
    keyTension:
      'Keeping your word helps partnerships last, but it gets hard to sustain when the other side treats your restraint as a chance to take more.',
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
      'No single viewpoint shows the whole truth. Zhuangzi favours staying alert to change, letting go of rigid habits, and working with events as they actually unfold.',
    keyTension:
      'Changing your view helps you spot blind spots that rigid thinkers miss. Stay too detached, though, and partners may think you stand for nothing.',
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
      'Do not wait for a perfect blueprint of justice before acting. Sen focuses on open debate and practical steps that give people more real freedom to live well.',
    keyTension:
      'Comparing real options helps competing views live side by side, though it can frustrate people who want one simple rule to settle a dispute.',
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
