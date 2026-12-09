export type AppView = 'intro' | 'play' | 'notebook' | 'guide';

export interface HeaderProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Header({
  activeView,
  onSelectView,
  theme,
  onToggleTheme,
}: HeaderProps) {
  return (
    <header className="jm-header">
      <div className="jm-header__inner">
        <span className="jm-header__name">Quorum</span>
        <nav className="jm-header__nav" aria-label="Primary">
          <a
            href="#intro"
            aria-current={activeView === 'intro' ? 'page' : undefined}
            onClick={(event) => {
              event.preventDefault();
              onSelectView('intro');
            }}
          >
            Intro
          </a>
          <a
            href="#play"
            aria-current={activeView === 'play' ? 'page' : undefined}
            onClick={(event) => {
              event.preventDefault();
              onSelectView('play');
            }}
          >
            Dispatches
          </a>
          <a
            href="#notebook"
            aria-current={activeView === 'notebook' ? 'page' : undefined}
            onClick={(event) => {
              event.preventDefault();
              onSelectView('notebook');
            }}
          >
            Commonplace Book
          </a>
          <a
            href="#guide"
            aria-current={activeView === 'guide' ? 'page' : undefined}
            onClick={(event) => {
              event.preventDefault();
              onSelectView('guide');
            }}
          >
            Philosophers
          </a>
        </nav>
        <button
          type="button"
          className="jm-button jm-button--ghost"
          onClick={onToggleTheme}
          aria-pressed={theme === 'dark'}
          aria-label={
            theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
          }
        >
          {theme === 'dark' ? 'Light theme' : 'Dark theme'}
        </button>
      </div>
    </header>
  );
}
