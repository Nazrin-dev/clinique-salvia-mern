import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AdminApi } from "../../services/adminApi";

export default function AdminDashboard() {
  const [kpi, setKpi] = useState(null);
  const [err, setErr] = useState("");

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const out = () => {
    localStorage.removeItem("adminKey");
    localStorage.removeItem("admin_token");
    localStorage.removeItem("role");
    location.href = "/admin/login";
  };

  useEffect(() => {
    (async () => {
      const r = await AdminApi.getKpis();
      if (r.ok) setKpi(r.data);
      else setErr(r.message || "KPI yükləmə xətası");
    })();
  }, []);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const r = await AdminApi.listAppointments({ limit: 100 }); 
      if (r.ok) setItems(r.items || []);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="grid grid-cols-[240px_1fr] grid-rows-[64px_1fr] min-h-screen">
        <aside className="row-span-2 bg-white border-r border-slate-200">
          <div className="h-16 flex items-center px-5 border-b border-slate-200">
            <div className="text-lg font-semibold tracking-tight">Clinique&nbsp;Salvia</div>
          </div>
          <nav className="p-3 space-y-1">
            <Link to="/admin" className="block px-3 py-2 rounded-lg text-sm font-medium bg-slate-100 text-slate-900">Dashboard</Link>
            <Link to="/admin/doctors" className="block px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-slate-100">Həkimlər</Link>
          </nav>
        </aside>

        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span className="font-medium text-slate-800">Dashboard</span>
            <span>/</span>
            <span>Overview</span>
          </div>
          <div className="flex items-center gap-3">
            <input
              placeholder="Axtar..."
              className="h-9 w-56 rounded-lg border border-slate-200 px-3 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
            />
            <button onClick={out} className="h-9 rounded-lg border border-slate-300 px-3 text-sm hover:bg-slate-100">
              Çıxış
            </button>
          </div>
        </header>

        <main className="p-6">
          <div className="max-w-[1200px] mx-auto">
            {err && (
              <div className="mb-4 bg-rose-50 text-rose-700 border border-rose-200 rounded-lg px-4 py-3 text-sm">
                {err}
              </div>
            )}

            <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <KpiCard label="Həkimlər" value={kpi ? kpi.totalDoctors : "…"} />
              <KpiCard label="Qəbullar (bu gün)" value={kpi ? kpi.apptToday : "…"} />
              <KpiCard label="İstifadəçilər" value={kpi ? kpi.totalPatients : "…"} />
            </section>

            <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2 bg-white border border-slate-200 rounded-xl">
                <div className="px-5 py-4 border-b border-slate-200">
                  <h2 className="text-base font-semibold">Bütün qəbullar</h2>
                </div>

                {loading ? (
                  <div className="p-6">Yüklənir…</div>
                ) : items.length === 0 ? (
                  <div className="p-6 text-slate-500">Qəbul yoxdur.</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="min-w-full text-sm">
                      <thead>
                        <tr className="text-left text-slate-500 border-b border-slate-200">
                          <th className="px-5 py-3 font-medium">Pasiyent</th>
                          <th className="px-5 py-3 font-medium">Həkim</th>
                          <th className="px-5 py-3 font-medium">Tarix</th>
                          <th className="px-5 py-3 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {items.map((r) => (
                          <tr key={r._id} className="hover:bg-slate-50">
                            <td className="px-5 py-3">{r.patientName}</td>
                            <td className="px-5 py-3">{r.doctorName || r.doctorId}</td>
                            <td className="px-5 py-3">{new Date(r.datetime).toLocaleString()}</td>
                            <td className="px-5 py-3">
                              <StatusBadge
                                label={
                                  r.status === "confirmed"
                                    ? "Təsdiqləndi"
                                    : r.status === "cancelled"
                                    ? "Ləğv edildi"
                                    : "Gözləyir"
                                }
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div className="bg-white border border-slate-200 rounded-xl">
                  <div className="px-5 py-4 border-b border-slate-200">
                    <h3 className="text-base font-semibold">Tez əməliyyatlar</h3>
                  </div>
                  <div className="p-5 grid grid-cols-1 gap-3">
                    <Link
                      to="/appointment"
                      className="h-10 inline-flex items-center justify-center rounded-lg border border-slate-300 text-sm hover:bg-slate-100"
                    >
                      Yeni qəbul yaradın
                    </Link>
                    <Link
                      to="/admin/doctors"
                      className="h-10 inline-flex items-center justify-center rounded-lg border border-slate-300 text-sm hover:bg-slate-100"
                    >
                      Həkim əlavə et
                    </Link>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl">
                  <div className="px-5 py-4 border-b border-slate-200">
                    <h3 className="text-base font-semibold">Sistem statusu</h3>
                  </div>
                  <ul className="p-5 space-y-3 text-sm">
                    <li className="flex items-center justify-between">
                      <span>API</span>
                      <span className="inline-flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                        <span className="text-emerald-700">aktiv</span>
                      </span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>DB</span>
                      <span className="inline-flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                        <span className="text-emerald-700">qoşulu</span>
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

function KpiCard({ label, value, note }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="text-xs uppercase tracking-wide text-slate-500">{label}</div>
      <div className="mt-2 text-3xl font-semibold">{value}</div>
      {note && <div className="mt-1 text-xs text-slate-500">{note}</div>}
    </div>
  );
}

function StatusBadge({ label }) {
  const map = {
    "Təsdiqləndi": "bg-emerald-50 text-emerald-700 border-emerald-200",
    "Gözləyir": "bg-amber-50 text-amber-700 border-amber-200",
    "Ləğv edildi": "bg-rose-50 text-rose-700 border-rose-200",
  };
  const cls = map[label] || "bg-slate-50 text-slate-700 border-slate-200";
  return (
    <span className={`inline-flex items-center h-7 px-3 rounded-full text-xs border ${cls}`}>
      {label}
    </span>
  );
}
