import Link from "next/link";

const CATEGORY_STYLES = {
  EXAM: "bg-violet-100 text-tag-exam",
  EVENT: "bg-teal-100 text-tag-event",
  GENERAL: "bg-slate-200 text-tag-general",
};

const CATEGORY_LABEL = {
  EXAM: "Exam",
  EVENT: "Event",
  GENERAL: "General",
};

function formatDate(dateStr) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function NoticeCard({ notice, tilt = 0, onDeleteClick }) {
  const isUrgent = notice.priority === "URGENT";

  return (
    <div
      className="notice-card relative flex h-full flex-col rounded-md border border-board-line bg-board-paper p-5 shadow-sm"
      style={{ "--tilt": `${tilt}deg` }}
    >
      <span className={`pushpin ${isUrgent ? "urgent" : ""}`} aria-hidden="true" />

      <div className="flex items-start justify-between gap-2">
        <span
          className={`inline-block rounded px-2 py-0.5 text-xs font-semibold uppercase tracking-wide ${CATEGORY_STYLES[notice.category] || CATEGORY_STYLES.GENERAL}`}
        >
          {CATEGORY_LABEL[notice.category] || notice.category}
        </span>
        {isUrgent && (
          <span className="inline-flex items-center gap-1 rounded bg-urgent px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-white">
            Urgent
          </span>
        )}
      </div>

      {notice.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={notice.image}
          alt=""
          className="mt-3 h-36 w-full rounded object-cover"
        />
      )}

      <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-board-navy">
        {notice.title}
      </h3>
      <p className="mt-1 flex-1 whitespace-pre-line text-sm text-slate-600 line-clamp-4">
        {notice.body}
      </p>

      <div className="mt-4 flex items-center justify-between border-t border-board-line pt-3">
        <span className="text-xs font-medium text-slate-500">
          {formatDate(notice.publishDate)}
        </span>
        <div className="flex gap-2">
          <Link
            href={`/notices/${notice.id}/edit`}
            className="rounded-md border border-board-line px-3 py-1 text-xs font-medium text-board-navy hover:bg-board-bg"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={() => onDeleteClick(notice)}
            className="rounded-md border border-urgent/40 px-3 py-1 text-xs font-medium text-urgent hover:bg-urgent-light"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
