const BASE = "/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  const isJson = res.headers.get("content-type")?.includes("application/json");
  const body = isJson ? await res.json() : null;

  if (!res.ok) {
    const message =
      (body && (body.errors ? body.errors.join(" ") : body.error)) ||
      `Request failed with status ${res.status}`;
    throw new Error(message);
  }

  return body;
}

export const api = {
  // Snippets
  getSnippets: (params = {}) => {
    const query = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v !== undefined && v !== "")
    ).toString();
    return request(`/snippets${query ? `?${query}` : ""}`);
  },
  getSnippet: (id) => request(`/snippets/${id}`),
  createSnippet: (data) =>
    request("/snippets", { method: "POST", body: JSON.stringify(data) }),
  updateSnippet: (id, data) =>
    request(`/snippets/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteSnippet: (id) => request(`/snippets/${id}`, { method: "DELETE" }),
  star: (id) => request(`/snippets/${id}/star`, { method: "POST" }),
  unstar: (id) => request(`/snippets/${id}/star`, { method: "DELETE" }),

  // Collections
  getCollections: () => request("/collections"),
  createCollection: (data) =>
    request("/collections", { method: "POST", body: JSON.stringify(data) }),
  updateCollection: (id, data) =>
    request(`/collections/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteCollection: (id) => request(`/collections/${id}`, { method: "DELETE" }),

  // Meta
  getLanguages: () => request("/languages"),
};
