import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Trash2, CheckCircle, Clock } from "lucide-react";

const CompanyRemoveDriverPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("want-to-remove"); // "want-to-remove" or "removed"
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const driversToRemove = [
    {
      id: 1,
      name: "John Doe",
      phone: "08012345678",
      status: "Active",
      jobsCompleted: 145,
      profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
      reason: "",
    },
    {
      id: 3,
      name: "Michael Johnson",
      phone: "08034567890",
      status: "Pending",
      jobsCompleted: 0,
      profileImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
      reason: "",
    },
    {
      id: 5,
      name: "David Brown",
      phone: "08078901234",
      status: "Inactive",
      jobsCompleted: 67,
      profileImage: "https://images.unsplash.com/photo-1519085360771-9852ef158deb?w=400",
      reason: "",
    },
  ];

  const removedDrivers = [
    {
      id: 7,
      name: "Robert Miller",
      phone: "08098765432",
      jobsCompleted: 23,
      removedDate: "2025-01-20",
      reason: "Poor performance",
      profileImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
    },
    {
      id: 8,
      name: "Lisa Anderson",
      phone: "08087654310",
      jobsCompleted: 45,
      removedDate: "2025-01-15",
      reason: "Certificate expired",
      profileImage: "https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=400",
    },
  ];

  const handleRemoveDriver = () => {
    if (!selectedDriver) {
      alert("Please select a driver");
      return;
    }

    // TODO: Backend Integration
    // DELETE /api/company/drivers/{driverId}
    console.log("Removing driver:", selectedDriver.id);

    alert(`Driver ${selectedDriver.name} has been removed successfully`);
    setShowConfirmation(false);
    setSelectedDriver(null);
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
          <h1 className="text-2xl font-bold text-gray-900">Manage Drivers</h1>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="px-6 flex gap-8">
          <button
            onClick={() => setActiveTab("want-to-remove")}
            className={`py-4 font-bold border-b-2 transition-colors ${
              activeTab === "want-to-remove"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            Want to Remove
          </button>
          <button
            onClick={() => setActiveTab("removed")}
            className={`py-4 font-bold border-b-2 transition-colors ${
              activeTab === "removed"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            Removed Drivers
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {activeTab === "want-to-remove" ? (
          <>
            {/* Info Card */}
            <div className="bg-red-50 rounded-lg border border-red-200 p-4 mb-6">
              <p className="text-sm text-red-700">
                <span className="font-bold">Warning:</span> Removing a driver will unassign their vehicle
                and prevent them from accepting new jobs.
              </p>
            </div>

            {/* Drivers List */}
            <div className="space-y-3">
              {driversToRemove.map((driver) => (
                <button
                  key={driver.id}
                  onClick={() => {
                    setSelectedDriver(driver);
                    setShowConfirmation(true);
                  }}
                  className={`w-full text-left bg-white rounded-lg border-2 p-4 transition-all hover:shadow-md ${
                    selectedDriver?.id === driver.id
                      ? "border-red-400 bg-red-50"
                      : "border-gray-200"
                  }`}
                >
                  <div className="flex gap-4">
                    {/* Profile Image */}
                    <img
                      src={driver.profileImage}
                      alt={driver.name}
                      className="w-16 h-16 rounded-full object-cover border border-gray-200"
                    />

                    {/* Driver Info */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-bold text-gray-900">{driver.name}</h3>
                        <span
                          className={`text-xs font-bold px-2 py-1 rounded ${
                            driver.status === "Active"
                              ? "bg-green-50 text-green-700"
                              : driver.status === "Pending"
                              ? "bg-yellow-50 text-yellow-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          {driver.status}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">{driver.phone}</p>
                      <p className="text-xs text-gray-600 mt-1">
                        Jobs Completed: {driver.jobsCompleted}
                      </p>
                    </div>

                    {/* Action Icon */}
                    <div className="flex items-center">
                      <Trash2
                        size={20}
                        className="text-red-600 opacity-50 group-hover:opacity-100"
                      />
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {driversToRemove.length === 0 && (
              <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                <p className="text-gray-600">No drivers to remove</p>
              </div>
            )}
          </>
        ) : (
          <>
            {/* Removed Drivers List */}
            <div className="space-y-3">
              {removedDrivers.map((driver) => (
                <div
                  key={driver.id}
                  className="bg-white rounded-lg border border-gray-200 p-4 opacity-75"
                >
                  <div className="flex gap-4">
                    {/* Profile Image */}
                    <img
                      src={driver.profileImage}
                      alt={driver.name}
                      className="w-16 h-16 rounded-full object-cover border border-gray-200 grayscale"
                    />

                    {/* Driver Info */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-bold text-gray-900">{driver.name}</h3>
                        <div className="flex items-center gap-1 text-xs font-bold text-red-600">
                          <CheckCircle size={14} />
                          Removed
                        </div>
                      </div>
                      <p className="text-xs text-gray-500">{driver.phone}</p>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        <div className="text-xs">
                          <p className="text-gray-500">Removed Date</p>
                          <p className="font-bold text-gray-900">{driver.removedDate}</p>
                        </div>
                        <div className="text-xs">
                          <p className="text-gray-500">Reason</p>
                          <p className="font-bold text-gray-900">{driver.reason}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {removedDrivers.length === 0 && (
              <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                <p className="text-gray-600">No removed drivers</p>
              </div>
            )}
          </>
        )}
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && selectedDriver && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end z-50">
          <div className="w-full bg-white rounded-t-2xl p-6 animate-slide-up">
            <div className="flex items-center gap-4 mb-6">
              <img
                src={selectedDriver.profileImage}
                alt={selectedDriver.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="font-bold text-gray-900">{selectedDriver.name}</h3>
                <p className="text-xs text-gray-500">{selectedDriver.phone}</p>
              </div>
            </div>

            <div className="bg-red-50 rounded-lg border border-red-200 p-4 mb-6">
              <p className="text-sm text-red-700">
                <span className="font-bold">Are you sure?</span> This action will remove the
                driver from your company and unassign their vehicle. This action cannot be
                undone.
              </p>
            </div>

            {/* Reason Input */}
            <div className="mb-6">
              <label className="text-xs font-bold text-gray-700 mb-2 block">
                Reason for Removal (Optional)
              </label>
              <textarea
                placeholder="E.g., Poor performance, Certificate expired, etc."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-500 resize-none"
                rows="3"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowConfirmation(false);
                  setSelectedDriver(null);
                }}
                className="flex-1 border border-gray-300 text-gray-900 font-bold py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleRemoveDriver}
                className="flex-1 bg-red-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
              >
                <Trash2 size={18} />
                Remove Driver
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyRemoveDriverPage;
