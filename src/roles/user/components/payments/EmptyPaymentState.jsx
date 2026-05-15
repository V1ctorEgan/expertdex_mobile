export function EmptyPaymentState() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#002A98]/10 text-3xl text-[#002A98]">
        💳
      </div>
      <h2 className="mt-4 text-lg font-bold text-slate-900">No transactions yet</h2>
      <p className="mt-2 text-sm text-slate-500">
        Your completed delivery payments will appear here.
      </p>
    </div>
  );
}
