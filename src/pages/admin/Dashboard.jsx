import React, { useEffect, useState } from "react";
import { AdminApi } from "../../services/adminApi";

export default function Dashboard() {
  const [data, setData] = useState(null);
  useEffect(() => { (async()=>{ const r = await AdminApi.getKpis(); if (r.ok) setData(r.data); })(); }, []);
  if (!data) return <div className="p-6">Yüklənir…</div>;
  return (
    <div className="p-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <div className="bg-white rounded shadow p-6">
        <div className="text-gray-500 text-sm">Həkim sayı</div>
        <div className="text-3xl font-bold">{data.totalDoctors}</div>
      </div>
    </div>
  );
}
