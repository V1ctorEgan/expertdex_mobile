import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Upload, X, Plus, Trash2 } from "lucide-react";

const CompanyInviteDriverPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    registrationType: "app", // "app" or "register"
    certificates: [],
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [errors, setErrors] = useState({});

  const certificates = [
    { id: "driver_license", label: "Driver License", icon: "📄" },
    { id: "vehicle_insurance", label: "Vehicle Insurance", icon: "📄" },
    { id: "road_worthiness", label: "Road Worthiness Certificate", icon: "📄" },
    { id: "national_id", label: "National ID", icon: "📄" },
    { id: "proof_of_residence", label: "Proof of Residence", icon: "📄" },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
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

  const handleAddCertificate = (certificateId) => {
    if (!formData.certificates.includes(certificateId)) {
      setFormData((prev) => ({
        ...prev,
        certificates: [...prev.certificates, certificateId],
      }));
    }
  };

  const handleRemoveCertificate = (certificateId) => {
    setFormData((prev) => ({
      ...prev,
      certificates: prev.certificates.filter((c) => c !== certificateId),
    }));
  };

  const validateStep1 = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (formData.email && !formData.email.includes("@")) newErrors.email = "Invalid email format";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};

    if (formData.certificates.length === 0) {
      newErrors.certificates = "At least one certificate is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = () => {
    if (!validateStep2()) {
      return;
    }

    // TODO: Backend Integration
    // POST /api/company/drivers/invite
    // {
    //   firstName: formData.firstName,
    //   lastName: formData.lastName,
    //   email: formData.email,
    //   phone: formData.phone,
    //   registrationType: formData.registrationType,
    //   certificates: formData.certificates,
    //   profileImage: imagePreview
    // }
    console.log("Invite Data:", {
      ...formData,
      profileImage: imagePreview,
    });

    alert("Invitation sent successfully!");
    navigate("/company/drivers");
  };

  return (
    <div className="min-h-screen w-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-6 py-4 flex items-center gap-3">
          <button
            onClick={() => navigate("/company/drivers")}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-700" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Invite Driver</h1>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="px-6 py-4 bg-white border-b border-gray-200">
        <div className="flex justify-between items-center">
          <div className="flex-1">
            <div
              className={`h-2 rounded-full transition-all ${
                step >= 1 ? "bg-blue-600" : "bg-gray-300"
              }`}
              style={{ width: `${(1 / 2) * 100}%` }}
            ></div>
            <p className="text-xs font-bold text-gray-600 mt-1">Step 1: Basic Info</p>
          </div>
          <div className="mx-2 text-gray-400">•</div>
          <div className="flex-1">
            <div
              className={`h-2 rounded-full transition-all ${
                step >= 2 ? "bg-blue-600" : "bg-gray-300"
              }`}
            ></div>
            <p className="text-xs font-bold text-gray-600 mt-1">Step 2: Documents</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {step === 1 ? (
          <>
            {/* Profile Image */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
              <h3 className="font-bold text-gray-900 mb-4">Profile Picture</h3>
              <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-8 hover:border-blue-500 transition-colors">
                {imagePreview ? (
                  <div className="relative w-full">
                    <img
                      src={imagePreview}
                      alt="Driver"
                      className="w-32 h-32 object-cover rounded-full mx-auto"
                    />
                    <button
                      type="button"
                      onClick={() => setImagePreview(null)}
                      className="absolute top-2 right-12 bg-red-600 text-white p-2 rounded-full hover:bg-red-700"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="text-center">
                    <Upload size={32} className="text-gray-400 mx-auto mb-2" />
                    <p className="text-sm font-bold text-gray-700 mb-1">
                      Upload Driver Picture
                    </p>
                    <p className="text-xs text-gray-500">PNG, JPG up to 5MB</p>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="driver-image"
                />
                <label
                  htmlFor="driver-image"
                  className="mt-4 px-4 py-2 bg-blue-600 text-white font-bold rounded-lg cursor-pointer hover:bg-blue-700 transition-colors"
                >
                  Choose Image
                </label>
              </div>
            </div>

            {/* Personal Information */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
              <h3 className="font-bold text-gray-900 mb-4">Personal Information</h3>

              {/* Names */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-xs font-bold text-gray-700 mb-2 block">
                    First Name *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="John"
                    className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${
                      errors.firstName
                        ? "border-red-500 focus:border-red-500"
                        : "border-gray-300 focus:border-blue-500"
                    }`}
                  />
                  {errors.firstName && (
                    <p className="text-xs text-red-600 mt-1">{errors.firstName}</p>
                  )}
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-700 mb-2 block">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Doe"
                    className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${
                      errors.lastName
                        ? "border-red-500 focus:border-red-500"
                        : "border-gray-300 focus:border-blue-500"
                    }`}
                  />
                  {errors.lastName && (
                    <p className="text-xs text-red-600 mt-1">{errors.lastName}</p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="mb-4">
                <label className="text-xs font-bold text-gray-700 mb-2 block">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${
                    errors.email
                      ? "border-red-500 focus:border-red-500"
                      : "border-gray-300 focus:border-blue-500"
                  }`}
                />
                {errors.email && (
                  <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div className="mb-4">
                <label className="text-xs font-bold text-gray-700 mb-2 block">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="08012345678"
                  className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none ${
                    errors.phone
                      ? "border-red-500 focus:border-red-500"
                      : "border-gray-300 focus:border-blue-500"
                  }`}
                />
                {errors.phone && (
                  <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                )}
              </div>

              {/* Registration Type */}
              <div>
                <label className="text-xs font-bold text-gray-700 mb-2 block">
                  Driver Status
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="registrationType"
                      value="app"
                      checked={formData.registrationType === "app"}
                      onChange={handleInputChange}
                      className="w-4 h-4"
                    />
                    <div>
                      <p className="font-bold text-gray-900 text-sm">Has App Account</p>
                      <p className="text-xs text-gray-500">Driver already registered on Expertdex</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="registrationType"
                      value="register"
                      checked={formData.registrationType === "register"}
                      onChange={handleInputChange}
                      className="w-4 h-4"
                    />
                    <div>
                      <p className="font-bold text-gray-900 text-sm">Need to Register</p>
                      <p className="text-xs text-gray-500">New driver, will be invited to join Expertdex</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Next Button */}
            <div className="flex gap-3 mb-6">
              <button
                onClick={() => navigate("/company/drivers")}
                className="flex-1 border border-gray-300 text-gray-900 font-bold py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleNext}
                className="flex-1 bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Next
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Documents Selection */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
              <h3 className="font-bold text-gray-900 mb-4">Required Certificates</h3>
              <p className="text-sm text-gray-600 mb-4">
                Select the certificates you want to collect from the driver:
              </p>

              {/* Available Certificates */}
              <div className="space-y-2 mb-6">
                {certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{cert.icon}</span>
                      <span className="font-bold text-gray-900">{cert.label}</span>
                    </div>
                    {formData.certificates.includes(cert.id) ? (
                      <button
                        onClick={() => handleRemoveCertificate(cert.id)}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} className="text-red-600" />
                      </button>
                    ) : (
                      <button
                        onClick={() => handleAddCertificate(cert.id)}
                        className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Plus size={18} className="text-blue-600" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {errors.certificates && (
                <p className="text-xs text-red-600 mb-4">{errors.certificates}</p>
              )}

              {/* Selected Certificates Summary */}
              {formData.certificates.length > 0 && (
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <p className="text-xs font-bold text-gray-700 mb-2">
                    Selected ({formData.certificates.length}):
                  </p>
                  <div className="space-y-1">
                    {formData.certificates.map((certId) => {
                      const cert = certificates.find((c) => c.id === certId);
                      return (
                        <p key={certId} className="text-sm text-blue-700">
                          • {cert?.label}
                        </p>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Summary */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
              <h3 className="font-bold text-gray-900 mb-3">Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Name:</span>
                  <span className="font-bold text-gray-900">
                    {formData.firstName} {formData.lastName}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Email:</span>
                  <span className="font-bold text-gray-900">{formData.email}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Phone:</span>
                  <span className="font-bold text-gray-900">{formData.phone}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Status:</span>
                  <span className="font-bold text-gray-900">
                    {formData.registrationType === "app"
                      ? "Has App Account"
                      : "Need to Register"}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mb-6">
              <button
                onClick={() => setStep(1)}
                className="flex-1 border border-gray-300 text-gray-900 font-bold py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Send Invitation
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CompanyInviteDriverPage;
