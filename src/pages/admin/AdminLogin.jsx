import { useState } from "react";
import { FiUser, FiLock, FiEye, FiEyeOff } from "react-icons/fi";

const BASE = (import.meta.env.VITE_API_URL || "http://localhost:5001").replace(/\/$/, "");
const api  = (p) => (BASE ? BASE + p : p);

export default function AdminLogin() {
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState(""); 
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      const r = await fetch(api("/api/admin/auth/login"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      let j = {};
      try { j = await r.json(); } catch {}

      if (!r.ok || !j.ok || !j.token) {
        setErr(j.error || "Email və ya şifrə yalnışdır");
        return;
      }

      localStorage.setItem("admin_token", j.token);
      localStorage.removeItem("adminKey");
      localStorage.setItem("role", "admin");

      location.href = "/admin";
    } catch {
      setErr("Şəbəkə xətası. Yenidən cəhd et.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-200 to-cyan-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
          <div className="px-8 pt-8 pb-4 text-center">
            <div className="mx-auto w-12 h-12 grid place-items-center rounded-xl bg-indigo-100 text-indigo-600 text-2xl font-bold">
              CS
            </div>
            <h1 className="mt-4 text-2xl font-bold text-gray-800">Admin Panelə giriş</h1>
            <p className="text-gray-500 text-sm">Clinique Salvia idarəetmə sistemi</p>
          </div>

          <form onSubmit={onSubmit} className="px-8 pb-8 space-y-4">
            {err && (
              <div className="text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-sm">
                {err}
              </div>
            )}

            <div className="relative">
              <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                className="w-full rounded-lg border border-gray-300 pl-10 pr-3 py-3 outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                type="email"
                autoComplete="username"
              />
            </div>

            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                className="w-full rounded-lg border border-gray-300 pl-10 pr-10 py-3 outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition"
                type={showPwd ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Şifrə"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPwd((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                aria-label={showPwd ? "Şifrəni gizlət" : "Şifrəni göstər"}
              >
                {showPwd ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            <button
              disabled={loading}
              className="w-full h-11 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading && <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />}
              {loading ? "Giriş edilir..." : "Daxil ol"}
            </button>

            <p className="text-center text-xs text-gray-400">
              © {new Date().getFullYear()} Clinique Salvia
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
