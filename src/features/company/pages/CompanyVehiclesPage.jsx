import React from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Edit2, Trash2, MapPin } from "lucide-react";
import CompanyBottomNavigation from "../components/CompanyBottomNavigation";

const CompanyVehiclesPage = () => {
  const navigate = useNavigate();

  const vehicles = [
    { id: 1, name: "Van 001", plate: "ABC-123", status: "Available", driver: null },
    { id: 2, name: "Van 002", plate: "DEF-456", status: "In Transit", driver: "John Doe" },
    { id: 3, name: "Van 003", plate: "GHI-789", status: "Available", driver: null },
    { id: 4, name: "Truck 001", plate: "JKL-012", status: "Available", driver: null },
    { id: 5, name: "Truck 002", plate: "MNO-345", status: "In Transit", driver: "Jane Smith" },
    { id: 6, name: "Truck 003", plate: "PQR-678", status: "Maintenance", driver: null },
  ];

  return (
    <div className="min-h-screen w-screen  bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Vehicles</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {/* Action Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <button
            onClick={() => navigate("/company/vehicles/add")}
            className="bg-white rounded-lg p-4 border border-gray-200 text-center hover:shadow-md transition-shadow"
          >
            <Plus size={24} className="text-blue-600 mx-auto mb-2" />
            <p className="text-xs font-bold text-gray-900">Add Vehicle</p>
          </button>

          <button
            onClick={() => navigate("/company/vehicles/assign")}
            className="bg-white rounded-lg p-4 border border-gray-200 text-center hover:shadow-md transition-shadow"
          >
            <MapPin size={24} className="text-green-600 mx-auto mb-2" />
            <p className="text-xs font-bold text-gray-900">Assign Vehicle</p>
          </button>

          <button
            onClick={() => navigate("/company/vehicles/overview")}
            className="bg-white rounded-lg p-4 border border-gray-200 text-center hover:shadow-md transition-shadow"
          >
            <Edit2 size={24} className="text-purple-600 mx-auto mb-2" />
            <p className="text-xs font-bold text-gray-900">Overview</p>
          </button>
        </div>

        {/* Vehicles List */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          {vehicles.map((vehicle) => (
            <div key={vehicle.id} className="border-b border-gray-200 last:border-0 p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-bold text-gray-900">{vehicle.name}</h3>
                  <p className="text-xs text-gray-500">{vehicle.plate}</p>
                </div>
                <span
                  className={`text-xs font-bold px-2 py-1 rounded ${
                    vehicle.status === "Available"
                      ? "bg-green-50 text-green-700"
                      : vehicle.status === "In Transit"
                      ? "bg-blue-50 text-blue-700"
                      : "bg-yellow-50 text-yellow-700"
                  }`}
                >
                  {vehicle.status}
                </span>
              </div>
              {vehicle.driver && (
                <p className="text-xs text-gray-600">Driver: {vehicle.driver}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <CompanyBottomNavigation activeTab="vehicles" />
    </div>
  );
};

export default CompanyVehiclesPage;
