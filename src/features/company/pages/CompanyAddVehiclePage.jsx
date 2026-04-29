import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Upload, X } from "lucide-react";
import { VEHICLE_CATEGORIES, getVehicleSubtype } from "../../../shared/constants/vehicleTypes";

const CompanyAddVehiclePage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    vehicleTypeCategory: "",
    vehicleSubtype: "",
    color: "",
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.vehicleTypeCategory) newErrors.vehicleTypeCategory = "Please select a vehicle";
    if (!formData.vehicleSubtype) newErrors.vehicleSubtype = "Please select a vehicle category";
    if (!formData.color?.trim()) newErrors.color = "Please select a color";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Get subtype data
    const subtypeData = getVehicleSubtype(formData.vehicleTypeCategory, formData.vehicleSubtype);

    // TODO: Backend Integration
    // Send formData to backend API
    // POST /api/company/vehicles
    const payload = {
      vehicleTypeCategory: formData.vehicleTypeCategory,
      vehicleSubtype: formData.vehicleSubtype,
      color: formData.color,
    };

    console.log("Company vehicle payload:", { ...payload, subtypeData });

    // Simulated success
    alert("Vehicle added successfully!");
    navigate("/company/vehicles");
  };

  return (
    <div className="min-h-screen w-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-6 py-4 flex items-center gap-3">
          <button
            onClick={() => navigate("/company/vehicles")}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-700" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Add Vehicle</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        <form onSubmit={handleSubmit}>
          {/* Vehicle Image */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
            <h3 className="font-bold text-gray-900 mb-4">Vehicle Image</h3>
            <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-8 hover:border-blue-500 transition-colors">
              {imagePreview ? (
                <div className="relative w-full">
                  <img
                    src={imagePreview}
                    alt="Vehicle"
                    className="w-full h-40 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => setImagePreview(null)}
                    className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full hover:bg-red-700"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <div className="text-center">
                  <Upload size={32} className="text-gray-400 mx-auto mb-2" />
                  <p className="text-sm font-bold text-gray-700 mb-1">
                    Upload Vehicle Image
                  </p>
                  <p className="text-xs text-gray-500">PNG, JPG up to 5MB</p>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
                id="vehicle-image"
              />
              <label
                htmlFor="vehicle-image"
                className="mt-4 px-4 py-2 bg-blue-600 text-white font-bold rounded-lg cursor-pointer hover:bg-blue-700 transition-colors"
              >
                Choose Image
              </label>
            </div>
          </div>

          {/* Vehicle Details */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
            <h3 className="font-bold text-gray-900 mb-4">Vehicle Details</h3>

            {/* Vehicle Type and Category */}
            <div className="mb-4">
              <label className="block text-xs font-bold mb-2 text-gray-900">
                Vehicle Type *
              </label>
              <select
                name="vehicleTypeCategory"
                value={formData.vehicleTypeCategory}
                onChange={(e) => {
                  const val = e.target.value;
                  setFormData((prev) => ({
                    ...prev,
                    vehicleTypeCategory: val,
                    vehicleSubtype: "",
                  }));
                  if (errors.vehicleTypeCategory) {
                    setErrors((prev) => ({ ...prev, vehicleTypeCategory: "" }));
                  }
                }}
                className="w-full px-4 py-3 rounded-xl border border-gray-900 text-black bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Vehicle Type</option>
                {VEHICLE_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {errors.vehicleTypeCategory && (
                <p className="text-red-500 text-xs mt-2">
                  {errors.vehicleTypeCategory}
                </p>
              )}
            </div>
            {formData.vehicleTypeCategory && (
              <div className="mb-4">
                <label className="block text-xs font-bold mb-2 text-gray-900">
                  Vehicle Category *
                </label>
                <select
                  name="vehicleSubtype"
                  value={formData.vehicleSubtype}
                  onChange={(e) => {
                    const val = e.target.value;
                    setFormData((prev) => ({
                      ...prev,
                      vehicleSubtype: val,
                    }));
                    if (errors.vehicleSubtype) {
                      setErrors((prev) => ({ ...prev, vehicleSubtype: "" }));
                    }
                  }}
                  className="w-full px-4 py-3 rounded-xl border border-gray-900 text-black bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Vehicle Category</option>
                  {VEHICLE_CATEGORIES.find(
                    (cat) => cat.id === formData.vehicleTypeCategory
                  )?.subtypes.map((sub) => (
                    <option key={sub.id} value={sub.id}>
                      {sub.name}
                    </option>
                  ))}
                </select>
                {errors.vehicleSubtype && (
                  <p className="text-red-500 text-xs mt-2">
                    {errors.vehicleSubtype}
                  </p>
                )}
              </div>
            )}
            {/* Color */}
            <div className="mb-4">
              <label className="text-xs font-bold text-gray-700 mb-2 block">Color *</label>
              <select
                name="color"
                value={formData.color}
                onChange={handleInputChange}
                className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${
                  errors.color ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Select color</option>
                <option>Black</option>
                <option>White</option>
                <option>Silver</option>
                <option>Gray</option>
                <option>Red</option>
                <option>Blue</option>
                <option>Green</option>
                <option>Yellow</option>
                <option>Orange</option>
                <option>Brown</option>
                <option>Gold</option>
                <option>Purple</option>
              </select>
              {errors.color && <p className="text-xs text-red-600 mt-1">{errors.color}</p>}
            </div>

            {/* Expiry Dates */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-700 mb-2 block">
                  Registration Expiry *
                </label>
                <input
                  type="date"
                  name="registrationExpiry"
                  value={formData.registrationExpiry}
                  onChange={handleInputChange}
                  className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${
                    errors.registrationExpiry
                      ? "border-red-500 focus:border-red-500"
                      : "border-gray-300 focus:border-blue-500"
                  }`}
                />
                {errors.registrationExpiry && (
                  <p className="text-xs text-red-600 mt-1">
                    {errors.registrationExpiry}
                  </p>
                )}
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 mb-2 block">
                  Insurance Expiry *
                </label>
                <input
                  type="date"
                  name="insuranceExpiry"
                  value={formData.insuranceExpiry}
                  onChange={handleInputChange}
                  className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${
                    errors.insuranceExpiry
                      ? "border-red-500 focus:border-red-500"
                      : "border-gray-300 focus:border-blue-500"
                  }`}
                />
                {errors.insuranceExpiry && (
                  <p className="text-xs text-red-600 mt-1">
                    {errors.insuranceExpiry}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mb-6">
            <button
              type="button"
              onClick={() => navigate("/company/vehicles")}
              className="flex-1 border border-gray-300 text-gray-900 font-bold py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add Vehicle
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CompanyAddVehiclePage;
