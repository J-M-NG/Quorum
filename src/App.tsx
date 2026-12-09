import { useEffect, useReducer, useRef, useState } from 'react';
import {
  buildSeedUrl,
  findSeedForScenario,
  formatDailySeed,
  generateRandomSeed,
  parseSeedFromSearch,
  todayUtcIso,
} from './engine';
import {
  createEmptyNotebook,
  loadNotebookFromStorage,
  recordRunToNotebook,
  saveNotebookToStorage,
  type FieldNotebookState,
} from './state/fieldNotebook';
import { appReducer, createInitialAppState } from './state/runReducer';
import {
  CheckpointView,
  ClosingEssayView,
  EditorialChapterView,
  FieldGuideView,
  FieldNotebookView,
  Header,
  IntroView,
  PolicyEncoreView,
} from './ui';

function getInitialTheme(): 'light' | 'dark' {
  if (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark';
  }
  return 'light';
}

export function App() {
  const randomNonceRef = useRef(1);
  const mainRef = useRef<HTMLElement | null>(null);
  const hasMountedRef = useRef(false);
  const lastRecordedDebriefRef = useRef<object | null>(null);

  const [state, dispatch] = useReducer(appReducer, undefined, () => {
    const dailySeed = formatDailySeed(todayUtcIso());
    const fromUrl =
      typeof window !== 'undefined'
        ? parseSeedFromSearch(window.location.search)
        : null;
    const initialSeed = fromUrl ?? dailySeed;
    return createInitialAppState(
      initialSeed,
      initialSeed === dailySeed,
      fromUrl ? 'play' : 'intro',
    );
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [notebook, setNotebook] = useState<FieldNotebookState>(() =>
    loadNotebookFromStorage(),
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const nextUrl = buildSeedUrl(window.location.href, state.run.config.seed);
    if (nextUrl !== window.location.href) {
      window.history.replaceState(null, '', nextUrl);
    }
  }, [state.run.config.seed]);

  useEffect(() => {
    saveNotebookToStorage(notebook);
  }, [notebook]);

  useEffect(() => {
    const debrief = state.run.debrief;
    if (!debrief) {
      lastRecordedDebriefRef.current = null;
      return;
    }
    if (lastRecordedDebriefRef.current === debrief) {
      return;
    }
    lastRecordedDebriefRef.current = debrief;
    const recordedAtIso = new Date().toISOString();
    setNotebook((current) =>
      recordRunToNotebook(
        current,
        state.run,
        recordedAtIso,
        state.commitment ?? undefined,
      ),
    );
  }, [state.run, state.commitment]);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    mainRef.current?.focus({ preventScroll: false });
  }, [state.view, state.run.phase]);

  const handleLoadDaily = () => {
    const dailySeed = formatDailySeed(todayUtcIso());
    dispatch({ type: 'LOAD_SEED', seed: dailySeed, isDailySeed: true });
  };

  const handleLoadRandom = () => {
    const nextSeed = generateRandomSeed(Date.now() + randomNonceRef.current++);
    dispatch({ type: 'LOAD_SEED', seed: nextSeed, isDailySeed: false });
  };

  const handleLoadCustomSeed = (seed: string) => {
    const dailySeed = formatDailySeed(todayUtcIso());
    dispatch({
      type: 'LOAD_SEED',
      seed,
      isDailySeed: seed === dailySeed,
    });
  };

  const handleSelectScenario = (scenarioId: string) => {
    const nextSeed = findSeedForScenario(scenarioId, randomNonceRef.current++);
    dispatch({ type: 'LOAD_SEED', seed: nextSeed, isDailySeed: false });
  };

  const handleToggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  const renderMainContent = () => {
    if (state.view === 'intro') {
      return (
        <IntroView
          run={state.run}
          hasNotebookEntries={notebook.entries.length > 0}
          onStartDaily={handleLoadDaily}
          onStartRandom={handleLoadRandom}
          onSelectScenario={handleSelectScenario}
          onOpenGuide={() => dispatch({ type: 'SET_VIEW', view: 'guide' })}
          onOpenNotebook={() => dispatch({ type: 'SET_VIEW', view: 'notebook' })}
        />
      );
    }

    if (state.view === 'guide') {
      return (
        <FieldGuideView
          onBackToPlay={() => dispatch({ type: 'SET_VIEW', view: 'play' })}
        />
      );
    }

    if (state.view === 'notebook') {
      return (
        <FieldNotebookView
          notebook={notebook}
          onReplaySeed={handleLoadCustomSeed}
          onReplaceNotebook={(next) => setNotebook(next)}
          onClearNotebook={() => setNotebook(createEmptyNotebook())}
          onBackToPlay={() => dispatch({ type: 'SET_VIEW', view: 'play' })}
        />
      );
    }

    switch (state.run.phase) {
      case 'briefing':
      case 'playing':
        return (
          <EditorialChapterView
            run={state.run}
            commitment={state.commitment}
            onCommitChapter1={({ action, principleId, marginNote }) =>
              dispatch({
                type: 'COMMIT_CHAPTER_1',
                action,
                principleId,
                marginNote,
              })
            }
            onCommitChapter2={({ action, socraticStance, marginNote }) =>
              dispatch({
                type: 'COMMIT_CHAPTER_2',
                action,
                socraticStance,
                marginNote,
              })
            }
            onUseDiligence={(kind) => dispatch({ type: 'USE_DILIGENCE', kind })}
            onLoadDaily={handleLoadDaily}
            onRandomSeed={handleLoadRandom}
            onLoadCustomSeed={handleLoadCustomSeed}
            onSelectScenario={handleSelectScenario}
          />
        );

      case 'checkpoint':
        return (
          <CheckpointView
            run={state.run}
            onSubmit={(hypothesis) =>
              dispatch({
                type: 'SUBMIT_CHECKPOINT',
                hypothesis: {
                  ...hypothesis,
                  submittedAfterRound: state.run.config.checkpointAfterRound,
                },
              })
            }
          />
        );

      case 'debrief':
        return (
          <ClosingEssayView
            run={state.run}
            commitment={state.commitment}
            onNextRandomSeed={handleLoadRandom}
            onReplaySeed={() => dispatch({ type: 'RESTART_SEED' })}
            onLoadDaily={handleLoadDaily}
            onEnterEncore={() => dispatch({ type: 'ENTER_ENCORE' })}
          />
        );

      case 'encore':
        return (
          <PolicyEncoreView
            run={state.run}
            onReturnToDebrief={() => dispatch({ type: 'RETURN_TO_DEBRIEF' })}
            onNextRandomSeed={handleLoadRandom}
            onReplaySeed={() => dispatch({ type: 'RESTART_SEED' })}
          />
        );
    }
  };

  return (
    <div className="jm-page">
      <a className="jm-skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header
        activeView={state.view}
        onSelectView={(view) => dispatch({ type: 'SET_VIEW', view })}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />
      <main
        ref={mainRef}
        id="main-content"
        tabIndex={-1}
        className="jm-container jm-stack jm-stack--loose"
      >
        {renderMainContent()}
      </main>
      <footer className="jm-footer">
        <div className="jm-footer__inner">
          <span>Quorum editorial philosophy and systems laboratory</span>
          <span>
            Dispatch <code className="jm-seed-code">{state.run.config.seed}</code>
          </span>
        </div>
      </footer>
    </div>
  );
}
