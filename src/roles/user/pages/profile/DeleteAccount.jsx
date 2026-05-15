import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageScaffold } from "../../../../components/ui/PageScaffold.jsx";
import { SurfaceCard } from "../../../../components/ui/SurfaceCard.jsx";
import { PrimaryButton } from "../../../../components/ui/PrimaryButton.jsx";
import { USER_ROUTE_PATHS } from "../../../../constants/appRoutes.js";
import { DeleteAccountModal } from "../../components/profile/DeleteAccountModal.jsx";

export function DeleteAccount() {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <PageScaffold title="Delete Account">
      <div className="space-y-4 pb-24">
        <button
          type="button"
          onClick={() => navigate(USER_ROUTE_PATHS.PROFILE)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#002A98]"
        >
          ‹ Back
        </button>

        <SurfaceCard className="rounded-3xl border border-red-200 bg-red-50 p-5 text-red-900">
          <p className="text-sm font-semibold">Deleting your account is permanent and cannot be undone.</p>
          <ul className="mt-4 space-y-2 text-sm text-red-900/90 list-disc pl-5">
            <li>Your profile information will be removed</li>
            <li>Saved addresses and payment methods will be deleted</li>
            <li>Order and trip history may no longer be accessible</li>
            <li>You will lose access to the app immediately</li>
          </ul>
        </SurfaceCard>

        <PrimaryButton
          type="button"
          className="bg-red-600"
          onClick={() => setIsModalOpen(true)}
        >
          Delete Account
        </PrimaryButton>
      </div>

      <DeleteAccountModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={(password) => {
          console.log("Account deleted", { password });
          setIsModalOpen(false);
          navigate(USER_ROUTE_PATHS.PROFILE_ACCOUNT_DELETED);
        }}
      />
    </PageScaffold>
  );
}
