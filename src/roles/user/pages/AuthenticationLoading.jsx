import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function AuthenticationLoading() {
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => {
      navigate("/confirm-order");
    }, 3000);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center">
        <div className="mb-4">{/* spinner placeholder */}
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-t-blue-600 border-slate-200" />
        </div>
        <h2 className="text-lg font-bold">Authenticating</h2>
        <p className="mt-2 text-sm text-slate-600">Please wait while we verify your session.</p>
        <p className="mt-4 text-xs text-slate-500">Validating your authentication...</p>
      </div>
    </div>
  );
}

export default AuthenticationLoading;
