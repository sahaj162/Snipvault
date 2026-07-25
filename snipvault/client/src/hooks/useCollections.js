import { useCallback, useEffect, useState } from "react";
import { api } from "../api";

export function useCollections() {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getCollections();
      setCollections(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const createCollection = async (data) => {
    const created = await api.createCollection(data);
    await refresh();
    return created;
  };

  const updateCollection = async (id, data) => {
    const updated = await api.updateCollection(id, data);
    await refresh();
    return updated;
  };

  const deleteCollection = async (id) => {
    await api.deleteCollection(id);
    await refresh();
  };

  return {
    collections,
    loading,
    error,
    refresh,
    createCollection,
    updateCollection,
    deleteCollection,
  };
}
