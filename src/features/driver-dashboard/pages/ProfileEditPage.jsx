import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateProfile } from "../store/driverProfileSlice";
import { ArrowLeft, Save, Camera } from "lucide-react";

const ProfileEditPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { profile } = useSelector((state) => state.driverProfile);

  const [editData, setEditData] = useState(profile);
  const [avatarPreview, setAvatarPreview] = useState(profile.avatarUrl);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatarPreview(reader.result);
      setEditData({ ...editData, avatarUrl: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    setLoading(true);

    try {
      // Validate required fields
      if (!editData.firstName?.trim() || !editData.lastName?.trim()) {
        alert("First name and last name are required");
        setLoading(false);
        return;
      }

      if (!editData.email?.trim()) {
        alert("Email is required");
        setLoading(false);
        return;
      }

      // Dispatch Redux action to save profile
      dispatch(updateProfile(editData));

      // Show success message
      setSuccessMessage("Profile updated successfully!");

      // Clear message after 2 seconds and navigate back
      setTimeout(() => {
        setSuccessMessage("");
        navigate("/driver/profile");
      }, 2000);
    } catch (error) {
      alert("Failed to update profile: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/driver/profile");
  };

  return (
    <div className="min-h-screen w-screen bg-gray-50 pb-32 text-black">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-6 py-4 flex items-center justify-between">
          <button
            onClick={handleCancel}
            className="flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700"
          >
            <ArrowLeft size={20} />
            Back
          </button>
          <h1 className="text-lg font-bold text-gray-900">Edit Profile</h1>
          <div className="w-12"></div>
        </div>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="mx-6 mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-700 font-medium">{successMessage}</p>
        </div>
      )}

      {/* Content */}
      <div className="px-6 py-6">
        {/* Avatar Upload */}
        <div className="mb-8">
          <label className="cursor-pointer block">
            <input
              type="file"
              accept="image/*"
              onChange={handleAvatarUpload}
              className="hidden"
            />
            <div className="relative w-32 h-32 mx-auto">
              <div
                className="w-full h-full rounded-full flex items-center justify-center text-white text-4xl font-bold overflow-hidden hover:opacity-80 transition-opacity"
                style={{ background: "linear-gradient(135deg, #0D6EFD 0%, #0D5FD9 100%)" }}
              >
                {avatarPreview ? (
                  <img src={avatarPreview} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <>
                    {editData.firstName[0]}
                    {editData.lastName[0]}
                  </>
                )}
              </div>
              <div className="absolute bottom-0 right-0 bg-blue-600 p-3 rounded-full hover:bg-blue-700 transition-colors">
                <Camera size={18} className="text-white" />
              </div>
            </div>
          </label>
          <p className="text-center text-sm text-gray-500 mt-2">Click to upload image</p>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          {/* First Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              First Name <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              name="firstName"
              value={editData.firstName}
              onChange={handleInputChange}
              placeholder="Enter first name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Last Name <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              name="lastName"
              value={editData.lastName}
              onChange={handleInputChange}
              placeholder="Enter last name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Email <span className="text-red-600">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={editData.email}
              onChange={handleInputChange}
              placeholder="Enter email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={editData.phone}
              onChange={handleInputChange}
              placeholder="Enter phone number"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Location
            </label>
            <input
              type="text"
              name="location"
              value={editData.location}
              onChange={handleInputChange}
              placeholder="Enter location"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-8">
          <button
            onClick={handleCancel}
            className="flex-1 px-4 py-3 bg-gray-300 hover:bg-gray-400 text-gray-900 font-bold rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={loading}
            className="flex-1 px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <Save size={18} />
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileEditPage;
