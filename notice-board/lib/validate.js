const CATEGORIES = ["EXAM", "EVENT", "GENERAL"];
const PRIORITIES = ["URGENT", "NORMAL"];

// Runs on the server, inside the API routes. Never trust the client --
// the browser-side form also validates, but this is the source of truth.
export function validateNotice(data) {
  const errors = {};

  const title = typeof data.title === "string" ? data.title.trim() : "";
  const body = typeof data.body === "string" ? data.body.trim() : "";

  if (!title) errors.title = "Title is required.";
  else if (title.length > 200) errors.title = "Title must be 200 characters or fewer.";

  if (!body) errors.body = "Body is required.";

  if (!CATEGORIES.includes(data.category)) {
    errors.category = `Category must be one of: ${CATEGORIES.join(", ")}.`;
  }

  if (!PRIORITIES.includes(data.priority)) {
    errors.priority = `Priority must be one of: ${PRIORITIES.join(", ")}.`;
  }

  const parsedDate = data.publishDate ? new Date(data.publishDate) : null;
  if (!data.publishDate || !parsedDate || Number.isNaN(parsedDate.getTime())) {
    errors.publishDate = "A valid publish date is required.";
  }

  // Optional field -- only type-check if present.
  if (data.image !== undefined && data.image !== null && typeof data.image !== "string") {
    errors.image = "Image must be a string (data URL) if provided.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    clean: {
      title,
      body,
      category: data.category,
      priority: data.priority,
      publishDate: parsedDate,
      image: data.image || null,
    },
  };
}

export { CATEGORIES, PRIORITIES };
