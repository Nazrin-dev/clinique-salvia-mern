// client/src/services/adminApi.js
const BASE = import.meta.env.VITE_API_URL || "http://localhost:5001";

function headers() {
  const jwt = localStorage.getItem("admin_token");
  const legacy = localStorage.getItem("adminKey") || "";
  const h = { "Content-Type": "application/json" };
  if (jwt) h.Authorization = `Bearer ${jwt}`;
  if (!jwt && legacy) h["x-admin-token"] = legacy;
  return h;
}

async function j(res) {
  try {
    const data = await res.json();
    if (!res.ok && data && typeof data === "object" && !data.ok) return data;
    return data;
  } catch {
    return { ok: false, message: res.statusText || "Network/parse error" };
  }
}

function qs(params = {}) {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v === undefined || v === null || v === "") return;
    sp.set(k, String(v));
  });
  const str = sp.toString();
  return str ? `?${str}` : "";
}

export const AdminApi = {
  // --- Auth (düzəliş EDİLDİ) ---
  async adminLogin({ email, password }) {
    const res = await fetch(`${BASE}/api/admin/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    return j(res);
  },

  // --- Doctors ---
  // q, page, limit, sort (new|old|name)
  async listDoctors({ q = "", page = 1, limit = 10, sort = "new" } = {}) {
    const res = await fetch(
      `${BASE}/api/admin/doctors${qs({ q, page, limit, sort })}`,
      { headers: headers() }
    );
    return j(res);
  },

  async createDoctor(payload) {
    const res = await fetch(`${BASE}/api/admin/doctors`, {
      method: "POST",
      headers: headers(),
      body: JSON.stringify(payload),
    });
    return j(res);
  },

  async updateDoctor(id, payload) {
    const res = await fetch(`${BASE}/api/admin/doctors/${id}`, {
      method: "PUT",
      headers: headers(),
      body: JSON.stringify(payload),
    });
    return j(res);
  },

  async deleteDoctor(id) {
    const res = await fetch(`${BASE}/api/admin/doctors/${id}`, {
      method: "DELETE",
      headers: headers(),
    });
    return j(res);
  },

  // --- KPIs ---
  async getKpis() {
    const res = await fetch(`${BASE}/api/admin/kpis`, { headers: headers() });
    return j(res);
  },

  // --- Appointments ---
  async listAppointments({ q = "", page = 1, limit = 50, recent = false } = {}) {
    const res = await fetch(
      `${BASE}/api/admin/appointments${qs({ q, page, limit, recent: recent ? 1 : undefined })}`,
      { headers: headers() }
    );
    return j(res);
  },

  async createAppointment(payload) {
    const res = await fetch(`${BASE}/api/admin/appointments`, {
      method: "POST",
      headers: headers(),
      body: JSON.stringify(payload),
    });
    return j(res);
  },

  async updateAppointment(id, payload) {
    const res = await fetch(`${BASE}/api/admin/appointments/${id}`, {
      method: "PUT",
      headers: headers(),
      body: JSON.stringify(payload),
    });
    return j(res);
  },

  async deleteAppointment(id) {
    const res = await fetch(`${BASE}/api/admin/appointments/${id}`, {
      method: "DELETE",
      headers: headers(),
    });
    return j(res);
  },
};
