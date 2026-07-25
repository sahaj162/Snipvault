import { useMemo, useState } from "react";
import Modal from "./Modal.jsx";
import CodeBlock from "./CodeBlock.jsx";
import { LANGUAGE_META } from "../languages";
import { validateSyntax } from "../syntax";

const EMPTY_FORM = {
  title: "",
  description: "",
  code: "",
  language: "javascript",
  tags: "",
  collectionId: "",
};

export default function SnippetEditorModal({ snippet, collections, onSave, onClose }) {
  const [form, setForm] = useState(
    snippet
      ? {
          title: snippet.title,
          description: snippet.description,
          code: snippet.code,
          language: snippet.language,
          tags: snippet.tags.join(", "),
          collectionId: snippet.collectionId || "",
        }
      : EMPTY_FORM
  );
  const [errors, setErrors] = useState([]);
  const [saving, setSaving] = useState(false);

  const syntaxCheck = useMemo(
    () => validateSyntax(form.code, form.language),
    [form.code, form.language]
  );

  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const errs = [];
    if (!form.title.trim()) errs.push("Title is required.");
    if (!form.code.trim()) errs.push("Code content is required.");
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (errs.length) {
      setErrors(errs);
      return;
    }
    setSaving(true);
    try {
      await onSave({
        title: form.title.trim(),
        description: form.description.trim(),
        code: form.code,
        language: form.language,
        tags: form.tags,
        collectionId: form.collectionId || null,
      });
    } catch (err) {
      setErrors([err.message]);
      setSaving(false);
      return;
    }
    setSaving(false);
  };

  return (
    <Modal
      title={snippet ? "Edit snippet" : "New snippet"}
      onClose={onClose}
      width="max-w-4xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {errors.length > 0 && (
          <div className="rounded-md border border-danger/40 bg-danger-soft px-3 py-2 text-sm text-danger">
            {errors.map((err) => (
              <div key={err}>{err}</div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-muted">
              Title *
            </label>
            <input
              value={form.title}
              onChange={update("title")}
              className="w-full rounded-md border border-line bg-base px-3 py-2 text-sm focus:border-amber"
              placeholder="e.g. Debounce function"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted">
              Language
            </label>
            <select
              value={form.language}
              onChange={update("language")}
              className="w-full rounded-md border border-line bg-base px-3 py-2 text-sm focus:border-amber"
            >
              {Object.entries(LANGUAGE_META).map(([value, meta]) => (
                <option key={value} value={value}>
                  {meta.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-muted">
            Description
          </label>
          <input
            value={form.description}
            onChange={update("description")}
            className="w-full rounded-md border border-line bg-base px-3 py-2 text-sm focus:border-amber"
            placeholder="One line about what this does"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-muted">
              Tags (comma-separated)
            </label>
            <input
              value={form.tags}
              onChange={update("tags")}
              className="w-full rounded-md border border-line bg-base px-3 py-2 text-sm focus:border-amber"
              placeholder="utility, performance"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted">
              Collection
            </label>
            <select
              value={form.collectionId}
              onChange={update("collectionId")}
              className="w-full rounded-md border border-line bg-base px-3 py-2 text-sm focus:border-amber"
            >
              <option value="">No collection</option>
              {collections.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-muted">
              Code *
            </label>
            <textarea
              value={form.code}
              onChange={update("code")}
              rows={14}
              spellCheck={false}
              className="w-full rounded-md border border-line bg-base px-3 py-2.5 font-mono text-[13px] leading-relaxed text-ink focus:border-amber"
              placeholder="Paste or write your code here..."
            />
          </div>
          <div>
            <label className="mb-1 flex items-center justify-between text-xs font-medium text-muted">
              <span>Live preview</span>
              {form.code.trim() && !syntaxCheck.valid && (
                <span className="text-danger">⚠ possible syntax issue</span>
              )}
            </label>
            <div
              className={`h-[calc(100%-1.25rem)] max-h-[21rem] overflow-auto rounded-md border bg-base px-3 py-2.5 ${
                form.code.trim() && !syntaxCheck.valid
                  ? "border-danger/60"
                  : "border-line"
              }`}
            >
              {form.code.trim() ? (
                <CodeBlock code={form.code} language={form.language} />
              ) : (
                <p className="text-sm text-faint">
                  Your highlighted code will appear here.
                </p>
              )}
            </div>
            {form.code.trim() && !syntaxCheck.valid && (
              <p className="mt-1.5 text-xs text-danger">{syntaxCheck.message}</p>
            )}
          </div>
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
            {saving ? "Saving..." : snippet ? "Save changes" : "Create snippet"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
