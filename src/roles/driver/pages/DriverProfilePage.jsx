import { useState } from "react";
import { motion } from "framer-motion";
import { GhostButton } from "../../../components/ui/GhostButton.jsx";
import { Input } from "../../../components/common/Input.jsx";

/**
 * DriverProfilePage — Account settings, documents, vehicle management, referrals.
 */
export function DriverProfilePage() {
  const [activeTab, setActiveTab] = useState("account");
  const [profile, setProfile] = useState({
    name: "Adebayo Okafor",
    email: "adebayo@findhaul.ng",
    phone: "+234 803 000 0000",
    rating: 4.8,
    trips: 234,
    joinDate: "2024-01-15",
  });
  const [profileDraft, setProfileDraft] = useState(profile);
  const [isEditing, setIsEditing] = useState(false);

  const handleSaveProfile = () => {
    setProfile(profileDraft);
    setIsEditing(false);
    console.log("Profile saved:", profileDraft);
  };

  return (
    <div className="min-h-screen bg-white px-4 py-6">
      <div className="mx-auto max-w-md space-y-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h1 className="text-2xl font-bold text-(--color-text-primary)">Profile</h1>
          <p className="text-sm text-(--color-text-secondary)">Manage your account and settings</p>
        </motion.div>

        {/* Profile Summary Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="rounded-3xl border border-(--color-border) bg-white p-6"
        >
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-gradient-to-br from-blue-400 to-blue-600" />
            <div className="flex-1">
              <h2 className="text-lg font-bold text-(--color-text-primary)">{profile.name}</h2>
              <p className="text-sm text-(--color-text-secondary)">{profile.email}</p>
              <div className="mt-2 flex gap-4">
                <div>
                  <p className="text-xs text-(--color-text-secondary)">Rating</p>
                  <p className="font-bold text-(--color-primary)">{profile.rating} ⭐</p>
                </div>
                <div>
                  <p className="text-xs text-(--color-text-secondary)">Trips</p>
                  <p className="font-bold text-(--color-primary)">{profile.trips}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex gap-2 rounded-2xl bg-slate-100 p-1">
          {["account", "vehicle", "documents", "referrals"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 rounded-xl py-2 px-2 text-xs font-semibold transition ${
                activeTab === tab
                  ? "bg-white text-(--color-primary) shadow-sm"
                  : "text-(--color-text-secondary)"
              }`}
            >
              {tab === "account"
                ? "Account"
                : tab === "vehicle"
                  ? "Vehicle"
                  : tab === "documents"
                    ? "Docs"
                    : "Refer"}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          {activeTab === "account" && (
            <div className="space-y-4">
              {!isEditing ? (
                <>
                  {[
                    { label: "Full Name", value: profile.name },
                    { label: "Email", value: profile.email },
                    { label: "Phone", value: profile.phone },
                    { label: "Member Since", value: new Date(profile.joinDate).toLocaleDateString() },
                  ].map((field) => (
                    <div
                      key={field.label}
                      className="rounded-2xl border border-(--color-border) bg-white p-4"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-text-secondary)">
                        {field.label}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-(--color-text-primary)">
                        {field.value}
                      </p>
                    </div>
                  ))}
                  <GhostButton
                    type="button"
                    className="w-full rounded-3xl"
                    onClick={() => {
                      setProfileDraft(profile);
                      setIsEditing(true);
                    }}
                  >
                    Edit Profile
                  </GhostButton>
                </>
              ) : (
                <form className="space-y-4" onSubmit={(e) => {
                  e.preventDefault();
                  handleSaveProfile();
                }}>
                  <Input
                    label="Full Name"
                    value={profileDraft.name}
                    onChange={(e) => setProfileDraft((prev) => ({ ...prev, name: e.target.value }))}
                    required
                  />
                  <Input
                    label="Email"
                    type="email"
                    value={profileDraft.email}
                    onChange={(e) => setProfileDraft((prev) => ({ ...prev, email: e.target.value }))}
                    required
                  />
                  <Input
                    label="Phone"
                    type="tel"
                    value={profileDraft.phone}
                    onChange={(e) => setProfileDraft((prev) => ({ ...prev, phone: e.target.value }))}
                    required
                  />
                  <div className="flex gap-3">
                    <GhostButton
                      type="button"
                      className="flex-1 rounded-3xl"
                      onClick={() => setIsEditing(false)}
                    >
                      Cancel
                    </GhostButton>
                    <GhostButton
                      type="submit"
                      className="flex-1 rounded-3xl bg-[color:var(--color-primary)] text-white"
                    >
                      Save
                    </GhostButton>
                  </div>
                </form>
              )}
            </div>
          )}

          {activeTab === "vehicle" && (
            <div className="space-y-2">
              <div className="rounded-2xl border border-(--color-border) bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-primary)">
                  Active Vehicle
                </p>
                <p className="mt-1 text-sm font-semibold text-(--color-text-primary)">
                  2022 Toyota Hiace White
                </p>
                <p className="text-xs text-(--color-text-secondary)">Plate: ABC-123-XY</p>
              </div>
              <GhostButton
                type="button"
                className="w-full rounded-3xl"
                onClick={() => console.log("Driver manage vehicles")}
              >
                Manage Vehicles
              </GhostButton>
            </div>
          )}

          {activeTab === "documents" && (
            <div className="space-y-2">
              {[
                { name: "Driver License", status: "verified" },
                { name: "Vehicle Registration", status: "verified" },
              ].map((doc) => (
                <div
                  key={doc.name}
                  className="flex items-center justify-between rounded-2xl border border-(--color-border) bg-white p-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-(--color-text-primary)">
                      {doc.name}
                    </p>
                    <p className="text-xs text-(--color-text-secondary)">{doc.status}</p>
                  </div>
                  <div
                    className={`h-3 w-3 rounded-full ${
                      doc.status === "verified" ? "bg-green-500" : "bg-yellow-500"
                    }`}
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === "referrals" && (
            <div className="space-y-2">
              <div className="rounded-2xl border border-(--color-border) bg-gradient-to-br from-blue-50 to-white p-4">
                <p className="text-sm font-semibold text-(--color-text-primary)">Referral Code</p>
                <p className="mt-2 font-mono text-lg font-bold text-(--color-primary)">ADEBAYO24</p>
                <p className="mt-2 text-xs text-(--color-text-secondary)">
                  Earn ₦500 for each driver you refer
                </p>
              </div>
              <GhostButton
                type="button"
                className="w-full rounded-3xl"
                onClick={() => console.log("Driver share referral")}
              >
                Share Code
              </GhostButton>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
