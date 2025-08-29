import React from "react";

export default function Preloader({ bg = "#F7F9FF", color = "#3246D3" }) {
  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ background: bg }}
    >
      <div className="relative w-28 h-28 flex items-center justify-center">
        <div
          className="absolute w-24 h-24 rounded-full border-[3px] border-transparent border-t-[3px] animate-spin-slow"
          style={{
            borderTopColor: color + "99", 
          }}
        />
        <div
          className="absolute w-16 h-16 rounded-full border-[3px] border-transparent border-b-[3px] animate-spin-mid"
          style={{
            borderBottomColor: color + "88",
          }}
        />
        <div
          className="absolute w-10 h-10 rounded-full border-[3px] border-transparent border-l-[3px] animate-spin-fast"
          style={{
            borderLeftColor: color + "77", 
          }}
        />
      </div>

      <style>{`
        .animate-spin-slow { animation: spin 3.5s linear infinite; }
        .animate-spin-mid  { animation: spin 2.8s linear infinite reverse; }
        .animate-spin-fast { animation: spin 2s   linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
