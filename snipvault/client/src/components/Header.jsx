import SearchBar from "./SearchBar.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

export default function Header({ search, onSearchChange, onNewSnippet, onHome, theme, onToggleTheme }) {
  return (
    <header className="transition-theme sticky top-0 z-30 border-b border-line bg-base/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-6 py-4">
        <button
          onClick={onHome}
          className="flex items-center gap-2 transition-transform duration-200 ease-out hover:scale-[1.02] active:scale-[0.98]"
          title="Back to home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-amber text-base font-mono text-sm font-bold">
            {"</>"}
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            Snip<span className="text-amber">Vault</span>
          </span>
        </button>

        <div className="flex-1">
          <SearchBar value={search} onChange={onSearchChange} />
        </div>

        <ThemeToggle theme={theme} onToggle={onToggleTheme} />

        <button
          onClick={onNewSnippet}
          className="flex items-center gap-1.5 rounded-md bg-amber px-3.5 py-2 text-sm font-medium text-base shadow-card transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:bg-amber/90 hover:shadow-lg active:translate-y-0 active:scale-[0.98]"
        >
          <span className="text-base leading-none">+</span>
          New snippet
        </button>
      </div>
    </header>
  );
}
