import Footer from "./Footer.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

const FEATURES = [
  { title: "Snippets CRUD", desc: "Create, edit, and organize code snippets in seconds." },
  { title: "Syntax highlighting", desc: "Prism-powered highlighting for every language you use." },
  { title: "Search & filter", desc: "Find snippets by text, language, tag, or collection." },
  { title: "Favorites", desc: "Star the snippets you reach for the most." },
  { title: "Copy to clipboard", desc: "One click to grab any snippet, ready to paste." },
  { title: "Collections", desc: "Group related snippets into named collections." },
];

export default function Home({ onEnter, theme, onToggleTheme }) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-base text-ink">
      {/* Soft radial glow behind the hero — subtle, not a full gradient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[36rem] w-[56rem] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-[0.15] blur-3xl"
        style={{ backgroundColor: "rgb(var(--color-amber))" }}
      />

      <div className="relative z-10 flex justify-end px-6 pt-6">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>

      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-20 pt-4 text-center">
        <span
          className="animate-fade-up mb-5 flex h-12 w-12 items-center justify-center rounded-md bg-amber font-mono text-base font-bold text-base shadow-card"
          style={{ animationDelay: "0ms" }}
        >
          {"</>"}
        </span>
        <h1
          className="animate-fade-up font-display text-4xl font-semibold tracking-tight sm:text-5xl"
          style={{ animationDelay: "60ms" }}
        >
          Snip<span className="text-amber">Vault</span>
        </h1>
        <p
          className="animate-fade-up mt-4 max-w-md text-sm text-muted sm:text-base"
          style={{ animationDelay: "120ms" }}
        >
          A fast, no-frills code snippet manager. Save, search, and reuse the
          code you write over and over again.
        </p>

        <button
          onClick={onEnter}
          className="animate-fade-up mt-8 rounded-md bg-amber px-6 py-2.5 text-sm font-medium text-base shadow-card transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:bg-amber/90 hover:shadow-lg active:translate-y-0 active:scale-[0.98]"
          style={{ animationDelay: "180ms" }}
        >
          Open SnipVault
        </button>

        <div className="mt-16 grid w-full max-w-3xl grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className="animate-fade-up rounded-lg border border-line bg-surface px-4 py-3.5 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-faint hover:shadow-lg"
              style={{ animationDelay: `${240 + i * 50}ms` }}
            >
              <h3 className="font-display text-sm font-semibold text-ink">
                {f.title}
              </h3>
              <p className="mt-1 text-xs text-muted">{f.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
