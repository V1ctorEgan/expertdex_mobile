import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Upload, X } from "lucide-react";

const CompanyAddVehiclePage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    vehicleName: "",
    plateNumber: "",
    vehicleType: "",
    capacity: "",
    color: "",
    manufacturingYear: "",
    registrationExpiry: "",
    insuranceExpiry: "",
    documents: [],
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [errors, setErrors] = useState({});

  const vehicleTypes = [
    { value: "van", label: "Van" },
    { value: "truck", label: "Truck" },
    { value: "sedan", label: "Sedan" },
    { value: "suv", label: "SUV" },
    { value: "motorcycle", label: "Motorcycle" },
  ];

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

    if (!formData.vehicleName.trim()) newErrors.vehicleName = "Vehicle name is required";
    if (!formData.plateNumber.trim()) newErrors.plateNumber = "Plate number is required";
    if (!formData.vehicleType) newErrors.vehicleType = "Vehicle type is required";
    if (!formData.capacity) newErrors.capacity = "Capacity is required";
    if (!formData.color.trim()) newErrors.color = "Color is required";
    if (!formData.manufacturingYear) newErrors.manufacturingYear = "Manufacturing year is required";
    if (!formData.registrationExpiry) newErrors.registrationExpiry = "Registration expiry date is required";
    if (!formData.insuranceExpiry) newErrors.insuranceExpiry = "Insurance expiry date is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // TODO: Backend Integration
    // Send formData to backend API
    // POST /api/company/vehicles/add
    console.log("Vehicle Data:", {
      ...formData,
      image: imagePreview,
    });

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

            {/* Vehicle Name */}
            <div className="mb-4">
              <label className="text-xs font-bold text-gray-700 mb-2 block">
                Vehicle Name *
              </label>
              <input
                type="text"
                name="vehicleName"
                value={formData.vehicleName}
                onChange={handleInputChange}
                placeholder="e.g., Van 001"
                className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${
                  errors.vehicleName
                    ? "border-red-500 focus:border-red-500"
                    : "border-gray-300 focus:border-blue-500"
                }`}
              />
              {errors.vehicleName && (
                <p className="text-xs text-red-600 mt-1">{errors.vehicleName}</p>
              )}
            </div>

            {/* Plate Number */}
            <div className="mb-4">
              <label className="text-xs font-bold text-gray-700 mb-2 block">
                Plate Number *
              </label>
              <input
                type="text"
                name="plateNumber"
                value={formData.plateNumber}
                onChange={handleInputChange}
                placeholder="e.g., ABC-123"
                className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none uppercase ${
                  errors.plateNumber
                    ? "border-red-500 focus:border-red-500"
                    : "border-gray-300 focus:border-blue-500"
                }`}
              />
              {errors.plateNumber && (
                <p className="text-xs text-red-600 mt-1">{errors.plateNumber}</p>
              )}
            </div>

            {/* Vehicle Type and Capacity */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs font-bold text-gray-700 mb-2 block">
                  Vehicle Type *
                </label>
                <select
                  name="vehicleType"
                  value={formData.vehicleType}
                  onChange={handleInputChange}
                  className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${
                    errors.vehicleType
                      ? "border-red-500 focus:border-red-500"
                      : "border-gray-300 focus:border-blue-500"
                  }`}
                >
                  <option value="">Select Type</option>
                  {vehicleTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
                {errors.vehicleType && (
                  <p className="text-xs text-red-600 mt-1">{errors.vehicleType}</p>
                )}
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 mb-2 block">
                  Capacity (kg) *
                </label>
                <input
                  type="number"
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleInputChange}
                  placeholder="e.g., 1000"
                  className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${
                    errors.capacity
                      ? "border-red-500 focus:border-red-500"
                      : "border-gray-300 focus:border-blue-500"
                  }`}
                />
                {errors.capacity && (
                  <p className="text-xs text-red-600 mt-1">{errors.capacity}</p>
                )}
              </div>
            </div>

            {/* Color and Year */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs font-bold text-gray-700 mb-2 block">
                  Color *
                </label>
                <input
                  type="text"
                  name="color"
                  value={formData.color}
                  onChange={handleInputChange}
                  placeholder="e.g., White"
                  className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${
                    errors.color
                      ? "border-red-500 focus:border-red-500"
                      : "border-gray-300 focus:border-blue-500"
                  }`}
                />
                {errors.color && (
                  <p className="text-xs text-red-600 mt-1">{errors.color}</p>
                )}
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 mb-2 block">
                  Manufacturing Year *
                </label>
                <input
                  type="number"
                  name="manufacturingYear"
                  value={formData.manufacturingYear}
                  onChange={handleInputChange}
                  placeholder="e.g., 2020"
                  className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${
                    errors.manufacturingYear
                      ? "border-red-500 focus:border-red-500"
                      : "border-gray-300 focus:border-blue-500"
                  }`}
                />
                {errors.manufacturingYear && (
                  <p className="text-xs text-red-600 mt-1">
                    {errors.manufacturingYear}
                  </p>
                )}
              </div>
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
