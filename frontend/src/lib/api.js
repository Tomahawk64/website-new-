const DEFAULT_BASE_URL = "http://localhost:8000";

function getBaseUrl() {
  return (
    process.env.REACT_APP_API_BASE_URL ||
    process.env.REACT_APP_BACKEND_URL ||
    DEFAULT_BASE_URL
  ).replace(/\/$/, "");
}

export async function apiFetch(path, { method = "GET", body, headers, signal } = {}) {
  const baseUrl = getBaseUrl();
  const url = path.startsWith("http") ? path : `${baseUrl}${path}`;

  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(headers || {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    signal,
  });

  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  if (!res.ok) {
    const message =
      (data && (data.detail || data.message)) ||
      `Request failed (${res.status})`;
    const err = new Error(message);
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}

export const api = {
  health: () => apiFetch("/api/health"),
  companyInfo: () => apiFetch("/api/company/info"),
  stats: () => apiFetch("/api/stats"),
  services: () => apiFetch("/api/services"),
  team: () => apiFetch("/api/team"),
  testimonials: () => apiFetch("/api/testimonials"),
  positions: () => apiFetch("/api/careers/positions"),
  blogPosts: (category) =>
    apiFetch(category ? `/api/blog/posts?category=${encodeURIComponent(category)}` : "/api/blog/posts"),
  blogPost: (slug) => apiFetch(`/api/blog/posts/${encodeURIComponent(slug)}`),
  createLead: (payload) => apiFetch("/api/leads", { method: "POST", body: payload }),
  subscribeNewsletter: (payload) =>
    apiFetch("/api/newsletter/subscribe", { method: "POST", body: payload }),
  applyCareer: (payload) => apiFetch("/api/careers/apply", { method: "POST", body: payload }),
  chat: (payload) => apiFetch("/api/chat", { method: "POST", body: payload }),
};
