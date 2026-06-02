import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { Input } from "../../../components/common/Input.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { COMPANY_ROUTE_PATHS } from "../../../constants/appRoutes.js";

export function CompanyRegisterEnterprise() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    enterpriseName: "",
    industryNiche: "",
    niche1: "",
    niche2: "",
    niche3: "",
    enterpriseDescription: "",
    enterpriseSize: "",
    taxId: "",
    companyLogo: null,
    notApplicableToSmallEnterprises: false,
    nin: "",
    contactEmail: "",
    cacCertificate: null,
    termsAccepted: false,
  });

  const canSubmit =
    form.enterpriseName.trim() &&
    form.industryNiche.trim() &&
    form.enterpriseDescription.trim() &&
    form.taxId.trim() &&
    form.nin.trim() &&
    form.contactEmail.trim() &&
    form.cacCertificate &&
    form.termsAccepted;

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Company signup payload:", form);
    navigate(COMPANY_ROUTE_PATHS.DASHBOARD);
  };

  return (
    <div className="min-h-screen bg-(--color-background) px-4 py-6">
      <div className="mx-auto max-w-md space-y-6">
        <button
          type="button"
          onClick={() => navigate(COMPANY_ROUTE_PATHS.AUTH)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-(--color-text-primary)"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to login
        </button>

        <div className="rounded-4xl border border-(--color-border) bg-white p-6 shadow-sm">
          <div className="space-y-3 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-(--color-primary)">New Enterprise</p>
            <h1 className="text-2xl font-bold text-(--color-text-primary)">Enterprise Registration</h1>
            <p className="text-sm text-(--color-text-secondary)">
              Fill in your enterprise details and documents to start managing fleets and drivers.
            </p>
          </div>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <Input
              label="Enterprise Name"
              value={form.enterpriseName}
              onChange={(event) => setForm((prev) => ({ ...prev, enterpriseName: event.target.value }))}
              placeholder="Harborline Logistics"
            />
            <Input
              label="Industry Niche"
              value={form.industryNiche}
              onChange={(event) => setForm((prev) => ({ ...prev, industryNiche: event.target.value }))}
              placeholder="Logistics / Transport"
            />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Input
                label="Niche 1"
                value={form.niche1}
                onChange={(event) => setForm((prev) => ({ ...prev, niche1: event.target.value }))}
                placeholder="Niche 1"
              />
              <Input
                label="Niche 2"
                value={form.niche2}
                onChange={(event) => setForm((prev) => ({ ...prev, niche2: event.target.value }))}
                placeholder="Niche 2"
              />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Input
                label="Niche 3"
                value={form.niche3}
                onChange={(event) => setForm((prev) => ({ ...prev, niche3: event.target.value }))}
                placeholder="Niche 3"
              />
              <Input
                label="Enterprise Size"
                value={form.enterpriseSize}
                onChange={(event) => setForm((prev) => ({ ...prev, enterpriseSize: event.target.value }))}
                placeholder="e.g. 20-50 employees"
              />
            </div>
            <Input
              label="Enterprise Description"
              value={form.enterpriseDescription}
              onChange={(event) => setForm((prev) => ({ ...prev, enterpriseDescription: event.target.value }))}
              placeholder="Describe your enterprise in a few words"
            />
            <Input
              label="Tax ID / Registration Number"
              value={form.taxId}
              onChange={(event) => setForm((prev) => ({ ...prev, taxId: event.target.value }))}
              placeholder="CAC registration number"
            />

            <div className="space-y-3">
              <label className="block text-sm font-semibold text-(--color-text-primary)">Company Logo</label>
              <input
                type="file"
                accept="image/*"
                onChange={(event) => setForm((prev) => ({ ...prev, companyLogo: event.target.files?.[0] || null }))}
                className="w-full rounded-2xl border border-(--color-border) bg-(--color-surface) px-4 py-3 text-sm text-(--color-text-primary)"
              />
            </div>

            <div className="flex items-center gap-3 text-sm text-(--color-text-secondary)">
              <input
                id="small-enterprise"
                type="checkbox"
                checked={form.notApplicableToSmallEnterprises}
                onChange={(event) => setForm((prev) => ({ ...prev, notApplicableToSmallEnterprises: event.target.checked }))}
                className="h-4 w-4 rounded border-(--color-border) text-(--color-primary) focus:ring-(--color-primary)"
              />
              <label htmlFor="small-enterprise">Not applicable to small enterprises</label>
            </div>

            <Input
              label="NIN"
              value={form.nin}
              onChange={(event) => setForm((prev) => ({ ...prev, nin: event.target.value }))}
              placeholder="000-000-000-0"
            />
            <Input
              label="Contact Email"
              type="email"
              value={form.contactEmail}
              onChange={(event) => setForm((prev) => ({ ...prev, contactEmail: event.target.value }))}
              placeholder="contact@company.com"
            />

            <div className="space-y-3">
              <label className="block text-sm font-semibold text-(--color-text-primary)">CAC Registration Certificate</label>
              <input
                type="file"
                accept="image/*,application/pdf"
                onChange={(event) => setForm((prev) => ({ ...prev, cacCertificate: event.target.files?.[0] || null }))}
                className="w-full rounded-2xl border border-(--color-border) bg-(--color-surface) px-4 py-3 text-sm text-(--color-text-primary)"
              />
            </div>

            <div className="flex items-start gap-3">
              <input
                id="terms"
                type="checkbox"
                checked={form.termsAccepted}
                onChange={(event) => setForm((prev) => ({ ...prev, termsAccepted: event.target.checked }))}
                className="mt-1 h-4 w-4 rounded border-(--color-border) text-(--color-primary) focus:ring-(--color-primary)"
              />
              <label htmlFor="terms" className="text-sm text-(--color-text-secondary)">
                I agree with terms & conditions
              </label>
            </div>

            <Button type="submit" disabled={!canSubmit} className="w-full">
              Next
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
