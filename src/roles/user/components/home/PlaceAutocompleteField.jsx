import { Search } from "lucide-react";

export function PlaceAutocompleteField({
  label,
  value,
  placeholder,
  isActive,
  onFocus,
  onChange,
  inputId,
}) {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-[#F7F8FA] p-3 shadow-sm">
      {label && (
        <label htmlFor={inputId} className="mb-2 block text-xs font-semibold text-[#111827]">
          {label}
        </label>
      )}
      <div
        className={`flex items-center gap-2 rounded-xl border bg-white px-3 py-2.5 transition ${
          isActive ? "border-[#002A98] ring-2 ring-[#002A98]/15" : "border-[#E5E7EB]"
        }`}
      >
        <Search className="h-4 w-4 flex-shrink-0 text-[#002A98]" />
        <input
          id={inputId}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={onFocus}
          placeholder={placeholder}
          autoComplete="off"
          className="w-full border-0 bg-transparent text-sm text-[#111827] outline-none placeholder:text-[#6B7280]"
        />
      </div>
    </div>
  );
}

export default PlaceAutocompleteField;
