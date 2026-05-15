export function EmptyDeliveryState() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#002A98]/10 text-2xl text-[#002A98]">📍</div>
      <h2 className="mt-4 text-lg font-semibold text-slate-900">No deliveries yet</h2>
      <p className="mt-2 text-sm text-slate-500">
        Your upcoming and past deliveries will appear here once they are confirmed.
      </p>
    </div>
  );
}
