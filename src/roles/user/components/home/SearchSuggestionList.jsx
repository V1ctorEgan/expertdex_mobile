import React from "react";

export function SearchSuggestionList({ suggestions = [], onSelect }) {
  return (
    <div className="space-y-2">
      {suggestions.map((s, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onSelect(s)}
          className="w-full text-left rounded-2xl border border-slate-200 bg-white p-3 shadow-sm hover:bg-slate-50"
        >
          <div className="text-sm font-semibold text-slate-900">{s}</div>
        </button>
      ))}
    </div>
  );
}

export default SearchSuggestionList;
