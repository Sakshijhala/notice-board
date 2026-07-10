import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import NoticeForm from "../../components/NoticeForm";

export default function NewNotice() {
  const router = useRouter();

  async function handleSubmit(values) {
    const res = await fetch("/api/notices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || "Failed to create notice.");
    }
    router.push("/");
  }

  return (
    <div className="min-h-screen bg-board-bg pb-20">
      <Head>
        <title>New notice · Reno Institute</title>
      </Head>

      <header className="bg-board-navy px-4 py-8 text-center text-white sm:py-10">
        <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-board-gold">
          Reno Institute · Campus Bulletin
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">Post a notice</h1>
      </header>
      <div className="masthead-rule mx-auto max-w-2xl" />

      <main className="mx-auto max-w-2xl px-4 py-8">
        <Link href="/" className="text-sm font-medium text-board-navy hover:underline">
          ← Back to board
        </Link>
        <div className="mt-4 rounded-md border border-board-line bg-white p-6 shadow-sm">
          <NoticeForm onSubmit={handleSubmit} submitLabel="Post notice" />
        </div>
      </main>
    </div>
  );
}
