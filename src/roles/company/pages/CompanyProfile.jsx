import { MobileContainer } from "../../../components/common/MobileContainer.jsx";
import { Button } from "../../../components/common/Button.jsx";

export function CompanyProfile() {
  return (
    <div className="min-h-screen bg-(--color-background)">
      <MobileContainer>
        <div className="mx-auto max-w-md space-y-6 py-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-(--color-text-primary)">Profile</h1>
            <p className="text-sm text-(--color-text-secondary)">Manage company account settings, billing, and enterprise details.</p>
          </div>

          <div className="rounded-4xl border border-(--color-border) bg-white p-5 shadow-sm">
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-(--color-primary)">Enterprise</p>
                <h2 className="mt-2 text-lg font-bold text-(--color-text-primary)">Harborline Logistics</h2>
              </div>
              <div className="grid gap-2 text-sm text-(--color-text-secondary)">
                <p>Contact: admin@harborline.ng</p>
                <p>Phone: +234 800 123 4567</p>
                <p>Location: Lagos, Nigeria</p>
              </div>
            </div>
          </div>

          <div className="space-y-3 rounded-4xl border border-(--color-border) bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-(--color-text-primary)">Company settings</p>
                <p className="text-sm text-(--color-text-secondary)">Update enterprise profile and access controls.</p>
              </div>
            </div>
            <Button type="button" className="w-full">Edit profile</Button>
            <Button type="button" variant="secondary" className="w-full">Billing & invoices</Button>
          </div>
        </div>
      </MobileContainer>
    </div>
  );
}
