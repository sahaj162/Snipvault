import { useCallback, useEffect, useState } from "react";
import { api } from "../api";

export function useSnippets(filters) {
  const [snippets, setSnippets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getSnippets(filters);
      setSnippets(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const createSnippet = async (data) => {
    const created = await api.createSnippet(data);
    await refresh();
    return created;
  };

  const updateSnippet = async (id, data) => {
    const updated = await api.updateSnippet(id, data);
    await refresh();
    return updated;
  };

  const deleteSnippet = async (id) => {
    await api.deleteSnippet(id);
    await refresh();
  };

  const toggleStar = async (snippet) => {
    // Optimistic update so the star feels instant.
    setSnippets((prev) =>
      prev.map((s) => (s.id === snippet.id ? { ...s, starred: !s.starred } : s))
    );
    try {
      if (snippet.starred) {
        await api.unstar(snippet.id);
      } else {
        await api.star(snippet.id);
      }
    } catch (err) {
      setError(err.message);
      await refresh();
    }
  };

  return {
    snippets,
    loading,
    error,
    refresh,
    createSnippet,
    updateSnippet,
    deleteSnippet,
    toggleStar,
  };
}
