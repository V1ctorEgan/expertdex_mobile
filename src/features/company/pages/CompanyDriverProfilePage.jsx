import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Phone, Mail, MapPin, Award, TrendingUp, Calendar } from "lucide-react";

const CompanyDriverProfilePage = () => {
  const navigate = useNavigate();
  const { driverId } = useParams();

  // Mock driver data - in real app, fetch based on driverId
  const driver = {
    id: driverId || 1,
    name: "John Doe",
    phone: "08012345678",
    email: "john@example.com",
    status: "Active",
    profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    from: "Lagos, Nigeria",
    dateOfBirth: "1990-05-15",
    joinDate: "2024-06-15",
    licenseExpiry: "2026-08-20",
    insuranceExpiry: "2025-12-15",
    totalJobs: 145,
    completedJobs: 142,
    cancelledJobs: 3,
    rating: 4.8,
    totalEarnings: 450000.50,
    currentMonth: 35000.00,
    certificates: [
      { id: 1, type: "Driver License", status: "Verified", expiryDate: "2026-08-20" },
      { id: 2, type: "National ID", status: "Verified", expiryDate: "2028-03-10" },
      {
        id: 3,
        type: "Road Worthiness",
        status: "Expired",
        expiryDate: "2024-12-20",
      },
      { id: 4, type: "Vehicle Insurance", status: "Verified", expiryDate: "2025-12-15" },
    ],
    documents: [
      { id: 1, type: "Passport", uploadedDate: "2024-06-15" },
      { id: 2, type: "Bank Account Details", uploadedDate: "2024-06-16" },
    ],
    assignedVehicle: {
      id: 1,
      name: "Van 001",
      plate: "ABC-123",
      type: "Van",
    },
  };

  const getCertificateStatusColor = (status) => {
    switch (status) {
      case "Verified":
        return "bg-green-50 text-green-700 border-green-200";
      case "Expired":
        return "bg-red-50 text-red-700 border-red-200";
      case "Pending":
        return "bg-yellow-50 text-yellow-700 border-yellow-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen w-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-6 py-4 flex items-center gap-3">
          <button
            onClick={() => navigate("/company/drivers/list")}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-700" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Driver Profile</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {/* Profile Header */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="flex gap-4 mb-4">
            <img
              src={driver.profileImage}
              alt={driver.name}
              className="w-24 h-24 rounded-full object-cover border-4 border-blue-600"
            />
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900">{driver.name}</h2>
              <div className="flex items-center gap-4 mt-2 flex-wrap">
                <span
                  className={`text-xs font-bold px-3 py-1 rounded border ${
                    driver.status === "Active"
                      ? "bg-green-50 text-green-700 border-green-200"
                      : "bg-gray-50 text-gray-700 border-gray-200"
                  }`}
                >
                  {driver.status}
                </span>
                <span className="text-sm font-bold text-yellow-600">
                  ⭐ {driver.rating}
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                <MapPin size={14} />
                {driver.from}
              </p>
            </div>
          </div>

          {/* Quick Contact */}
          <div className="grid grid-cols-2 gap-2">
            <button className="flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors">
              <Phone size={16} />
              Call Driver
            </button>
            <button className="flex items-center justify-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 font-bold rounded-lg hover:bg-gray-200 transition-colors">
              <Mail size={16} />
              Send Message
            </button>
          </div>
        </div>

        {/* Personal Information */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h3 className="font-bold text-gray-900 mb-4">Personal Information</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-sm text-gray-600">Email</span>
              <span className="font-bold text-gray-900">{driver.email}</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-sm text-gray-600">Phone</span>
              <span className="font-bold text-gray-900">{driver.phone}</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-sm text-gray-600">Date of Birth</span>
              <span className="font-bold text-gray-900">{driver.dateOfBirth}</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-sm text-gray-600">Location</span>
              <span className="font-bold text-gray-900">{driver.from}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Joined Date</span>
              <span className="font-bold text-gray-900">{driver.joinDate}</span>
            </div>
          </div>
        </div>

        {/* Assigned Vehicle */}
        {driver.assignedVehicle && (
          <div className="bg-blue-50 rounded-lg border border-blue-200 p-6 mb-6">
            <h3 className="font-bold text-gray-900 mb-3">Assigned Vehicle</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Vehicle</span>
                <span className="font-bold text-gray-900">
                  {driver.assignedVehicle.name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Plate</span>
                <span className="font-bold text-gray-900">
                  {driver.assignedVehicle.plate}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Type</span>
                <span className="font-bold text-gray-900">
                  {driver.assignedVehicle.type}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Performance Stats */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp size={18} />
            Performance Statistics
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <p className="text-xs text-gray-600 mb-1">Completed Jobs</p>
              <p className="text-2xl font-bold text-green-600">{driver.completedJobs}</p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg border border-red-200">
              <p className="text-xs text-gray-600 mb-1">Cancelled Jobs</p>
              <p className="text-2xl font-bold text-red-600">{driver.cancelledJobs}</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p className="text-xs text-gray-600 mb-1">Total Earnings</p>
              <p className="text-xl font-bold text-blue-600">
                ₦{driver.totalEarnings.toLocaleString()}
              </p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <p className="text-xs text-gray-600 mb-1">This Month</p>
              <p className="text-xl font-bold text-yellow-600">
                ₦{driver.currentMonth.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* Certificates */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Award size={18} />
            Certificates & Licenses
          </h3>
          <div className="space-y-2">
            {driver.certificates.map((cert) => (
              <div key={cert.id} className="p-3 border rounded-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-bold text-gray-900">{cert.type}</p>
                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                      <Calendar size={12} />
                      Expires: {cert.expiryDate}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded border ${getCertificateStatusColor(
                      cert.status
                    )}`}
                  >
                    {cert.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Documents */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h3 className="font-bold text-gray-900 mb-4">Uploaded Documents</h3>
          <div className="space-y-2">
            {driver.documents.map((doc) => (
              <div
                key={doc.id}
                className="p-3 border border-gray-200 rounded-lg flex items-center justify-between hover:bg-gray-50"
              >
                <div>
                  <p className="font-bold text-gray-900">{doc.type}</p>
                  <p className="text-xs text-gray-500">
                    Uploaded: {doc.uploadedDate}
                  </p>
                </div>
                <button className="px-3 py-1 text-sm font-bold text-blue-600 hover:text-blue-700">
                  View
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => navigate("/company/drivers/list")}
            className="flex-1 border border-gray-300 text-gray-900 font-bold py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Back to List
          </button>
          <button className="flex-1 bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors">
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default CompanyDriverProfilePage;
