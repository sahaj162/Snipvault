import { useState } from "react";
import Modal from "./Modal.jsx";

export default function CollectionModal({ collection, onSave, onClose }) {
  const [name, setName] = useState(collection?.name || "");
  const [description, setDescription] = useState(collection?.description || "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Collection name is required.");
      return;
    }
    setSaving(true);
    try {
      await onSave({ name: name.trim(), description: description.trim() });
    } catch (err) {
      setError(err.message);
      setSaving(false);
      return;
    }
    setSaving(false);
  };

  return (
    <Modal
      title={collection ? "Rename collection" : "New collection"}
      onClose={onClose}
      width="max-w-md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-md border border-danger/40 bg-danger-soft px-3 py-2 text-sm text-danger">
            {error}
          </div>
        )}
        <div>
          <label className="mb-1 block text-xs font-medium text-muted">Name *</label>
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-md border border-line bg-base px-3 py-2 text-sm focus:border-amber"
            placeholder="e.g. Utilities"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-muted">
            Description
          </label>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-md border border-line bg-base px-3 py-2 text-sm focus:border-amber"
            placeholder="What lives in this collection?"
          />
        </div>
        <div className="flex justify-end gap-2 border-t border-line pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md px-4 py-2 text-sm text-muted hover:bg-raised hover:text-ink"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded-md bg-amber px-4 py-2 text-sm font-medium text-base shadow-card transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:bg-amber/90 hover:shadow-lg active:translate-y-0 active:scale-[0.98] disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {saving ? "Saving..." : collection ? "Save changes" : "Create collection"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
