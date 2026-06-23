export function ProfileHeader({ name, subtitle, avatar, onAvatarChange, className = "" }) {
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        onAvatarChange(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section className={`rounded-2xl border border-slate-200 bg-white p-5 ${className}`}>
      <label className="mx-auto block cursor-pointer">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-slate-100 text-3xl font-bold text-slate-500 overflow-hidden">
          {avatar ? (
            <img src={avatar} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            name ? name.charAt(0) : "U"
          )}
        </div>
        <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
      </label>
      <div className="mt-4 text-center">
        <h2 className="text-lg font-bold text-[#002A98]">{name}</h2>
        {subtitle && <p className="mt-2 text-center text-sm text-slate-500">{subtitle}</p>}
      </div>
    </section>
  );
}
