import React from "react";

export function RecentLocationCard({ name, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm hover:bg-slate-50"
    >
      <div className="text-sm font-semibold text-slate-900">{name}</div>
      <div className="mt-1 text-xs text-slate-600">Recent</div>
    </button>
  );
}

export default RecentLocationCard;
