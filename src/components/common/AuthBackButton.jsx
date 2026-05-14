import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function AuthBackButton({ fallbackTo }) {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => {
        if (window.history.length > 1) {
          navigate(-1);
          return;
        }
        if (fallbackTo) navigate(fallbackTo);
      }}
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
      aria-label="Go back"
    >
      <ChevronLeft className="h-5 w-5" />
    </button>
  );
}
