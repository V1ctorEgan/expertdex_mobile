import { useState } from "react";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { MOCK_COMPANY_INFO } from "../../../data/company/mockData.js";

export function CompanySettings() {
  const [formData, setFormData] = useState(MOCK_COMPANY_INFO);
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save Company Info:", formData);
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
            Settings
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            Manage company information
          </p>
        </div>
        <Button
          variant={isEditing ? "outline" : "primary"}
          fullWidth={false}
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? "Cancel" : "Edit Profile"}
        </Button>
      </div>

      <SurfaceCard padding="p-6">
        <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-6">
          Company Information
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
              Company Name
            </label>
            {isEditing ? (
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                required
              />
            ) : (
              <p className="text-lg text-[var(--color-text-primary)]">
                {formData.name}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
              Email
            </label>
            {isEditing ? (
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                required
              />
            ) : (
              <p className="text-lg text-[var(--color-text-primary)]">
                {formData.email}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
              Phone
            </label>
            {isEditing ? (
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                required
              />
            ) : (
              <p className="text-lg text-[var(--color-text-primary)]">
                {formData.phone}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
              Address
            </label>
            {isEditing ? (
              <textarea
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                rows={3}
                required
              />
            ) : (
              <p className="text-lg text-[var(--color-text-primary)]">
                {formData.address}
              </p>
            )}
          </div>
          {isEditing && (
            <div className="pt-4">
              <Button type="submit" fullWidth>
                Save Changes
              </Button>
            </div>
          )}
        </form>
      </SurfaceCard>
    </div>
  );
}
