import React, { useMemo, useState } from "react";
import {
  FiUser, FiMail, FiLock, FiUserPlus,
  FiUserCheck, FiCalendar, FiClock, FiChevronDown, FiCheck
} from "react-icons/fi";

const DOCTORS = [
  { id: "dr-aysel", name: "Dr. Aysel Məmmədova", spec: "Cardiology",    slots: ["09:00","09:30","10:00","10:30","11:00"] },
  { id: "dr-murad", name: "Dr. Murad Əliyev",     spec: "Neurology",     slots: ["11:30","12:00","12:30","13:00"] },
  { id: "dr-nigar", name: "Dr. Nigar Qasımova",   spec: "Ophthalmology", slots: ["15:00","15:30","16:00","16:30"] },
];


const BASE = (import.meta.env.VITE_API_URL || "").trim().replace(/\/$/, "");
const api = (p) => (BASE ? `${BASE}${p}` : p);

function normalizeDate(input) {
  if (!input) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(input)) return input;
  const d = new Date(input);
  if (Number.isNaN(d.getTime())) return input;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

const primary = "bg-[#4753BF] text-white";
const primaryHover = "hover:bg-[#3e49b3]";
const softCard = "bg-white rounded-2xl shadow-sm border border-slate-200";

function Step({ done, current, label, icon: Icon }) {
  return (
    <li className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${current ? "border-slate-900" : "border-slate-200"} bg-white`}>
      <span
        className={`w-7 h-7 grid place-items-center rounded-full text-xs font-semibold
        ${done ? "bg-emerald-100 text-emerald-700" : current ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600"}`}
      >
        {done ? <FiCheck /> : <Icon />}
      </span>
      <span className={`text-sm ${done ? "text-emerald-700" : current ? "text-slate-900" : "text-slate-600"}`}>{label}</span>
    </li>
  );
}

function Row({ icon, label, value }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 text-slate-400">{icon}</span>
      <div>
        <div className="text-slate-500 text-sm">{label}</div>
        <div className="font-medium text-slate-900">{value || "—"}</div>
      </div>
    </li>
  );
}

