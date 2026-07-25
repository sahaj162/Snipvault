import { useMemo, useState } from "react";
import CodeBlock from "./CodeBlock.jsx";
import { languageLabel, languageColor } from "../languages";
import { validateSyntax } from "../syntax";

export default function SnippetCard({
  snippet,
  collectionName,
  onToggleStar,
  onEdit,
  onDelete,
}) {
  const [copied, setCopied] = useState(false);
  const syntaxCheck = useMemo(
    () => validateSyntax(snippet.code, snippet.language),
    [snippet.code, snippet.language]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API can fail (e.g. insecure context) — fail silently.
    }
  };

  return (
    <article
      className="group flex flex-col overflow-hidden rounded-lg border border-line bg-surface shadow-card transition-[transform,box-shadow,border-color,background-color,color] duration-300 ease-out hover:-translate-y-0.5 hover:border-faint hover:shadow-lg"
      style={{ borderLeftWidth: 3, borderLeftColor: languageColor(snippet.language) }}
    >
      <div className="flex items-start justify-between gap-3 px-4 pt-3.5">
        <div className="min-w-0">
          <h3 className="truncate font-display text-[15px] font-semibold text-ink">
            {snippet.title}
          </h3>
          {snippet.description && (
            <p className="mt-0.5 line-clamp-2 text-xs text-muted">
              {snippet.description}
            </p>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {!syntaxCheck.valid && (
            <span
              title={syntaxCheck.message}
              className="cursor-help text-sm leading-none text-danger"
            >
              ⚠
            </span>
          )}
          <button
            onClick={() => onToggleStar(snippet)}
            title={snippet.starred ? "Unstar" : "Star"}
            className={`text-lg leading-none transition-transform duration-200 ease-out hover:scale-110 active:scale-95 ${
              snippet.starred ? "text-amber" : "text-faint hover:text-amber"
            }`}
          >
            {snippet.starred ? "★" : "☆"}
          </button>
        </div>
      </div>

      <div className="mx-4 my-3 rounded-md bg-base px-3 py-2.5">
        <CodeBlock code={snippet.code} language={snippet.language} maxLines={7} />
      </div>

      <div className="flex flex-wrap items-center gap-1.5 px-4 pb-2">
        <span
          className="flex items-center gap-1 rounded-full border border-line px-2 py-0.5 font-mono text-[11px] text-muted"
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: languageColor(snippet.language) }}
          />
          {languageLabel(snippet.language)}
        </span>
        {collectionName && (
          <span className="rounded-full border border-line px-2 py-0.5 text-[11px] text-muted">
            {collectionName}
          </span>
        )}
        {snippet.tags.map((tag) => (
          <span key={tag} className="text-[11px] text-faint">
            #{tag}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-end gap-1 border-t border-line px-3 py-2">
        <button
          onClick={handleCopy}
          className="rounded px-2 py-1 text-xs text-muted transition hover:bg-raised hover:text-ink"
        >
          {copied ? "Copied ✓" : "Copy"}
        </button>
        <button
          onClick={() => onEdit(snippet)}
          className="rounded px-2 py-1 text-xs text-muted transition hover:bg-raised hover:text-ink"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(snippet)}
          className="rounded px-2 py-1 text-xs text-muted transition hover:bg-danger-soft hover:text-danger"
        >
          Delete
        </button>
      </div>
    </article>
  );
}
