import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ArrowLeft, Settings, Bell, Lock, Trash2, LogOut, ChevronRight } from "lucide-react";
import { logout } from "../../auth/store/authSlice";

const CompanySettingsPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { profile } = useSelector((state) => state.company);
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  const [showLogoutConfirmation, setShowLogoutConfirmation] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");

  const settingsSections = [
    {
      id: "account",
      title: "Account Settings",
      icon: Settings,
      items: [
        {
          label: "Personal Information",
          value: "Edit profile details and documents",
          action: "edit-profile",
          clickable: true,
        },
        {
          label: "Company Name",
          value: profile?.enterpriseName || "ExpertDex Company",
          action: "edit",
        },
        {
          label: "Email Address",
          value: profile?.email || "company@expertdex.com",
          action: "edit",
        },
        { label: "Phone Number", value: "+234 800 123 4567", action: "edit" },
        {
          label: "Business Address",
          value: "123 Business Street, Lagos, Nigeria",
          action: "edit",
        },
      ],
    },
    {
      id: "notifications",
      title: "Notifications",
      icon: Bell,
      items: [
        { label: "Job Notifications", toggle: true, enabled: true },
        { label: "Payment Notifications", toggle: true, enabled: true },
        { label: "Driver Alerts", toggle: true, enabled: true },
        { label: "Email Notifications", toggle: true, enabled: false },
      ],
    },
    {
      id: "security",
      title: "Security",
      icon: Lock,
      items: [
        { label: "Change Password", action: "change-password" },
        { label: "Two-Factor Authentication", toggle: true, enabled: false },
        { label: "Login History", action: "view-history" },
      ],
    },
  ];

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const handleSettingClick = (item) => {
    if (item.action === "edit-profile") {
      navigate("/company/profile/edit");
    }
  };

  const handleDeleteAccount = () => {
    if (!deletePassword) {
      alert("Please enter your password to confirm deletion");
      return;
    }

    // TODO: Backend Integration
    // DELETE /api/company/account
    // {
    //   password: deletePassword
    // }
    console.log("Deleting account with password verification");

    alert("Your account and all associated data have been deleted permanently.");
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="min-h-screen w-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-6 py-4 flex items-center gap-3">
          <button
            onClick={() => navigate("/company/dashboard")}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-700" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {/* Settings Sections */}
        {settingsSections.map((section) => {
          const Icon = section.icon;
          return (
            <div key={section.id} className="mb-6">
              {/* Section Header */}
              <div className="flex items-center gap-2 mb-3">
                <Icon size={20} className="text-gray-700" />
                <h2 className="font-bold text-gray-900">{section.title}</h2>
              </div>

              {/* Section Items */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                {section.items.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => item.clickable && handleSettingClick(item)}
                    className={`p-4 ${
                      index !== section.items.length - 1
                        ? "border-b border-gray-200"
                        : ""
                    } flex items-center justify-between ${
                      item.clickable ? "hover:bg-blue-50 cursor-pointer" : "hover:bg-gray-50"
                    } transition-colors`}
                  >
                    <div>
                      <p className="font-bold text-gray-900">{item.label}</p>
                      {item.value && (
                        <p className="text-xs text-gray-500 mt-1">{item.value}</p>
                      )}
                    </div>

                    {item.toggle ? (
                      <button
                        className={`relative w-12 h-6 rounded-full transition-colors ${
                          item.enabled ? "bg-blue-600" : "bg-gray-300"
                        }`}
                      >
                        <div
                          className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                            item.enabled ? "translate-x-6" : ""
                          }`}
                        ></div>
                      </button>
                    ) : (
                      <ChevronRight size={20} className={item.clickable ? "text-blue-600" : "text-gray-400"} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* Danger Zone */}
        <div className="mb-6">
          <h2 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
            <Trash2 size={20} className="text-red-600" />
            Danger Zone
          </h2>

          <div className="space-y-3">
            {/* Logout */}
            <button
              onClick={() => setShowLogoutConfirmation(true)}
              className="w-full bg-white rounded-lg border border-gray-200 p-4 text-left hover:bg-gray-50 transition-colors flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <LogOut size={20} className="text-orange-600" />
                <div>
                  <p className="font-bold text-gray-900">Logout</p>
                  <p className="text-xs text-gray-500">Sign out from your account</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-gray-400" />
            </button>

            {/* Delete Account */}
            <button
              onClick={() => setShowDeleteConfirmation(true)}
              className="w-full bg-red-50 rounded-lg border border-red-200 p-4 text-left hover:bg-red-100 transition-colors flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <Trash2 size={20} className="text-red-600" />
                <div>
                  <p className="font-bold text-red-700">Delete Account</p>
                  <p className="text-xs text-red-600">
                    Permanently delete your account and all data
                  </p>
                </div>
              </div>
              <ChevronRight size={20} className="text-red-400" />
            </button>
          </div>
        </div>

        {/* App Info */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-xs text-gray-500 text-center mb-2">
            <span className="font-bold">ExpertDex App</span> v1.0.0
          </p>
          <p className="text-xs text-gray-500 text-center">
            © 2025 ExpertDex. All rights reserved.
          </p>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end z-50">
          <div className="w-full bg-white rounded-t-2xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Logout?</h3>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to logout from your account?
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutConfirmation(false)}
                className="flex-1 border border-gray-300 text-gray-900 font-bold py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 bg-orange-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-orange-700 transition-colors flex items-center justify-center gap-2"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Account Confirmation Modal */}
      {showDeleteConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end z-50">
          <div className="w-full bg-white rounded-t-2xl p-6">
            <h3 className="text-xl font-bold text-red-700 mb-2">Delete Account?</h3>
            <p className="text-sm text-gray-600 mb-4">
              This action is permanent and cannot be undone. All your company data, drivers,
              vehicles, and transaction history will be deleted.
            </p>

            {/* Password Input */}
            <div className="mb-6">
              <label className="text-xs font-bold text-gray-700 mb-2 block">
                Enter your password to confirm
              </label>
              <input
                type="password"
                value={deletePassword}
                onChange={(e) => setDeletePassword(e.target.value)}
                placeholder="Password"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowDeleteConfirmation(false);
                  setDeletePassword("");
                }}
                className="flex-1 border border-gray-300 text-gray-900 font-bold py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                disabled={!deletePassword}
                className={`flex-1 font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 ${
                  deletePassword
                    ? "bg-red-600 text-white hover:bg-red-700"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                <Trash2 size={18} />
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanySettingsPage;
