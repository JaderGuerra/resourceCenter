function normalize(value) {
  return (value || "").toString().trim().toLowerCase();
}

function escapeHtml(text) {
  if (typeof text === "string") {
    return (text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
}