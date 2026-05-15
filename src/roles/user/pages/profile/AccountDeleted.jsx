import { useNavigate } from "react-router-dom";
import { PageScaffold } from "../../../../components/ui/PageScaffold.jsx";
import { PrimaryButton } from "../../../../components/ui/PrimaryButton.jsx";
import { USER_ROUTE_PATHS } from "../../../../constants/appRoutes.js";

export function AccountDeleted() {
  const navigate = useNavigate();

  return (
    <PageScaffold>
      <div className="mx-auto flex max-w-md flex-col items-center justify-center gap-6 py-12 text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#002A98]/10 text-3xl text-[#002A98]">✓</div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Account Deleted</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Your account has been permanently removed.
          </p>
        </div>
        <PrimaryButton type="button" onClick={() => navigate(USER_ROUTE_PATHS.LOGIN)}>
          Return to Login
        </PrimaryButton>
      </div>
    </PageScaffold>
  );
}
