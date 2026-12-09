import { CONCEPT_CARDS } from '../content/concepts';
import type { ConceptCard } from '../engine/types';

export interface FieldGuideViewProps {
  onBackToPlay: () => void;
}

interface ConceptGroup {
  category: ConceptCard['category'];
  heading: string;
}

const CONCEPT_GROUPS: ConceptGroup[] = [
  { category: 'archetype', heading: 'Archetypes' },
  { category: 'objective', heading: 'Philosophical objectives' },
  { category: 'lens', heading: 'Principal lenses' },
  { category: 'modifier', heading: 'Structural modifiers' },
  { category: 'framework', heading: 'Principal-Agent framework' },
];

export function FieldGuideView({ onBackToPlay }: FieldGuideViewProps) {
  return (
    <div className="jm-stack jm-stack--loose">
      <div className="jm-stack jm-stack--tight">
        <ul className="jm-meta" aria-label="Guide scope">
          <li>Reference directory</li>
          <li>{CONCEPT_CARDS.length} concepts</li>
        </ul>
        <h1>Field guide</h1>
        <p>
          Inspect the strategic archetypes, philosophical objectives, principal
          lenses, structural modifiers, and principal-agent dynamics active
          across Quorum runs.
        </p>
        <div className="jm-cluster">
          <button
            type="button"
            className="jm-button jm-button--secondary"
            onClick={onBackToPlay}
          >
            Back to play
          </button>
        </div>
      </div>

      {CONCEPT_GROUPS.map((group) => {
        const cards = CONCEPT_CARDS.filter(
          (card) => card.category === group.category,
        );
        const headingId = `guide-${group.category}`;

        return (
          <section
            key={group.category}
            className="jm-section jm-stack"
            aria-labelledby={headingId}
          >
            <h2 id={headingId}>{group.heading}</h2>
            <ul className="jm-list">
              {cards.map((card) => (
                <li key={card.id} className="jm-stack jm-stack--tight">
                  <strong>{card.title}</strong>
                  <p>{card.summary}</p>
                  <details className="jm-details">
                    <summary>Watch for</summary>
                    <div className="jm-details__text">{card.watchFor}</div>
                  </details>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
