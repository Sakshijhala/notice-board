import { getNoticeById, updateNotice, deleteNotice } from "../../../lib/notices";
import { validateNotice } from "../../../lib/validate";

export default async function handler(req, res) {
  const id = Number(req.query.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Invalid notice id." });
  }

  if (req.method === "GET") {
    try {
      const notice = await getNoticeById(id);
      if (!notice) return res.status(404).json({ error: "Notice not found." });
      return res.status(200).json(notice);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to fetch notice." });
    }
  }

  if (req.method === "PUT" || req.method === "PATCH") {
    const { valid, errors, clean } = validateNotice(req.body || {});
    if (!valid) {
      return res.status(400).json({ error: "Validation failed.", fields: errors });
    }
    try {
      const existing = await getNoticeById(id);
      if (!existing) return res.status(404).json({ error: "Notice not found." });
      const notice = await updateNotice(id, clean);
      return res.status(200).json(notice);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to update notice." });
    }
  }

  if (req.method === "DELETE") {
    try {
      const existing = await getNoticeById(id);
      if (!existing) return res.status(404).json({ error: "Notice not found." });
      await deleteNotice(id);
      return res.status(200).json({ success: true });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to delete notice." });
    }
  }

  res.setHeader("Allow", ["GET", "PUT", "PATCH", "DELETE"]);
  return res.status(405).json({ error: `Method ${req.method} not allowed.` });
}
