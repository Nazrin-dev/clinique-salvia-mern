import { useEffect, useState } from "react";
import React from "react";
const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function MyAppointments() {
  const patientId = localStorage.getItem("patientId") || "";
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (!patientId) return;
    fetch(`${API}/appointments/by-patient/${patientId}`)
      .then(r => r.json()).then(setItems)
      .catch(()=>setItems([]));
  }, [patientId]);

  if (!patientId) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="rounded-xl border border-yellow-200 bg-yellow-50 text-yellow-800 p-4">
          patientId tapılmadı. Əvvəl <b>Appointment</b> səhifəsindən qeydiyyat et.
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
          My Appointments
        </span>
      </h1>

      {items.length === 0 && (
        <div className="rounded-xl border border-gray-200 bg-white p-6 text-gray-600">
          Heç bir görüş yoxdur.
        </div>
      )}

      <div className="space-y-4">
        {items.map(a => (
          <div key={a._id} className="rounded-2xl border border-gray-200 bg-white shadow-sm p-5 flex items-start gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-semibold">
              {a.doctorId?.name?.charAt(0) || "D"}
            </div>
            <div className="flex-1">
              <div className="font-medium text-gray-900">
                {a.doctorId?.name} — {a.doctorId?.specialty}
              </div>
              <div className="text-sm text-gray-600">{new Date(a.slot).toLocaleString()}</div>
              {a.reason && <div className="text-sm mt-1">Qeyd: {a.reason}</div>}
              <div className="text-xs mt-2 inline-block rounded-full bg-gray-100 px-2 py-1 text-gray-700">
                Status: {a.status}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
