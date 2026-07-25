import Modal from "./Modal.jsx";

export default function ConfirmDialog({ title, message, confirmLabel = "Delete", onConfirm, onClose }) {
  return (
    <Modal title={title} onClose={onClose} width="max-w-sm">
      <p className="text-sm text-muted">{message}</p>
      <div className="mt-5 flex justify-end gap-2 border-t border-line pt-4">
        <button
          onClick={onClose}
          className="rounded-md px-4 py-2 text-sm text-muted hover:bg-raised hover:text-ink"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          className="rounded-md bg-danger px-4 py-2 text-sm font-medium text-white shadow-card transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:bg-danger/90 hover:shadow-lg active:translate-y-0 active:scale-[0.98]"
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
