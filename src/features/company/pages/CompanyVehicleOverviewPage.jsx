import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, AlertCircle, CheckCircle, Clock, AlertTriangle } from "lucide-react";

const CompanyVehicleOverviewPage = () => {
  const navigate = useNavigate();
  const [filterStatus, setFilterStatus] = useState("all");

  const vehicles = [
    {
      id: 1,
      name: "Van 001",
      plate: "ABC-123",
      status: "Available",
      driver: null,
      type: "Van",
      mileage: "45,230 km",
      registrationExpiry: "2025-12-31",
      insuranceExpiry: "2025-06-30",
      fuelLevel: 85,
      maintenance: "Good",
      lastMaintenance: "2025-01-15",
    },
    {
      id: 2,
      name: "Van 002",
      plate: "DEF-456",
      status: "In Transit",
      driver: "John Doe",
      type: "Van",
      mileage: "67,890 km",
      registrationExpiry: "2026-03-15",
      insuranceExpiry: "2025-09-20",
      fuelLevel: 62,
      maintenance: "Good",
      lastMaintenance: "2025-01-10",
    },
    {
      id: 3,
      name: "Truck 001",
      plate: "JKL-012",
      status: "Available",
      driver: null,
      type: "Truck",
      mileage: "123,456 km",
      registrationExpiry: "2025-11-20",
      insuranceExpiry: "2025-05-15",
      fuelLevel: 45,
      maintenance: "Warning",
      lastMaintenance: "2024-12-20",
    },
    {
      id: 4,
      name: "Truck 002",
      plate: "MNO-345",
      status: "In Transit",
      driver: "Jane Smith",
      type: "Truck",
      mileage: "98,765 km",
      registrationExpiry: "2026-05-10",
      insuranceExpiry: "2025-08-25",
      fuelLevel: 72,
      maintenance: "Good",
      lastMaintenance: "2025-01-20",
    },
    {
      id: 5,
      name: "Van 003",
      plate: "GHI-789",
      status: "Maintenance",
      driver: null,
      type: "Van",
      mileage: "34,567 km",
      registrationExpiry: "2026-08-05",
      insuranceExpiry: "2025-11-12",
      fuelLevel: 0,
      maintenance: "Critical",
      lastMaintenance: "2024-11-15",
    },
  ];

  const filteredVehicles =
    filterStatus === "all"
      ? vehicles
      : vehicles.filter((v) => v.status === filterStatus);

  const getStatusColor = (status) => {
    switch (status) {
      case "Available":
        return "bg-green-50 text-green-700 border-green-200";
      case "In Transit":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "Maintenance":
        return "bg-yellow-50 text-yellow-700 border-yellow-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const getMaintenanceIcon = (maintenance) => {
    switch (maintenance) {
      case "Good":
        return <CheckCircle size={16} className="text-green-600" />;
      case "Warning":
        return <AlertTriangle size={16} className="text-yellow-600" />;
      case "Critical":
        return <AlertCircle size={16} className="text-red-600" />;
      default:
        return null;
    }
  };

  const getMaintenanceColor = (maintenance) => {
    switch (maintenance) {
      case "Good":
        return "text-green-700";
      case "Warning":
        return "text-yellow-700";
      case "Critical":
        return "text-red-700";
      default:
        return "text-gray-700";
    }
  };

  const isDateExpiring = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const daysUntilExpiry = Math.floor(
      (date - today) / (1000 * 60 * 60 * 24)
    );
    return daysUntilExpiry <= 30 && daysUntilExpiry > 0;
  };

  const isDateExpired = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    return date < today;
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
          <h1 className="text-2xl font-bold text-gray-900">Vehicle Overview</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {/* Filter Buttons */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {["all", "Available", "In Transit", "Maintenance"].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-full font-bold whitespace-nowrap transition-colors ${
                filterStatus === status
                  ? "bg-blue-600 text-white"
                  : "bg-white border border-gray-200 text-gray-700 hover:border-gray-400"
              }`}
            >
              {status === "all" ? "All Vehicles" : status}
            </button>
          ))}
        </div>

        {/* Vehicles List */}
        <div className="space-y-4">
          {filteredVehicles.map((vehicle) => (
            <div key={vehicle.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              {/* Vehicle Header */}
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">
                      {vehicle.name}
                    </h3>
                    <p className="text-sm text-gray-500">{vehicle.plate}</p>
                  </div>
                  <div className={`border px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(vehicle.status)}`}>
                    {vehicle.status}
                  </div>
                </div>
                {vehicle.driver && (
                  <p className="text-xs text-gray-600">Driver: {vehicle.driver}</p>
                )}
              </div>

              {/* Vehicle Details Grid */}
              <div className="p-4 space-y-3">
                {/* Row 1: Type & Mileage */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Type</p>
                    <p className="font-bold text-gray-900">{vehicle.type}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Mileage</p>
                    <p className="font-bold text-gray-900">{vehicle.mileage}</p>
                  </div>
                </div>

                {/* Row 2: Fuel & Maintenance */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-2">Fuel Level</p>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          vehicle.fuelLevel > 50
                            ? "bg-green-500"
                            : vehicle.fuelLevel > 25
                            ? "bg-yellow-500"
                            : "bg-red-500"
                        }`}
                        style={{ width: `${vehicle.fuelLevel}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{vehicle.fuelLevel}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Maintenance</p>
                    <div className="flex items-center gap-2">
                      {getMaintenanceIcon(vehicle.maintenance)}
                      <p className={`font-bold ${getMaintenanceColor(vehicle.maintenance)}`}>
                        {vehicle.maintenance}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Row 3: Expiry Dates */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Registration</p>
                    <p className={`font-bold text-sm ${
                      isDateExpired(vehicle.registrationExpiry)
                        ? "text-red-600"
                        : isDateExpiring(vehicle.registrationExpiry)
                        ? "text-yellow-600"
                        : "text-gray-900"
                    }`}>
                      {vehicle.registrationExpiry}
                    </p>
                    {isDateExpired(vehicle.registrationExpiry) && (
                      <p className="text-xs text-red-600 mt-1">Expired</p>
                    )}
                    {isDateExpiring(vehicle.registrationExpiry) && (
                      <p className="text-xs text-yellow-600 mt-1">Expiring Soon</p>
                    )}
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Insurance</p>
                    <p className={`font-bold text-sm ${
                      isDateExpired(vehicle.insuranceExpiry)
                        ? "text-red-600"
                        : isDateExpiring(vehicle.insuranceExpiry)
                        ? "text-yellow-600"
                        : "text-gray-900"
                    }`}>
                      {vehicle.insuranceExpiry}
                    </p>
                    {isDateExpired(vehicle.insuranceExpiry) && (
                      <p className="text-xs text-red-600 mt-1">Expired</p>
                    )}
                    {isDateExpiring(vehicle.insuranceExpiry) && (
                      <p className="text-xs text-yellow-600 mt-1">Expiring Soon</p>
                    )}
                  </div>
                </div>

                {/* Last Maintenance */}
                <div>
                  <p className="text-xs text-gray-500 mb-1">Last Maintenance</p>
                  <p className="font-bold text-gray-900 text-sm">{vehicle.lastMaintenance}</p>
                </div>
              </div>

              {/* Action Button */}
              <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
                <button className="w-full px-4 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors text-sm">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredVehicles.length === 0 && (
          <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
            <p className="text-gray-600">No vehicles found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyVehicleOverviewPage;
