const API_BASE = import.meta.env.VITE_API_BASE;

async function request(path, options = {}) {
  const token = localStorage.getItem("modakalay_token");
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || "Request failed");
  }
  return data;
}

export const api = {
  getWorkshops: (all = false) => request(`/workshops${all ? "?all=true" : ""}`),
  getMenu: (all = false) => request(`/menu${all ? "?all=true" : ""}`),
  getVideos: () => request("/videos"),
  getGallery: () => request("/gallery"),
  subscribe: (email, name) =>
    request("/subscribers/subscribe", {
      method: "POST",
      body: JSON.stringify({ email, name }),
    }),
  login: (email, password) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  createWorkshop: (data) =>
    request("/workshops", { method: "POST", body: JSON.stringify(data) }),
  updateWorkshop: (id, data) =>
    request(`/workshops/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteWorkshop: (id) => request(`/workshops/${id}`, { method: "DELETE" }),
  createMenuItem: (data) =>
    request("/menu", { method: "POST", body: JSON.stringify(data) }),
  updateMenuItem: (id, data) =>
    request(`/menu/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteMenuItem: (id) => request(`/menu/${id}`, { method: "DELETE" }),
  createVideo: (data) =>
    request("/videos", { method: "POST", body: JSON.stringify(data) }),
  updateVideo: (id, data) =>
    request(`/videos/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteVideo: (id) => request(`/videos/${id}`, { method: "DELETE" }),
  createGalleryImage: (data) =>
    request("/gallery", { method: "POST", body: JSON.stringify(data) }),
  deleteGalleryImage: (id) => request(`/gallery/${id}`, { method: "DELETE" }),
  getSubscribers: () => request("/subscribers"),
  deleteSubscriber: (id) => request(`/subscribers/${id}`, { method: "DELETE" }),
};
