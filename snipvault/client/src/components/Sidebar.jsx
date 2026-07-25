import { languageLabel, languageColor } from "../languages";

function SectionLabel({ children }) {
  return (
    <div className="mb-2 px-1 font-mono text-[11px] uppercase tracking-wider text-faint">
      {children}
    </div>
  );
}

function FilterRow({ active, onClick, children, dot, count }) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-sm transition-[background-color,color,transform] duration-200 ease-out ${
        active
          ? "bg-amber-soft text-amber"
          : "text-muted hover:translate-x-0.5 hover:bg-raised hover:text-ink"
      }`}
    >
      <span className="flex items-center gap-2 truncate">
        {dot && (
          <span
            className="h-2 w-2 shrink-0 rounded-full"
            style={{ backgroundColor: dot }}
          />
        )}
        <span className="truncate">{children}</span>
      </span>
      {count !== undefined && (
        <span className="ml-2 shrink-0 font-mono text-[11px] text-faint">
          {count}
        </span>
      )}
    </button>
  );
}

export default function Sidebar({
  totalCount,
  starredOnly,
  onToggleStarred,
  collections,
  activeCollectionId,
  onSelectCollection,
  onShowAll,
  onNewCollection,
  onEditCollection,
  onDeleteCollection,
  languages,
  activeLanguage,
  onSelectLanguage,
  tags,
  activeTag,
  onSelectTag,
}) {
  return (
    <aside className="transition-theme w-64 shrink-0 space-y-6 border-r border-line px-4 py-6">
      <div>
        <SectionLabel>Library</SectionLabel>
        <div className="space-y-0.5">
          <FilterRow
            active={!starredOnly && !activeCollectionId}
            onClick={onShowAll}
            count={totalCount}
          >
            All snippets
          </FilterRow>
          <FilterRow active={starredOnly} onClick={() => onToggleStarred(true)}>
            ★ Starred
          </FilterRow>
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="font-mono text-[11px] uppercase tracking-wider text-faint">
            Collections
          </span>
          <button
            onClick={onNewCollection}
            title="New collection"
            className="rounded px-1.5 text-sm text-faint hover:bg-raised hover:text-amber"
          >
            +
          </button>
        </div>
        <div className="space-y-0.5">
          {collections.length === 0 && (
            <p className="px-2.5 text-xs text-faint">No collections yet.</p>
          )}
          {collections.map((c) => (
            <div key={c.id} className="group relative">
              <FilterRow
                active={activeCollectionId === c.id}
                onClick={() => onSelectCollection(c.id)}
                count={c.snippetCount}
              >
                {c.name}
              </FilterRow>
              <div className="absolute right-8 top-1/2 hidden -translate-y-1/2 gap-1 group-hover:flex">
                <button
                  onClick={() => onEditCollection(c)}
                  title="Rename collection"
                  className="rounded px-1 text-xs text-faint hover:text-amber"
                >
                  ✎
                </button>
                <button
                  onClick={() => onDeleteCollection(c)}
                  title="Delete collection"
                  className="rounded px-1 text-xs text-faint hover:text-danger"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionLabel>Language</SectionLabel>
        <div className="max-h-56 space-y-0.5 overflow-y-auto pr-1">
          {languages.map(({ value, count }) => (
            <FilterRow
              key={value}
              active={activeLanguage === value}
              onClick={() => onSelectLanguage(value)}
              dot={languageColor(value)}
              count={count}
            >
              {languageLabel(value)}
            </FilterRow>
          ))}
          {languages.length === 0 && (
            <p className="px-2.5 text-xs text-faint">No snippets yet.</p>
          )}
        </div>
      </div>

      <div>
        <SectionLabel>Tags</SectionLabel>
        <div className="flex flex-wrap gap-1.5 px-1">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => onSelectTag(t)}
              className={`rounded-full border px-2.5 py-1 text-xs transition-[background-color,color,border-color,transform] duration-200 ease-out hover:scale-[1.04] ${
                activeTag === t
                  ? "border-amber bg-amber-soft text-amber"
                  : "border-line text-muted hover:border-faint hover:text-ink"
              }`}
            >
              #{t}
            </button>
          ))}
          {tags.length === 0 && <p className="text-xs text-faint">No tags yet.</p>}
        </div>
      </div>
    </aside>
  );
}
