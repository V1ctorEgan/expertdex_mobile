import React from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Edit,
  LogOut,
  ChevronRight,
  Settings,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../auth/store/authSlice";
import BottomNavigation from "../components/BottomNavigation";

const ProfilePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { profile } = useSelector((state) => state.driverProfile);
  const avatarUrl = profile?.avatarUrl;

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const menuItems = [
    {
      label: "Personal Information",
      icon: User,
      action: () => navigate("/driver/profile/edit"),
    },
    {
      label: "Account Settings",
      icon: Settings,
      action: () => navigate("/driver/profile/settings"),
    },
    {
      label: "Help & Support",
      icon: Mail,
      action: () => {},
    },
    {
      label: "Terms & Conditions",
      icon: MapPin,
      action: () => {},
    },
  ];

  return (
    <div className="min-h-screen w-screen bg-gray-50 pb-32">
      {/* Profile Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6 py-8">
          {/* Avatar */}
          <div className="flex justify-center mb-4">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-white text-3xl font-bold overflow-hidden"
              style={{ background: "linear-gradient(135deg, #0D6EFD 0%, #0D5FD9 100%)" }}
            >
              {avatarUrl ? (
                <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <>
                  {profile.firstName[0]}
                  {profile.lastName[0]}
                </>
              )}
            </div>
          </div>

          {/* Name */}
          <h1 className="text-2xl font-bold text-gray-900 text-center">
            {profile.firstName} {profile.lastName}
          </h1>
          <p className="text-sm text-gray-500 text-center mt-1">
            Member since {profile.joinedDate}
          </p>

          {/* Edit Profile Button */}
          <button
            onClick={() => navigate("/driver/profile/edit")}
            className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <Edit size={18} />
            Edit Profile
          </button>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-blue-50 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-blue-600">
                {profile.totalRides}
              </p>
              <p className="text-xs text-gray-600 mt-1">Total Rides</p>
            </div>
            <div className="bg-green-50 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-green-600">
                {profile.rating}
              </p>
              <p className="text-xs text-gray-600 mt-1">Rating</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-purple-600">
                {profile.totalEarnings}
              </p>
              <p className="text-xs text-gray-600 mt-1">Earnings</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="px-6 py-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          Contact Information
        </h2>
        <div className="bg-white rounded-xl space-y-3 p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <Mail size={20} className="text-gray-600" />
            <div>
              <p className="text-xs text-gray-500 font-medium">Email</p>
              <p className="text-sm font-semibold text-gray-900">
                {profile.email}
              </p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-3">
            <div className="flex items-center gap-3">
              <Phone size={20} className="text-gray-600" />
              <div>
                <p className="text-xs text-gray-500 font-medium">Phone</p>
                <p className="text-sm font-semibold text-gray-900">
                  {profile.phone}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-3">
            <div className="flex items-center gap-3">
              <MapPin size={20} className="text-gray-600" />
              <div>
                <p className="text-xs text-gray-500 font-medium">Location</p>
                <p className="text-sm font-semibold text-gray-900">
                  {profile.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items - Only show when not in edit mode */}
      <div className="px-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Settings</h2>
        <div className="space-y-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                onClick={item.action}
                className="w-full bg-white rounded-xl p-4 flex items-center justify-between border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Icon size={20} className="text-gray-600" />
                  <span className="font-semibold text-gray-900">
                    {item.label}
                  </span>
                </div>
                <ChevronRight size={20} className="text-gray-400" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Logout Button */}
      <div className="px-6 py-6">
        <button
          onClick={handleLogout}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
};

export default ProfilePage;
