export default function ConfirmDialog({ open, title, message, onConfirm, onCancel, busy }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-board-navy/50 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div className="w-full max-w-sm rounded-lg bg-board-paper p-6 shadow-xl">
        <h2 id="confirm-dialog-title" className="font-display text-lg font-semibold text-board-navy">
          {title}
        </h2>
        <p className="mt-2 text-sm text-slate-600">{message}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            className="rounded-md border border-board-line px-4 py-2 text-sm font-medium text-board-navy hover:bg-board-bg focus:outline-none focus:ring-2 focus:ring-board-navy/40 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className="rounded-md bg-urgent px-4 py-2 text-sm font-medium text-white hover:bg-urgent/90 focus:outline-none focus:ring-2 focus:ring-urgent/40 disabled:opacity-50"
          >
            {busy ? "Deleting…" : "Delete notice"}
          </button>
        </div>
      </div>
    </div>
  );
}
