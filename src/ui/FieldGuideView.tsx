import { CONCEPT_CARDS } from '../content/concepts';
import { PHILOSOPHER_LIST } from '../content/philosophers';
import type { ConceptCard } from '../engine/types';
import { EditorialHeroSvg } from './illustrations/EditorialHeroSvg';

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
      <header className="jm-editorial-header">
        <div className="jm-stack jm-stack--tight">
          <ul className="jm-meta" aria-label="Guide scope">
            <li>Reference directory</li>
            <li>{PHILOSOPHER_LIST.length} philosophers</li>
            <li>{CONCEPT_CARDS.length} strategic concepts</li>
          </ul>
          <h1>Philosophers and traditions</h1>
          <p className="jm-editorial-deck">
            Nine Western and Eastern thinkers whose ethical traditions frame
            every Quorum dispatch, alongside the underlying game-theory and
            principal-agent glossary.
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
        <EditorialHeroSvg motif="scales-of-quorum" />
      </header>

      <section
        className="jm-section jm-stack"
        aria-labelledby="guide-philosophers-heading"
      >
        <h2 id="guide-philosophers-heading">Western and Eastern thinkers</h2>
        <ul className="jm-list">
          {PHILOSOPHER_LIST.map((philosopher) => (
            <li
              key={philosopher.id}
              className="jm-editorial-prose"
            >
              <div className="jm-stack jm-stack--tight">
                <h3>{philosopher.name}</h3>
                <ul className="jm-meta" aria-label={`${philosopher.name} details`}>
                  <li>{philosopher.tradition}</li>
                  <li>{philosopher.era}</li>
                </ul>
              </div>
              <p>{philosopher.coreThesis}</p>
              <p className="jm-secondary-text">
                <strong>Key tension:</strong> {philosopher.keyTension}
              </p>
              <blockquote className="jm-editorial-quote">
                <p>{philosopher.signatureQuote}</p>
                <cite className="jm-editorial-quote__cite">
                  {philosopher.citation}
                </cite>
              </blockquote>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="jm-section"
        aria-label="Strategic and game-theory glossary"
      >
        <details className="jm-details jm-lens-drawer">
          <summary>
            Strategic and game-theory glossary ({CONCEPT_CARDS.length} concepts)
          </summary>
          <div className="jm-details__text">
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
                          <div className="jm-details__text">
                            {card.watchFor}
                          </div>
                        </details>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </details>
      </section>
    </div>
  );
}
