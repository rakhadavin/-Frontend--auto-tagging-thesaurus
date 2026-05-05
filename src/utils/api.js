const BASE = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

async function handleResponse(res) {
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.detail || `HTTP ${res.status}`);
  }
  return data;
}

export async function categorizeFile(file, confidenceThreshold = 60) {
  const form = new FormData();
  form.append("file", file);
  form.append("confidence_threshold", confidenceThreshold);
  const res = await fetch(`${BASE}/documents/upload`, { method: "POST", body: form });
  return handleResponse(res);
}

export async function categorizeText(text, confidenceThreshold = 60) {
  const res = await fetch(`${BASE}/documents/categorize`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, confidence_threshold: confidenceThreshold }),
  });
  return handleResponse(res);
}

export async function getCategories() {
  const res = await fetch(`${BASE}/categories/`);
  return handleResponse(res);
}

export async function addCategory(entry) {
  const res = await fetch(`${BASE}/categories/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(entry),
  });
  return handleResponse(res);
}
