import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ArrowLeft, Save, Camera, CloudUploadIcon } from "lucide-react";
import { updateCompanyFormData, updateProfile, setFieldError, clearFieldError, clearAllErrors } from "../store/companySlice";

const CompanyProfileEditPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { formData, profile } = useSelector((state) => state.company);

  const [editData, setEditData] = useState({
    // Company branding
    companyLogo: profile.companyLogo || formData.companyLogo || null,
    companyImage: profile.companyImage || formData.companyImage || null,

    // Company info
    enterpriseName: profile.enterpriseName || formData.enterpriseName || "",
    enterpriseDescription: formData.enterpriseDescription || "",
    enterpriseSize: formData.enterpriseSize || "",

    // Contact info
    contactName: profile.contactName || formData.contactName || "",
    contactEmail: profile.contactEmail || formData.contactEmail || "",
    phone: profile.phone || "",
    address: profile.address || "",
    city: profile.city || "",
    state: profile.state || "",

    // Documents & verification
    taxId: formData.taxId || "",
    taxIdApplicable: formData.taxIdApplicable ?? true,
    nin: formData.nin || "",
    cacDocument: formData.cacDocument || null,
    cacDocumentDetails: formData.cacDocumentDetails || "",
  });

  const [logoPreview, setLogoPreview] = useState(editData.companyLogo);
  const [imagePreview, setImagePreview] = useState(editData.companyImage);
  const [cacPreview, setCacPreview] = useState(editData.cacDocument);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const { errors } = useSelector((state) => state.company);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;
    setEditData({ ...editData, [name]: fieldValue });
    if (errors[name]) dispatch(clearFieldError(name));
  };

  const handleImageUpload = (e, imageType) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      dispatch(setFieldError({ field: imageType, error: "Please upload an image file" }));
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      dispatch(setFieldError({ field: imageType, error: "Image size must be less than 5MB" }));
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (imageType === "companyLogo") {
        setLogoPreview(reader.result);
        setEditData({ ...editData, companyLogo: reader.result });
      } else if (imageType === "companyImage") {
        setImagePreview(reader.result);
        setEditData({ ...editData, companyImage: reader.result });
      }
      dispatch(clearFieldError(imageType));
    };
    reader.readAsDataURL(file);
  };

  const handleDocumentUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      dispatch(setFieldError({ field: "cacDocument", error: "Please upload an image file" }));
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setCacPreview(reader.result);
      setEditData({ ...editData, cacDocument: reader.result });
      dispatch(clearFieldError("cacDocument"));
    };
    reader.readAsDataURL(file);
  };

  const validateForm = () => {
    dispatch(clearAllErrors());
    let isValid = true;

    if (!editData.enterpriseName?.trim()) {
      dispatch(setFieldError({ field: "enterpriseName", error: "Enterprise name is required" }));
      isValid = false;
    }

    if (!editData.contactName?.trim()) {
      dispatch(setFieldError({ field: "contactName", error: "Contact name is required" }));
      isValid = false;
    }

    if (!editData.contactEmail?.trim()) {
      dispatch(setFieldError({ field: "contactEmail", error: "Contact email is required" }));
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(editData.contactEmail)) {
      dispatch(setFieldError({ field: "contactEmail", error: "Please enter a valid email" }));
      isValid = false;
    }

    if (editData.taxIdApplicable && !editData.taxId?.trim()) {
      dispatch(setFieldError({ field: "taxId", error: "Tax ID is required" }));
      isValid = false;
    }

    if (!editData.nin?.trim()) {
      dispatch(setFieldError({ field: "nin", error: "NIN is required" }));
      isValid = false;
    }

    return isValid;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    setLoading(true);

    try {
      // Update both formData and profile in Redux
      dispatch(updateCompanyFormData(editData));
      
      // Also update the profile display immediately
      dispatch(updateProfile({
        enterpriseName: editData.enterpriseName,
        enterpriseDescription: editData.enterpriseDescription,
        enterpriseSize: editData.enterpriseSize,
        contactName: editData.contactName,
        contactEmail: editData.contactEmail,
        phone: editData.phone,
        address: editData.address,
        city: editData.city,
        state: editData.state,
        companyLogo: editData.companyLogo,
        companyImage: editData.companyImage,
      }));

      // Show success message
      setSuccessMessage("Profile updated successfully!");

      // Clear message after 2 seconds and navigate back
      setTimeout(() => {
        setSuccessMessage("");
        navigate("/company/dashboard");
      }, 2000);
    } catch (error) {
      dispatch(setFieldError({ field: "submit", error: error.message || "Failed to update profile" }));
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/company/dashboard");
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

      {/* Error Message */}
      {errors.submit && (
        <div className="mx-6 mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-700 font-medium">{errors.submit}</p>
        </div>
      )}

      {/* Content */}
      <div className="px-6 py-6">
        {/* Company Logo Upload */}
        <div className="mb-8">
          <label className="block text-sm font-bold text-gray-900 mb-3">Company Logo</label>
          <label className="cursor-pointer block">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, "companyLogo")}
              className="hidden"
            />
            <div className="relative w-32 h-32 mx-auto">
              <div
                className="w-full h-full rounded-lg flex items-center justify-center text-white text-2xl font-bold overflow-hidden hover:opacity-80 transition-opacity bg-blue-600"
                style={{ background: "linear-gradient(135deg, #0D6EFD 0%, #0D5FD9 100%)" }}
              >
                {logoPreview ? (
                  <img src={logoPreview} alt="Logo" className="w-full h-full object-cover" />
                ) : (
                  <>
                    {editData.enterpriseName[0]}
                  </>
                )}
              </div>
              <div className="absolute bottom-0 right-0 bg-blue-600 p-3 rounded-full hover:bg-blue-700 transition-colors">
                <Camera size={18} className="text-white" />
              </div>
            </div>
          </label>
          {errors.companyLogo && <p className="text-red-500 text-xs mt-2 text-center">{errors.companyLogo}</p>}
          <p className="text-center text-xs text-gray-500 mt-2">Click to upload logo</p>
        </div>

        {/* Company Image/Banner Upload */}
        <div className="mb-8">
          <label className="block text-sm font-bold text-gray-900 mb-3">Company Image/Banner</label>
          <label className="cursor-pointer block">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, "companyImage")}
              className="hidden"
            />
            <div className="w-full h-40 bg-gray-200 rounded-lg border-2 border-dashed border-gray-400 hover:border-blue-500 transition-colors overflow-hidden flex items-center justify-center">
              {imagePreview ? (
                <img src={imagePreview} alt="Company" className="w-full h-full object-cover" />
              ) : (
                <CloudUploadIcon className="w-8 h-8 text-gray-500" />
              )}
            </div>
          </label>
          {errors.companyImage && <p className="text-red-500 text-xs mt-2">{errors.companyImage}</p>}
          <p className="text-xs text-gray-500 mt-2">Click to upload company image/banner</p>
        </div>

        {/* Form Section - Company Information */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Company Information</h2>

          {/* Enterprise Name */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Enterprise Name <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              name="enterpriseName"
              value={editData.enterpriseName}
              onChange={handleInputChange}
              placeholder="Enter enterprise name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.enterpriseName && <p className="text-red-500 text-xs mt-1">{errors.enterpriseName}</p>}
          </div>

          {/* Enterprise Description */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Enterprise Description
            </label>
            <textarea
              name="enterpriseDescription"
              value={editData.enterpriseDescription}
              onChange={handleInputChange}
              placeholder="Describe your enterprise"
              rows="4"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.enterpriseDescription && <p className="text-red-500 text-xs mt-1">{errors.enterpriseDescription}</p>}
          </div>

          {/* Enterprise Size */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Enterprise Size
            </label>
            <select
              name="enterpriseSize"
              value={editData.enterpriseSize}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select size</option>
              <option value="1-10">1-10 employees</option>
              <option value="11-50">11-50 employees</option>
              <option value="51-200">51-200 employees</option>
              <option value="200+">200+ employees</option>
            </select>
            {errors.enterpriseSize && <p className="text-red-500 text-xs mt-1">{errors.enterpriseSize}</p>}
          </div>
        </div>

        {/* Form Section - Contact Information */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h2>

          {/* Contact Name */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Contact Name <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              name="contactName"
              value={editData.contactName}
              onChange={handleInputChange}
              placeholder="Contact person name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.contactName && <p className="text-red-500 text-xs mt-1">{errors.contactName}</p>}
          </div>

          {/* Contact Email */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Contact Email <span className="text-red-600">*</span>
            </label>
            <input
              type="email"
              name="contactEmail"
              value={editData.contactEmail}
              onChange={handleInputChange}
              placeholder="contact@company.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.contactEmail && <p className="text-red-500 text-xs mt-1">{errors.contactEmail}</p>}
          </div>

          {/* Phone */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={editData.phone}
              onChange={handleInputChange}
              placeholder="+234 800 123 4567"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>

          {/* Address */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Business Address
            </label>
            <input
              type="text"
              name="address"
              value={editData.address}
              onChange={handleInputChange}
              placeholder="Business street address"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
          </div>

          {/* City & State */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                City
              </label>
              <input
                type="text"
                name="city"
                value={editData.city}
                onChange={handleInputChange}
                placeholder="City"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                State
              </label>
              <input
                type="text"
                name="state"
                value={editData.state}
                onChange={handleInputChange}
                placeholder="State"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Form Section - Verification & Documents */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Verification & Documents</h2>

          {/* Tax ID Applicable */}
          <div className="mb-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="taxIdApplicable"
                checked={editData.taxIdApplicable}
                onChange={handleInputChange}
                className="w-4 h-4 border border-gray-300 rounded"
              />
              <span className="text-sm font-semibold text-gray-900">
                Tax ID is applicable
              </span>
            </label>
          </div>

          {/* Tax ID */}
          {editData.taxIdApplicable && (
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Tax ID / Registration Number <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="taxId"
                value={editData.taxId}
                onChange={handleInputChange}
                placeholder="Enter tax ID or registration number"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.taxId && <p className="text-red-500 text-xs mt-1">{errors.taxId}</p>}
            </div>
          )}

          {/* NIN */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              NIN <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              name="nin"
              value={editData.nin}
              onChange={handleInputChange}
              placeholder="National Identification Number"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.nin && <p className="text-red-500 text-xs mt-1">{errors.nin}</p>}
          </div>

          {/* CAC Document */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              CAC Registration Certificate
            </label>
            <label className="cursor-pointer block">
              <input
                type="file"
                accept="image/*"
                onChange={handleDocumentUpload}
                className="hidden"
              />
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex items-center gap-4 hover:border-blue-500 transition-colors">
                <div className="w-12 h-12 bg-gray-100 flex items-center justify-center rounded-md">
                  <CloudUploadIcon className="w-6 h-6 text-gray-500" />
                </div>
                <div>
                  <div className="text-sm font-medium text-black">
                    Drag & Drop your Document image or <span className="text-red-600">Browse</span>
                  </div>
                </div>
              </div>
            </label>
            {cacPreview && (
              <img
                src={cacPreview}
                alt="CAC"
                className="mt-3 w-full rounded-md object-cover max-h-64"
              />
            )}
            {errors.cacDocument && <p className="text-red-500 text-xs mt-2">{errors.cacDocument}</p>}
          </div>

          {/* CAC Document Details */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Document Details
            </label>
            <textarea
              name="cacDocumentDetails"
              value={editData.cacDocumentDetails}
              onChange={handleInputChange}
              placeholder="Any additional details about the document"
              rows="3"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.cacDocumentDetails && <p className="text-red-500 text-xs mt-1">{errors.cacDocumentDetails}</p>}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-8 mb-8">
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

export default CompanyProfileEditPage;
