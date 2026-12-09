import { getEditorialDispatch } from '../content/editorialDispatches';
import { getPhilosopher } from '../content/philosophers';
import { SCENARIOS } from '../content/scenarios';
import { getArchetype } from '../engine/archetypes';
import type { DomainId, RunState } from '../engine/types';
import { EditorialHeroSvg } from './illustrations/EditorialHeroSvg';

export interface IntroViewProps {
  run: RunState;
  hasNotebookEntries: boolean;
  onStartDaily: () => void;
  onStartRandom: () => void;
  onSelectScenario: (scenarioId: string) => void;
  onOpenGuide: () => void;
  onOpenNotebook: () => void;
}

const DOMAIN_GROUPS: ReadonlyArray<{
  domain: DomainId;
  label: string;
}> = [
  { domain: 'corporate', label: 'Corporate Strategy & Markets' },
  { domain: 'policy', label: 'Public Policy & Macro' },
  { domain: 'frontier', label: 'Frontier Tech & Capital Allocation' },
];

export function IntroView({
  run,
  hasNotebookEntries,
  onStartDaily,
  onStartRandom,
  onSelectScenario,
  onOpenGuide,
  onOpenNotebook,
}: IntroViewProps) {
  const { scenario } = run.config;
  const dispatch = getEditorialDispatch(scenario);
  const archetype = getArchetype(scenario.archetype);
  const leadFirst = getPhilosopher(dispatch.leadPhilosophers[0]);
  const leadSecond = getPhilosopher(dispatch.leadPhilosophers[1]);

  return (
    <div className="jm-stack jm-stack--loose">
      <header className="jm-editorial-header">
        <div className="jm-stack jm-stack--tight">
          <ul className="jm-meta" aria-label="Quorum overview">
            <li>21 dispatches</li>
            <li>9 philosophers</li>
            <li>3 to 5 minutes per run</li>
          </ul>
          <h1>Test your judgement under pressure</h1>
          <p className="jm-editorial-deck">
            Quorum drops you into real-world stand-offs across business, public
            policy, and frontier tech, pairing classic ethics with game theory.
          </p>
          <div className="jm-cluster">
            <button type="button" className="jm-button" onClick={onStartDaily}>
              Start today&apos;s dispatch
            </button>
            <button
              type="button"
              className="jm-button jm-button--secondary"
              onClick={onStartRandom}
            >
              Pick a random case
            </button>
            <button
              type="button"
              className="jm-button jm-button--ghost"
              onClick={onOpenGuide}
            >
              Meet the philosophers
            </button>
            {hasNotebookEntries ? (
              <button
                type="button"
                className="jm-button jm-button--ghost"
                onClick={onOpenNotebook}
              >
                Open Commonplace Book
              </button>
            ) : null}
          </div>
        </div>

        <EditorialHeroSvg
          motif="scales-of-quorum"
          caption="Quorum: philosophy and strategic decision laboratory"
        />
      </header>

      <section className="jm-section jm-stack" aria-labelledby="intro-how-heading">
        <h2 id="intro-how-heading">How a run works</h2>
        <ul className="jm-list">
          <li>
            <strong>1. Read the brief and pick a principle</strong>
            <p>
              Every case sets a live dilemma in three short paragraphs. Weigh your
              options, choose the rule you want to stand by, and add a quick note
              for your Commonplace Book.
            </p>
          </li>
          <li>
            <strong>2. Face the pushback</strong>
            <p>
              See how the other side reacts to your opening move. Spend up to two
              checks to read their true motives, answer a pointed challenge from a
              philosopher, and decide whether to hold your line or adapt.
            </p>
          </li>
          <li>
            <strong>3. See what your choice did</strong>
            <p>
              Compare your stated principle with your actual moves, explore a
              matched historical case, and test new institutional rules in{' '}
              <em>Rewrite the charter</em>.
            </p>
          </li>
        </ul>
      </section>

      <section
        className="jm-section jm-stack"
        aria-labelledby="intro-featured-heading"
      >
        <h2 id="intro-featured-heading">Today&apos;s featured dispatch</h2>
        <div className="jm-split jm-split--divided">
          <div className="jm-stack jm-stack--tight">
            <ul className="jm-meta" aria-label="Featured dispatch metadata">
              <li>{dispatch.kicker}</li>
              <li>{archetype.name}</li>
              <li>
                {leadFirst.name} and {leadSecond.name}
              </li>
            </ul>
            <h3>{scenario.title}</h3>
            <p>{dispatch.subtitle}</p>
            <div className="jm-cluster">
              <button
                type="button"
                className="jm-button jm-button--secondary"
                onClick={onStartDaily}
              >
                Open this dispatch
              </button>
            </div>
          </div>

          <dl className="jm-figures" aria-label="Quorum catalogue">
            <div>
              <dt>Dispatches</dt>
              <dd>
                21<span className="jm-figures__note">7 per domain</span>
              </dd>
            </div>
            <div>
              <dt>Thinkers</dt>
              <dd>
                9<span className="jm-figures__note">East &amp; West</span>
              </dd>
            </div>
            <div>
              <dt>Game models</dt>
              <dd>
                7<span className="jm-figures__note">50-cycle projection</span>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section
        className="jm-section jm-stack"
        aria-labelledby="intro-catalogue-heading"
      >
        <h2 id="intro-catalogue-heading">Browse all 21 dispatches</h2>
        <div className="jm-stack">
          {DOMAIN_GROUPS.map((group) => {
            const items = SCENARIOS.filter((item) => item.domain === group.domain);
            return (
              <details key={group.domain} className="jm-details">
                <summary>
                  {group.label} ({items.length} dispatches)
                </summary>
                <div className="jm-details__text">
                  <ul className="jm-list">
                    {items.map((item) => {
                      const itemDispatch = getEditorialDispatch(item);
                      const itemArchetype = getArchetype(item.archetype);
                      return (
                        <li key={item.id}>
                          <div className="jm-stack jm-stack--tight">
                            <strong>{item.title}</strong>
                            <p className="jm-secondary-text">
                              {itemDispatch.subtitle} ({itemArchetype.name})
                            </p>
                          </div>
                          <div>
                            <button
                              type="button"
                              className="jm-button jm-button--secondary"
                              onClick={() => onSelectScenario(item.id)}
                            >
                              Open
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </details>
            );
          })}
        </div>
      </section>
    </div>
  );
}
