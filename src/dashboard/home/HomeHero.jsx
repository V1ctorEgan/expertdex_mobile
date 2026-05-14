export function HomeHero() {
  return (
    <div className="relative mx-4 mb-6 h-64 overflow-hidden rounded-3xl bg-gray-200 shadow-sm">
      {/* Fake Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(45deg,#e5e7eb_1px,transparent_1px),linear-gradient(-45deg,#e5e7eb_1px,transparent_1px)] bg-size-[20px_20px]" />

      {/* Fake Route Line */}
      <div className="absolute left-1/4 top-1/4 h-32 w-1 bg-blue-500 opacity-50" style={{ transform: "rotate(15deg)" }} />
      <div className="absolute right-1/4 top-1/2 h-24 w-1 bg-blue-500 opacity-50" style={{ transform: "rotate(-10deg)" }} />

      {/* Fake Elements */}
      <div className="absolute left-10 top-22 h-0.5 w-36 rounded-full bg-blue-400/30" />
      <div className="absolute right-12 top-28 h-14 w-14 rounded-full bg-pink-200 shadow-md" />
      <div className="absolute right-10 top-32 h-6 w-6 rounded-full bg-red-400" />
      <div className="absolute left-16 top-40 h-14 w-14 rounded-full bg-orange-200 opacity-70" />
    </div>
  );
}
