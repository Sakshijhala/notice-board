import { useState } from "react";

const CATEGORIES = [
  { value: "EXAM", label: "Exam" },
  { value: "EVENT", label: "Event" },
  { value: "GENERAL", label: "General" },
];

// Resizes/compresses an image file in the browser before it's turned into
// a base64 data URL, so notices don't bloat the database with huge photos.
function fileToCompressedDataUrl(file, maxWidth = 900, quality = 0.7) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Could not decode image file."));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function toDateInputValue(value) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 10);
}

export default function NoticeForm({ initialNotice, onSubmit, submitLabel }) {
  const [title, setTitle] = useState(initialNotice?.title || "");
  const [body, setBody] = useState(initialNotice?.body || "");
  const [category, setCategory] = useState(initialNotice?.category || "GENERAL");
  const [priority, setPriority] = useState(initialNotice?.priority || "NORMAL");
  const [publishDate, setPublishDate] = useState(toDateInputValue(initialNotice?.publishDate) || toDateInputValue(new Date()));
  const [image, setImage] = useState(initialNotice?.image || null);
  const [imageBusy, setImageBusy] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  // Client-side validation for fast feedback. The API route re-validates
  // everything on the server regardless -- this is convenience, not the
  // source of truth.
  function validateClientSide() {
    const next = {};
    if (!title.trim()) next.title = "Title is required.";
    if (!body.trim()) next.body = "Body is required.";
    if (!publishDate || Number.isNaN(new Date(publishDate).getTime())) {
      next.publishDate = "A valid publish date is required.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleImageChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageBusy(true);
    setFormError("");
    try {
      const dataUrl = await fileToCompressedDataUrl(file);
      setImage(dataUrl);
    } catch (err) {
      setFormError(err.message || "Could not process the selected image.");
    } finally {
      setImageBusy(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");
    if (!validateClientSide()) return;

    setSubmitting(true);
    try {
      await onSubmit({ title, body, category, priority, publishDate, image });
    } catch (err) {
      setFormError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {formError && (
        <div className="rounded-md border border-urgent/40 bg-urgent-light px-4 py-2 text-sm text-urgent">
          {formError}
        </div>
      )}

      <div>
        <label htmlFor="title" className="block text-sm font-medium text-board-navy">
          Title
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1 w-full rounded-md border border-board-line px-3 py-2 text-sm focus:border-board-navy focus:outline-none focus:ring-1 focus:ring-board-navy"
          placeholder="e.g. Mid-semester exam schedule released"
        />
        {errors.title && <p className="mt-1 text-xs text-urgent">{errors.title}</p>}
      </div>

      <div>
        <label htmlFor="body" className="block text-sm font-medium text-board-navy">
          Body
        </label>
        <textarea
          id="body"
          rows={5}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="mt-1 w-full rounded-md border border-board-line px-3 py-2 text-sm focus:border-board-navy focus:outline-none focus:ring-1 focus:ring-board-navy"
          placeholder="Full notice details…"
        />
        {errors.body && <p className="mt-1 text-xs text-urgent">{errors.body}</p>}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-board-navy">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 w-full rounded-md border border-board-line bg-white px-3 py-2 text-sm focus:border-board-navy focus:outline-none focus:ring-1 focus:ring-board-navy"
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <span className="block text-sm font-medium text-board-navy">Priority</span>
          <div className="mt-2 flex gap-4">
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="radio"
                name="priority"
                value="NORMAL"
                checked={priority === "NORMAL"}
                onChange={() => setPriority("NORMAL")}
                className="text-board-navy focus:ring-board-navy"
              />
              Normal
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="radio"
                name="priority"
                value="URGENT"
                checked={priority === "URGENT"}
                onChange={() => setPriority("URGENT")}
                className="text-urgent focus:ring-urgent"
              />
              Urgent
            </label>
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="publishDate" className="block text-sm font-medium text-board-navy">
          Publish date
        </label>
        <input
          id="publishDate"
          type="date"
          value={publishDate}
          onChange={(e) => setPublishDate(e.target.value)}
          className="mt-1 w-full rounded-md border border-board-line px-3 py-2 text-sm focus:border-board-navy focus:outline-none focus:ring-1 focus:ring-board-navy sm:w-64"
        />
        {errors.publishDate && <p className="mt-1 text-xs text-urgent">{errors.publishDate}</p>}
      </div>

      <div>
        <label htmlFor="image" className="block text-sm font-medium text-board-navy">
          Image <span className="font-normal text-slate-400">(optional)</span>
        </label>
        <input
          id="image"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="mt-1 block w-full text-sm text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-board-navy file:px-3 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-board-navyLight"
        />
        {imageBusy && <p className="mt-1 text-xs text-slate-500">Processing image…</p>}
        {image && (
          <div className="mt-3 flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt="Notice preview" className="h-20 w-28 rounded object-cover" />
            <button
              type="button"
              onClick={() => setImage(null)}
              className="text-xs font-medium text-urgent hover:underline"
            >
              Remove image
            </button>
          </div>
        )}
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting || imageBusy}
          className="rounded-md bg-board-navy px-5 py-2 text-sm font-medium text-white hover:bg-board-navyLight focus:outline-none focus:ring-2 focus:ring-board-navy/40 disabled:opacity-50"
        >
          {submitting ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
