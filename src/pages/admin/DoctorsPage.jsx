import React, { useEffect, useState } from "react";
import { AdminApi } from "../../services/adminApi";

const Badge = ({ children, color = "emerald" }) => (
  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-${color}-100 text-${color}-800`}>
    {children}
  </span>
);

const PillButton = ({ className = "", ...props }) => (
  <button {...props} className={`px-4 py-2 rounded-xl shadow hover:shadow-md transition ${className}`} />
);

const Input = (p) => (
  <input
    {...p}
    className={`border rounded-xl px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 ${p.className || ""}`}
  />
);

function Modal({ open, title, onClose, children, footer }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg">
          <div className="px-6 py-4 border-b flex items-center justify-between">
            <h3 className="text-lg font-semibold">{title}</h3>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-800">✕</button>
          </div>
          <div className="p-6">{children}</div>
          {footer && <div className="px-6 py-4 border-t bg-gray-50 rounded-b-2xl">{footer}</div>}
        </div>
      </div>
    </div>
  );
}

const SPECIALTIES = [
  "Cardiology",
  "Neurology",
  "Dermatology",
  "Pediatrics",
  "Ophthalmology",
  "Orthopedics",
  "Oncology",
  "Endocrinology",
  "Gastroenterology",
  "Pulmonology",
  "Psychiatry",
  "Urology",
  "Gynecology",
  "Rheumatology",
  "ENT (Otolaryngology)",
  "General Surgery",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
const PHONE_REGEX = /^\+?\d{7,15}$/; 

export default function DoctorsPage() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const limit = 8;
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const sort = "new";

  const emptyForm = { name: "", surname: "", specialty: "", email: "", phone: "", active: true };
  const [openModal, setOpenModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const [errors, setErrors] = useState({ email: "", phone: "" });

  const [pendingDelete, setPendingDelete] = useState(null);

  const validateField = (field, val) => {
    if (field === "email") {
      setErrors((e) => ({
        ...e,
        email: val && !EMAIL_REGEX.test(val) ? "Email formatı səhvdir (məs: name@domain.com)" : "",
      }));
    }
    if (field === "phone") {
      setErrors((e) => ({
        ...e,
        phone: val && !PHONE_REGEX.test(val) ? "Telefon yalnız rəqəm və + qəbul edir (7–15 simvol)" : "",
      }));
    }
  };

  const load = async (p = page) => {
    setLoading(true);
    const r = await AdminApi.listDoctors({ q, page: p, limit, sort });
    if (r?.ok) {
      setItems(r.items || []);
      setPages(r.pages || 1);
      setTotal(r.total ?? (r.items?.length || 0));
      setPage(r.page || p);
    }
    setLoading(false);
  };

  useEffect(() => { load(1); }, []); 
  useEffect(() => { load(1); }, [q]);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setErrors({ email: "", phone: "" });
    setOpenModal(true);
  };
  const openEdit = (d) => {
    setEditing(d);
    setForm({ ...emptyForm, ...d });
    setErrors({ email: "", phone: "" });
    setOpenModal(true);
  };

  const save = async () => {
    // final yoxlama
    if (!form.name || !form.surname || !form.specialty) return;
    if (form.email && !EMAIL_REGEX.test(form.email)) {
      setErrors((e) => ({ ...e, email: "Email formatı səhvdir" }));
      return;
    }
    if (form.phone && !PHONE_REGEX.test(form.phone)) {
      setErrors((e) => ({ ...e, phone: "Telefon formatı səhvdir" }));
      return;
    }

    const payload = {
      name: form.name,
      surname: form.surname,
      specialty: form.specialty,
      email: form.email,
      phone: form.phone,
      active: !!form.active
    };
    const r = editing
      ? await AdminApi.updateDoctor(editing._id, payload)
      : await AdminApi.createDoctor(payload);

    if (r.ok) {
      setOpenModal(false);
      setEditing(null);
      setForm(emptyForm);
      load(editing ? page : 1);
    }
  };

  const doDelete = async () => {
    if (!pendingDelete) return;
    const r = await AdminApi.deleteDoctor(pendingDelete._id);
    setPendingDelete(null);
    if (r?.ok) {
      const nextPage = items.length === 1 && page > 1 ? page - 1 : page;
      load(nextPage);
    }
  };

  const activeCount = items.filter(i => i.active !== false).length;
  const passiveCount = items.filter(i => i.active === false).length;

  const saveDisabled =
    !form.name || !form.surname || !form.specialty || !!errors.email || !!errors.phone;

  const specialtyOptions = Array.from(new Set([...(SPECIALTIES || []), form.specialty].filter(Boolean)));

  return (
    <div className="p-6 space-y-6 max-w-[1200px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Həkimlər</h1>
          <div className="text-sm text-gray-500">Siyahı, axtarış, əlavə/yenilə, sil</div>
        </div>
        <div className="flex gap-2">
          <Input
            placeholder="Axtar: ad, soyad, ixtisas, email..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            style={{ width: 260 }}
          />
          <PillButton onClick={openCreate} className="bg-blue-600 text-white">Yeni həkim</PillButton>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl shadow p-4">
          <div className="text-gray-500 text-xs">Ümumi həkim (filter sonrası)</div>
          <div className="text-2xl font-semibold">{total}</div>
        </div>
        <div className="bg-white rounded-2xl shadow p-4">
          <div className="text-gray-500 text-xs">Aktiv (bu səhifə)</div>
          <div className="text-2xl font-semibold">{activeCount}</div>
        </div>
        <div className="bg-white rounded-2xl shadow p-4">
          <div className="text-gray-500 text-xs">Passiv (bu səhifə)</div>
          <div className="text-2xl font-semibold">{passiveCount}</div>
        </div>
        <div className="bg-white rounded-2xl shadow p-4">
          <div className="text-gray-500 text-xs">Səhifə</div>
          <div className="text-2xl font-semibold">{page} / {pages}</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow">
        <div className="px-6 py-4 border-b">
          <h2 className="text-lg font-semibold">Həkim siyahısı</h2>
        </div>
        {loading ? (
          <div className="p-6">Yüklənir…</div>
        ) : items.length === 0 ? (
          <div className="p-6 text-gray-600">Nəticə tapılmadı.</div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="min-w-full text-left">
                <thead>
                  <tr className="text-gray-600 border-b">
                    <th className="py-3 px-6">Həkim</th>
                    <th className="py-3 px-6">İxtisas</th>
                    <th className="py-3 px-6">Əlaqə</th>
                    <th className="py-3 px-6">Status</th>
                    <th className="py-3 px-6 text-right">Əməliyyat</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((d) => (
                    <tr key={d._id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-sm font-semibold">
                            {d.name?.[0]}{d.surname?.[0]}
                          </div>
                          <div>
                            <div className="font-medium">{d.name} {d.surname}</div>
                            <div className="text-xs text-gray-500">#{String(d._id).slice(-6)}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-6">{d.specialty}</td>
                      <td className="py-3 px-6">
                        <div className="text-sm">{d.phone || "-"}</div>
                        <div className="text-xs text-gray-500">{d.email || "-"}</div>
                      </td>
                      <td className="py-3 px-6">
                        {d.active !== false ? <Badge color="emerald">Aktiv</Badge> : <Badge color="rose">Passiv</Badge>}
                      </td>
                      <td className="py-3 px-6 text-right">
                        <div className="inline-flex gap-2">
                          <PillButton onClick={() => openEdit(d)} className="bg-gray-100">Edit</PillButton>
                          <PillButton onClick={() => setPendingDelete(d)} className="bg-red-600 text-white">Sil</PillButton>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between px-6 py-4">
              <div className="text-sm text-gray-600">
                Səhifə {page} / {pages} — Cəmi: {total}
              </div>
              <div className="flex gap-2">
                <PillButton
                  className="bg-white border"
                  onClick={() => load(Math.max(1, page - 1))}
                  disabled={page === 1}
                >
                  ← Əvvəlki
                </PillButton>
                <PillButton
                  className="bg-white border"
                  onClick={() => load(Math.min(pages, page + 1))}
                  disabled={page === pages}
                >
                  Növbəti →
                </PillButton>
              </div>
            </div>
          </>
        )}
      </div>

      <Modal
        open={openModal}
        title={editing ? "Həkimi redaktə et" : "Yeni həkim"}
        onClose={() => setOpenModal(false)}
        footer={
          <div className="flex items-center justify-end gap-2">
            <PillButton className="bg-white border" onClick={() => setOpenModal(false)}>Bağla</PillButton>
            <PillButton
              className={`bg-emerald-600 text-white ${saveDisabled ? "opacity-50 cursor-not-allowed" : ""}`}
              onClick={save}
              disabled={saveDisabled}
            >
              {editing ? "Yenilə" : "Əlavə et"}
            </PillButton>
          </div>
        }
      >
        <div className="grid md:grid-cols-2 gap-4">
          <Input placeholder="Ad *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input placeholder="Soyad *" value={form.surname} onChange={(e) => setForm({ ...form, surname: e.target.value })} />

          <div className="md:col-span-2">
            <Input
              placeholder="İxtisas *"
              list="specialty-list"
              value={form.specialty}
              onChange={(e) => setForm({ ...form, specialty: e.target.value })}
            />
            <datalist id="specialty-list">
              {specialtyOptions.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
          </div>

          <div>
            <Input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => { const v = e.target.value; setForm({ ...form, email: v }); validateField("email", v); }}
              className={errors.email ? "border-red-500 focus:ring-red-500" : ""}
            />
            {errors.email && <div className="text-xs text-red-600 mt-1">{errors.email}</div>}
          </div>

          <div>
            <Input
              inputMode="tel"
              placeholder="Telefon"
              value={form.phone}
              onChange={(e) => { const v = e.target.value; setForm({ ...form, phone: v }); validateField("phone", v); }}
              className={errors.phone ? "border-red-500 focus:ring-red-500" : ""}
            />
            {errors.phone && <div className="text-xs text-red-600 mt-1">{errors.phone}</div>}
          </div>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={!!form.active}
              onChange={(e) => setForm({ ...form, active: e.target.checked })}
            />
            <span>Aktiv</span>
          </label>
        </div>
      </Modal>

      <Modal
        open={!!pendingDelete}
        title="Silmə təsdiqi"
        onClose={() => setPendingDelete(null)}
        footer={
          <div className="flex items-center justify-end gap-2">
            <PillButton className="bg-white border" onClick={() => setPendingDelete(null)}>İmtina</PillButton>
            <PillButton className="bg-red-600 text-white" onClick={doDelete}>Sil</PillButton>
          </div>
        }
      >
        <p><span className="font-semibold">{pendingDelete?.name} {pendingDelete?.surname}</span> həkimi silinsin?</p>
      </Modal>
    </div>
  );
}
