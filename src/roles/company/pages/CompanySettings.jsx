import { useState } from "react";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { MOCK_COMPANY_INFO } from "../../../data/company/mockData.js";
import { Upload, Building, Phone, Mail, MapPin, FileText, CreditCard } from "lucide-react";

export function CompanySettings() {
  const [formData, setFormData] = useState(MOCK_COMPANY_INFO);
  const [isEditing, setIsEditing] = useState(false);
  const [logoPreview, setLogoPreview] = useState(MOCK_COMPANY_INFO.logo);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setLogoPreview(event.target.result);
        setFormData({ ...formData, logo: event.target.result });
      };
      reader.readAsDataURL(file);
    }
  };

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
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Logo Upload */}
          <div className="flex flex-col items-center">
            <div className="relative">
              <img
                src={logoPreview}
                alt="Company Logo"
                className="h-24 w-24 rounded-xl object-cover border-2 border-[var(--color-border)]"
              />
              {isEditing && (
                <label className="absolute bottom-0 right-0 p-2 bg-[var(--color-primary)] rounded-full cursor-pointer hover:bg-[var(--color-primary)]/90 transition-colors">
                  <Upload className="h-4 w-4 text-white" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>
            <p className="text-xs text-[var(--color-text-secondary)] mt-2">
              Company Logo
            </p>
          </div>

          {/* Company Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-2 mb-2 text-sm font-medium text-[var(--color-text-primary)]">
                <Building className="h-4 w-4 text-[var(--color-text-secondary)]" />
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
              <label className="flex items-center gap-2 mb-2 text-sm font-medium text-[var(--color-text-primary)]">
                <FileText className="h-4 w-4 text-[var(--color-text-secondary)]" />
                Registration Number
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.registrationNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, registrationNumber: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                />
              ) : (
                <p className="text-lg text-[var(--color-text-primary)]">
                  {formData.registrationNumber}
                </p>
              )}
            </div>

            <div>
              <label className="flex items-center gap-2 mb-2 text-sm font-medium text-[var(--color-text-primary)]">
                <Phone className="h-4 w-4 text-[var(--color-text-secondary)]" />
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
              <label className="flex items-center gap-2 mb-2 text-sm font-medium text-[var(--color-text-primary)]">
                <Mail className="h-4 w-4 text-[var(--color-text-secondary)]" />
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
              <label className="flex items-center gap-2 mb-2 text-sm font-medium text-[var(--color-text-primary)]">
                <CreditCard className="h-4 w-4 text-[var(--color-text-secondary)]" />
                Tax ID
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.taxId}
                  onChange={(e) =>
                    setFormData({ ...formData, taxId: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                />
              ) : (
                <p className="text-lg text-[var(--color-text-primary)]">
                  {formData.taxId}
                </p>
              )}
            </div>
          </div>

          {/* Address */}
          <div className="md:col-span-2">
            <label className="flex items-center gap-2 mb-2 text-sm font-medium text-[var(--color-text-primary)]">
              <MapPin className="h-4 w-4 text-[var(--color-text-secondary)]" />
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
