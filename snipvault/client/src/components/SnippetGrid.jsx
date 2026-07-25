import SnippetCard from "./SnippetCard.jsx";

export default function SnippetGrid({
  snippets,
  loading,
  collectionsById,
  onToggleStar,
  onEdit,
  onDelete,
  onNewSnippet,
}) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="animate-shimmer h-56 rounded-lg border border-line bg-surface"
          />
        ))}
      </div>
    );
  }

  if (snippets.length === 0) {
    return (
      <div className="animate-fade-up flex flex-col items-center justify-center rounded-lg border border-dashed border-line py-24 text-center">
        <span className="mb-3 font-mono text-2xl text-faint">{"{ }"}</span>
        <p className="text-sm text-muted">No snippets match these filters yet.</p>
        <button
          onClick={onNewSnippet}
          className="mt-4 rounded-md bg-amber px-4 py-2 text-sm font-medium text-base transition hover:bg-amber/90"
        >
          Create your first snippet
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {snippets.map((snippet, i) => (
        <div
          key={snippet.id}
          className="animate-fade-up"
          style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
        >
          <SnippetCard
            snippet={snippet}
            collectionName={collectionsById[snippet.collectionId]?.name}
            onToggleStar={onToggleStar}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </div>
      ))}
    </div>
  );
}
