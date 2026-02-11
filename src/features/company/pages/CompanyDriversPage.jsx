import React from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Users, Phone, Trash2 } from "lucide-react";
import CompanyBottomNavigation from "../components/CompanyBottomNavigation";

const CompanyDriversPage = () => {
  const navigate = useNavigate();

  const drivers = [
    { id: 1, name: "John Doe", phone: "08012345678", vehicle: "Van 001", status: "Active" },
    { id: 2, name: "Jane Smith", phone: "08087654321", vehicle: "Truck 002", status: "Active" },
    { id: 3, name: "Michael Johnson", phone: "08034567890", vehicle: "None", status: "Pending" },
    { id: 4, name: "Sarah Williams", phone: "08056789012", vehicle: "Van 002", status: "Active" },
    { id: 5, name: "David Brown", phone: "08078901234", vehicle: "None", status: "Inactive" },
    { id: 6, name: "Emma Wilson", phone: "08023456789", vehicle: "Truck 001", status: "Active" },
  ];

  return (
    <div className="min-h-screen w-screen  bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Drivers</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {/* Action Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <button
            onClick={() => navigate("/company/drivers/invite")}
            className="bg-white rounded-lg p-4 border border-gray-200 text-center hover:shadow-md transition-shadow"
          >
            <Plus size={24} className="text-blue-600 mx-auto mb-2" />
            <p className="text-xs font-bold text-gray-900">Invite Driver</p>
          </button>

          <button
            onClick={() => navigate("/company/drivers/list")}
            className="bg-white rounded-lg p-4 border border-gray-200 text-center hover:shadow-md transition-shadow"
          >
            <Users size={24} className="text-green-600 mx-auto mb-2" />
            <p className="text-xs font-bold text-gray-900">Driver List</p>
          </button>

          <button
            onClick={() => navigate("/company/drivers/remove")}
            className="bg-white rounded-lg p-4 border border-gray-200 text-center hover:shadow-md transition-shadow"
          >
            <Trash2 size={24} className="text-red-600 mx-auto mb-2" />
            <p className="text-xs font-bold text-gray-900">Remove</p>
          </button>
        </div>

        {/* Drivers List */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          {drivers.map((driver) => (
            <div key={driver.id} className="border-b border-gray-200 last:border-0 p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-bold text-gray-900">{driver.name}</h3>
                  <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                    <Phone size={12} />
                    {driver.phone}
                  </div>
                </div>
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
              <p className="text-xs text-gray-600">
                Vehicle: {driver.vehicle}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <CompanyBottomNavigation activeTab="drivers" />
    </div>
  );
};

export default CompanyDriversPage;
