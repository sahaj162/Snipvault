import { useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import Sidebar from "./components/Sidebar.jsx";
import SnippetGrid from "./components/SnippetGrid.jsx";
import SnippetEditorModal from "./components/SnippetEditorModal.jsx";
import CollectionModal from "./components/CollectionModal.jsx";
import ConfirmDialog from "./components/ConfirmDialog.jsx";
import Home from "./components/Home.jsx";
import Footer from "./components/Footer.jsx";
import { useSnippets } from "./hooks/useSnippets.js";
import { useCollections } from "./hooks/useCollections.js";
import { useTheme } from "./hooks/useTheme.js";

function Dashboard({ onGoHome, theme, onToggleTheme }) {
  const [search, setSearch] = useState("");
  const [activeLanguage, setActiveLanguage] = useState("");
  const [activeTag, setActiveTag] = useState("");
  const [activeCollectionId, setActiveCollectionId] = useState("");
  const [starredOnly, setStarredOnly] = useState(false);

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingSnippet, setEditingSnippet] = useState(null);
  const [collectionModalOpen, setCollectionModalOpen] = useState(false);
  const [editingCollection, setEditingCollection] = useState(null);
  const [deleteSnippetTarget, setDeleteSnippetTarget] = useState(null);
  const [deleteCollectionTarget, setDeleteCollectionTarget] = useState(null);
  const [toast, setToast] = useState("");

  const filters = useMemo(
    () => ({
      search: search || undefined,
      language: activeLanguage || undefined,
      tag: activeTag || undefined,
      collectionId: activeCollectionId || undefined,
      starred: starredOnly ? "true" : undefined,
    }),
    [search, activeLanguage, activeTag, activeCollectionId, starredOnly]
  );

  const {
    snippets,
    loading,
    error,
    createSnippet,
    updateSnippet,
    deleteSnippet,
    toggleStar,
  } = useSnippets(filters);

  // Unfiltered snippet list, used only to build stable filter option counts.
  const { snippets: allSnippets, refresh: refreshAll } = useSnippets({});

  const {
    collections,
    createCollection,
    updateCollection,
    deleteCollection,
  } = useCollections();

  const collectionsById = useMemo(
    () => Object.fromEntries(collections.map((c) => [c.id, c])),
    [collections]
  );

  const languageOptions = useMemo(() => {
    const counts = {};
    allSnippets.forEach((s) => {
      counts[s.language] = (counts[s.language] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([value, count]) => ({ value, count }))
      .sort((a, b) => b.count - a.count);
  }, [allSnippets]);

  const tagOptions = useMemo(() => {
    const set = new Set();
    allSnippets.forEach((s) => s.tags.forEach((t) => set.add(t)));
    return [...set].sort();
  }, [allSnippets]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  const refreshEverything = async () => {
    await refreshAll();
  };

  // --- Snippet actions ---------------------------------------------------
  const openNewSnippet = () => {
    setEditingSnippet(null);
    setEditorOpen(true);
  };
  const openEditSnippet = (snippet) => {
    setEditingSnippet(snippet);
    setEditorOpen(true);
  };
  const handleSaveSnippet = async (data) => {
    if (editingSnippet) {
      await updateSnippet(editingSnippet.id, data);
      showToast("Snippet updated.");
    } else {
      await createSnippet(data);
      showToast("Snippet created.");
    }
    await refreshEverything();
    setEditorOpen(false);
  };
  const handleToggleStar = async (snippet) => {
    await toggleStar(snippet);
    await refreshEverything();
  };
  const handleConfirmDeleteSnippet = async () => {
    await deleteSnippet(deleteSnippetTarget.id);
    await refreshEverything();
    setDeleteSnippetTarget(null);
    showToast("Snippet deleted.");
  };

  // --- Collection actions --------------------------------------------------
  const openNewCollection = () => {
    setEditingCollection(null);
    setCollectionModalOpen(true);
  };
  const openEditCollection = (collection) => {
    setEditingCollection(collection);
    setCollectionModalOpen(true);
  };
  const handleSaveCollection = async (data) => {
    if (editingCollection) {
      await updateCollection(editingCollection.id, data);
      showToast("Collection renamed.");
    } else {
      await createCollection(data);
      showToast("Collection created.");
    }
    setCollectionModalOpen(false);
  };
  const handleConfirmDeleteCollection = async () => {
    await deleteCollection(deleteCollectionTarget.id);
    if (activeCollectionId === deleteCollectionTarget.id) setActiveCollectionId("");
    await refreshEverything();
    setDeleteCollectionTarget(null);
    showToast("Collection deleted.");
  };

  const handleSelectLanguage = (value) =>
    setActiveLanguage((prev) => (prev === value ? "" : value));
  const handleSelectTag = (value) =>
    setActiveTag((prev) => (prev === value ? "" : value));
  const handleSelectCollection = (id) => {
    setActiveCollectionId((prev) => (prev === id ? "" : id));
    setStarredOnly(false);
  };
  const handleToggleStarredOnly = (value) => {
    setStarredOnly(value);
    setActiveCollectionId("");
  };
  const handleShowAll = () => {
    setStarredOnly(false);
    setActiveCollectionId("");
  };

  return (
    <div className="animate-fade-in min-h-screen bg-base font-sans text-ink">
      <Header
        search={search}
        onSearchChange={setSearch}
        onNewSnippet={openNewSnippet}
        onHome={onGoHome}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />

      <div className="mx-auto flex max-w-7xl">
        <Sidebar
          totalCount={allSnippets.length}
          starredOnly={starredOnly}
          onToggleStarred={handleToggleStarredOnly}
          collections={collections}
          activeCollectionId={activeCollectionId}
          onSelectCollection={handleSelectCollection}
          onShowAll={handleShowAll}
          onNewCollection={openNewCollection}
          onEditCollection={openEditCollection}
          onDeleteCollection={setDeleteCollectionTarget}
          languages={languageOptions}
          activeLanguage={activeLanguage}
          onSelectLanguage={handleSelectLanguage}
          tags={tagOptions}
          activeTag={activeTag}
          onSelectTag={handleSelectTag}
        />

        <main className="flex-1 px-6 py-6">
          {error && (
            <div className="mb-4 rounded-md border border-danger/40 bg-danger-soft px-3 py-2 text-sm text-danger">
              {error}
            </div>
          )}
          <SnippetGrid
            snippets={snippets}
            loading={loading}
            collectionsById={collectionsById}
            onToggleStar={handleToggleStar}
            onEdit={openEditSnippet}
            onDelete={setDeleteSnippetTarget}
            onNewSnippet={openNewSnippet}
          />
        </main>
      </div>

      <Footer />

      {editorOpen && (
        <SnippetEditorModal
          snippet={editingSnippet}
          collections={collections}
          onSave={handleSaveSnippet}
          onClose={() => setEditorOpen(false)}
        />
      )}

      {collectionModalOpen && (
        <CollectionModal
          collection={editingCollection}
          onSave={handleSaveCollection}
          onClose={() => setCollectionModalOpen(false)}
        />
      )}

      {deleteSnippetTarget && (
        <ConfirmDialog
          title="Delete snippet"
          message={`Delete "${deleteSnippetTarget.title}"? This can't be undone.`}
          onConfirm={handleConfirmDeleteSnippet}
          onClose={() => setDeleteSnippetTarget(null)}
        />
      )}

      {deleteCollectionTarget && (
        <ConfirmDialog
          title="Delete collection"
          message={`Delete "${deleteCollectionTarget.name}"? Snippets inside will be kept but unassigned.`}
          onConfirm={handleConfirmDeleteCollection}
          onClose={() => setDeleteCollectionTarget(null)}
        />
      )}

      {toast && (
        <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-md border border-line bg-raised px-4 py-2 text-sm text-ink shadow-card">
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const { theme, toggleTheme } = useTheme();

  if (page === "home") {
    return <Home onEnter={() => setPage("app")} theme={theme} onToggleTheme={toggleTheme} />;
  }

  return (
    <Dashboard onGoHome={() => setPage("home")} theme={theme} onToggleTheme={toggleTheme} />
  );
}
