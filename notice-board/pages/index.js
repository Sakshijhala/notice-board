import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { getAllNotices } from "../lib/notices";
import NoticeCard from "../components/NoticeCard";
import ConfirmDialog from "../components/ConfirmDialog";

// A small, deterministic "hand-pinned" tilt per card index, purely cosmetic.
const TILTS = [-1.2, 0.8, -0.5, 1.1, -0.9, 0.5];

export default function Home({ notices: initialNotices }) {
  const [notices, setNotices] = useState(initialNotices);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  async function confirmDelete() {
    if (!pendingDelete) return;
    setDeleting(true);
    setError("");
    try {
      const res = await fetch(`/api/notices/${pendingDelete.id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to delete notice.");
      }
      setNotices((prev) => prev.filter((n) => n.id !== pendingDelete.id));
      setPendingDelete(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="min-h-screen bg-board-bg pb-20">
      <Head>
        <title>Notice Board · Reno Institute</title>
      </Head>

      <header className="bg-board-navy px-4 py-8 text-center text-white sm:py-10">
        <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-board-gold">
          Reno Institute · Campus Bulletin
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">Notice Board</h1>
      </header>
      <div className="masthead-rule mx-auto max-w-5xl" />

      <main className="mx-auto max-w-5xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-slate-600">
            {notices.length} {notices.length === 1 ? "notice" : "notices"} posted
          </p>
          <Link
            href="/notices/new"
            className="rounded-md bg-board-navy px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-board-navyLight"
          >
            + New notice
          </Link>
        </div>

        {error && (
          <div className="mb-4 rounded-md border border-urgent/40 bg-urgent-light px-4 py-2 text-sm text-urgent">
            {error}
          </div>
        )}

        {notices.length === 0 ? (
          <div className="rounded-md border border-dashed border-board-line bg-white/60 px-6 py-16 text-center">
            <p className="font-display text-lg text-board-navy">The board is empty.</p>
            <p className="mt-1 text-sm text-slate-500">Post the first notice to get things started.</p>
            <Link
              href="/notices/new"
              className="mt-4 inline-block rounded-md bg-board-navy px-4 py-2 text-sm font-medium text-white hover:bg-board-navyLight"
            >
              + New notice
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 pt-2 sm:grid-cols-2 lg:grid-cols-3">
            {notices.map((notice, i) => (
              <NoticeCard
                key={notice.id}
                notice={notice}
                tilt={TILTS[i % TILTS.length]}
                onDeleteClick={setPendingDelete}
              />
            ))}
          </div>
        )}
      </main>

      <ConfirmDialog
        open={!!pendingDelete}
        title="Delete this notice?"
        message={pendingDelete ? `"${pendingDelete.title}" will be permanently removed. This can't be undone.` : ""}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
        busy={deleting}
      />
    </div>
  );
}

export async function getServerSideProps() {
  const notices = await getAllNotices();
  return {
    props: {
      // Dates aren't JSON-serializable as Date objects across the SSR boundary.
      notices: JSON.parse(JSON.stringify(notices)),
    },
  };
}
