import { getAllNotices, createNotice } from "../../../lib/notices";
import { validateNotice } from "../../../lib/validate";

export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      const notices = await getAllNotices();
      return res.status(200).json(notices);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to fetch notices." });
    }
  }

  if (req.method === "POST") {
    const { valid, errors, clean } = validateNotice(req.body || {});
    if (!valid) {
      return res.status(400).json({ error: "Validation failed.", fields: errors });
    }
    try {
      const notice = await createNotice(clean);
      return res.status(201).json(notice);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to create notice." });
    }
  }

  res.setHeader("Allow", ["GET", "POST"]);
  return res.status(405).json({ error: `Method ${req.method} not allowed.` });
}
