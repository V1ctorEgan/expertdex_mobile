import { useState } from "react";
import { MOCK_COMPANY_PROFILE } from "../../../data/company/mockData.js";

export function CompanySettings() {
  const [profile, setProfile] = useState(MOCK_COMPANY_PROFILE);
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    console.log("Saving profile:", profile);
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600">Manage your company profile</p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
        >
          {isEditing ? "Cancel" : "Edit Profile"}
        </button>
      </div>

      {/* Company Profile Form */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-lg font-semibold text-gray-900">Company Profile</h2>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Company Logo</label>
            {isEditing ? (
              <input
                type="text"
                value={profile.logo}
                onChange={(e) => setProfile({ ...profile, logo: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2"
              />
            ) : (
              <img src={profile.logo} alt="Company Logo" className="h-20 w-20 rounded-lg object-cover" />
            )}
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Company Name</label>
            {isEditing ? (
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2"
              />
            ) : (
              <p className="text-gray-900">{profile.name}</p>
            )}
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Email</label>
            {isEditing ? (
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2"
              />
            ) : (
              <p className="text-gray-900">{profile.email}</p>
            )}
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Phone</label>
            {isEditing ? (
              <input
                type="tel"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2"
              />
            ) : (
              <p className="text-gray-900">{profile.phone}</p>
            )}
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Address</label>
            {isEditing ? (
              <textarea
                value={profile.address}
                onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-2"
                rows={3}
              />
            ) : (
              <p className="text-gray-900">{profile.address}</p>
            )}
          </div>
          {isEditing && (
            <div className="pt-4">
              <button
                type="submit"
                className="w-full rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
              >
                Save Changes
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