export default function Appointment() {
  const [name, setName]   = useState("");
  const [email, setEmail] = useState("");
  const [pwd, setPwd]     = useState("");
  const [patientId, setPid] = useState("");

  const [token, setToken] = useState(() => localStorage.getItem("token") || "");

  const [doctorId, setDoctor] = useState("");
  const [date, setDate]       = useState("");
  const [time, setTime]       = useState("");
  const [note, setNote]       = useState("");

  const [submitting, setSubmitting]   = useState(false);
  const [authLoading, setAuthLoading] = useState(false);

  const doc = useMemo(() => DOCTORS.find(d => d.id === doctorId), [doctorId]);

  const handleQuickRegister = async (e) => {
    e.preventDefault();
    if (!name || !email || !pwd) return alert("Ad, email və şifrə doldurulmalıdır.");
    setAuthLoading(true);

    try {
      const res = await fetch(api("/api/register"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password: pwd }),
      });

      if (res.status === 201 || res.ok) {
        const data = await res.json();
        setPid(data.patientId);
        setToken(data.token);
        localStorage.setItem("token", data.token);
        alert("Qeydiyyat tamamlandı ");
        return;
      }

      if (res.status === 409) {
        const res2 = await fetch(api("/api/login"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password: pwd }),
        });
        if (!res2.ok) {
          const err = await res2.json().catch(() => ({}));
          alert("Bu email artıq mövcuddur, lakin giriş alınmadı: " + (err?.error || "parol?"));
          return;
        }
        const data = await res2.json();
        setPid(data.patientId);
        setToken(data.token);
        localStorage.setItem("token", data.token);
        alert("Uğurla daxil oldun ");
        return;
      }

      const t = await res.text();
      alert("Qeydiyyat alınmadı: " + t);
    } catch {
      alert("Şəbəkə xətası. Server işləyirmi?");
    } finally {
      setAuthLoading(false);
    }
  };

  const canBook = !!token && !!doctorId && !!date && !!time;

  const book = async (e) => {
    e.preventDefault();
    if (!canBook) return;
    setSubmitting(true);
    try {
      const safeDate = normalizeDate(date);

      const res = await fetch(api("/api/appointments"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ doctorId, date: safeDate, time, note }),
      });

      if (!res.ok) {
        let msg = "";
        try {
          const j = await res.json();
          msg = j?.error ? j.error : JSON.stringify(j);
        } catch {
          msg = await res.text();
        }
        alert("Görüş alınmadı: " + msg);
        return;
      }
      alert("Görüş yaradıldı ");
    } catch {
      alert("Şəbəkə xətası. Server işləyirmi?");
    } finally {
      setSubmitting(false);
    }
  };

  const step1Done = !!token;
  const step2Done = step1Done && !!doctorId;
  const step3Done = step2Done && !!time;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">Qeydiyyat</h1>
          <p className="text-slate-600 mt-2">Həkim və münasib vaxt seçib onlayn görüş təyin et.</p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
          <Step done={step1Done} current={!step1Done} label="Sürətli Qeydiyyat" icon={FiUserPlus} />
          <Step done={step2Done} current={step1Done && !step2Done} label="Həkim seç" icon={FiUserCheck} />
          <Step done={step3Done} current={step2Done && !step3Done} label="Vaxt təyin et" icon={FiClock} />
        </ol>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
          <div className="space-y-6">
            <form onSubmit={handleQuickRegister} className={`${softCard} p-6`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">
                  Sürətli qeydiyyat <span className="text-slate-400">(register / auto-login)</span>
                </h3>
                <span className="px-3 py-1 rounded-full text-xs bg-indigo-50 text-[#4753BF]">
                  {token ? "Logged in" : "Demo"}
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-sm text-slate-600 mb-1">Ad</span>
                  <div className="relative">
                    <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      value={name} onChange={(e)=>setName(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 pl-10 pr-3 h-11 focus:outline-none focus:ring-2 focus:ring-slate-200"
                      placeholder="Ad Soyad"
                    />
                  </div>
                </label>

                <label className="block">
                  <span className="block text-sm text-slate-600 mb-1">Email</span>
                  <div className="relative">
                    <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email" value={email} onChange={(e)=>setEmail(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 pl-10 pr-3 h-11 focus:outline-none focus:ring-2 focus:ring-slate-200"
                      placeholder="you@example.com"
                    />
                  </div>
                </label>

                <label className="block md:col-span-2">
                  <span className="block text-sm text-slate-600 mb-1">Şifrə</span>
                  <div className="relative">
                    <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="password" value={pwd} onChange={(e)=>setPwd(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 pl-10 pr-3 h-11 focus:outline-none focus:ring-2 focus:ring-slate-200"
                      placeholder="••••••••"
                    />
                  </div>
                </label>
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  type="submit" disabled={authLoading}
                  className={`h-11 px-5 rounded-xl ${primary} ${primaryHover} font-semibold transition-colors disabled:opacity-60`}
                >
                  {authLoading ? "Gözlə..." : token ? "Yenidən qeydiyyat / login" : "Qeydiyyat / Login"}
                </button>
              </div>
            </form>

            <form onSubmit={book} className={`${softCard} p-6`}>
              <div className="grid md:grid-cols-2 gap-6">
                <label className="block">
                  <span className="block text-sm text-slate-600 mb-1">Həkim</span>
                  <div className="relative">
                    <FiUserCheck className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <select
                      value={doctorId}
                      onChange={(e)=>{ setDoctor(e.target.value); setTime(""); }}
                      className="appearance-none w-full rounded-xl border border-slate-300 pl-10 pr-10 h-11 focus:outline-none focus:ring-2 focus:ring-slate-200"
                    >
                      <option value="">Seç</option>
                      {DOCTORS.map(d => (
                        <option key={d.id} value={d.id}>{d.name} — {d.spec}</option>
                      ))}
                    </select>
                    <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>
                </label>

                <label className="block">
                  <span className="block text-sm text-slate-600 mb-1">Tarix</span>
                  <div className="relative">
                    <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="date" value={date} onChange={(e)=>setDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 pl-10 pr-3 h-11 focus:outline-none focus:ring-2 focus:ring-slate-200"
                    />
                  </div>
                </label>

                <label className="block md:col-span-2">
                  <span className="block text-sm text-slate-600 mb-2">Vaxt</span>
                  <div className={`grid grid-cols-3 sm:grid-cols-5 gap-2 ${!doctorId ? "opacity-50 pointer-events-none" : ""}`}>
                    {(doc?.slots ?? []).map(s => (
                      <button
                        type="button" key={s} onClick={()=>setTime(s)}
                        className={`h-10 rounded-lg border text-sm px-3
                        ${time===s ? "bg-slate-900 text-white border-slate-900" : "bg-white border-slate-300 hover:bg-slate-100"}`}
                      >
                        <span className="inline-flex items-center gap-2"><FiClock /> {s}</span>
                      </button>
                    ))}
                    {!doctorId && <div className="col-span-full text-slate-400 text-sm mt-1">Əvvəl həkim seç</div>}
                  </div>
                </label>

                <label className="block md:col-span-2">
                  <span className="block text-sm text-slate-600 mb-1">Qeyd (opsional)</span>
                  <textarea
                    rows={3} value={note} onChange={(e)=>setNote(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 p-3 focus:outline-none focus:ring-2 focus:ring-slate-200"
                    placeholder="Qısa qeyd..."
                  />
                </label>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <button
                  type="submit" disabled={!canBook || submitting}
                  className={`px-5 h-11 rounded-xl font-semibold ${primary} ${primaryHover} disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {submitting ? "Göndərilir..." : "Book Appointment"}
                </button>
                <div className="text-sm text-slate-500">
                  {token ? "" : "Əvvəl qeydiyyat / login et."} {doctorId ? doc?.name : "Həkim seç"} {date && time ? `— ${date} ${time}` : ""}
                </div>
              </div>
            </form>
          </div>

          <aside className="space-y-6">
            <div className={`${softCard} p-5`}>
              <h3 className="text-base font-semibold mb-4">Görüş xülasəsi</h3>
              <ul className="space-y-3">
                <Row icon={<FiUser/>}       label="Ad Soyad" value={name} />
                <Row icon={<FiMail/>}       label="Email"    value={email} />
                <Row icon={<FiUserCheck/>}  label="Həkim"    value={doc ? `${doc.name} — ${doc.spec}` : ""} />
                <Row icon={<FiCalendar/>}   label="Tarix"    value={date} />
                <Row icon={<FiClock/>}      label="Saat"     value={time} />
              </ul>
              {token && doctorId && date && time && (
                <div className="mt-4 flex items-center gap-2 text-emerald-700 text-sm">
                  <FiCheck /> Məlumatlar tamamdır.
                </div>
              )}
            </div>

            <div className={`${softCard} p-5`}>
              <h3 className="text-base font-semibold mb-2">Qaydalar</h3>
              <p className="text-sm text-slate-600">
                Görüşdən 3 saat öncəyə qədər pulsuz ləğv etmək mümkündür. Gecikmə zamanı slot yenidən təyin oluna bilər.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
