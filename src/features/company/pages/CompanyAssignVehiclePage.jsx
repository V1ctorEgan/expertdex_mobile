import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search, CheckCircle } from "lucide-react";

const CompanyAssignVehiclePage = () => {
  const navigate = useNavigate();
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [searchDriver, setSearchDriver] = useState("");
  const [searchVehicle, setSearchVehicle] = useState("");

  const drivers = [
    { id: 1, name: "John Doe", phone: "08012345678", status: "Active", assignedVehicle: null },
    { id: 2, name: "Jane Smith", phone: "08087654321", status: "Active", assignedVehicle: "Truck 002" },
    { id: 3, name: "Michael Johnson", phone: "08034567890", status: "Pending", assignedVehicle: null },
    { id: 4, name: "Sarah Williams", phone: "08056789012", status: "Active", assignedVehicle: "Van 002" },
    { id: 5, name: "David Brown", phone: "08078901234", status: "Inactive", assignedVehicle: null },
    { id: 6, name: "Emma Wilson", phone: "08023456789", status: "Active", assignedVehicle: "Truck 001" },
  ];

  const vehicles = [
    { id: 1, name: "Van 001", plate: "ABC-123", status: "Available", driver: null },
    { id: 2, name: "Van 002", plate: "DEF-456", status: "Assigned", driver: "Sarah Williams" },
    { id: 3, name: "Van 003", plate: "GHI-789", status: "Available", driver: null },
    { id: 4, name: "Truck 001", plate: "JKL-012", status: "Assigned", driver: "Emma Wilson" },
    { id: 5, name: "Truck 002", plate: "MNO-345", status: "Assigned", driver: "Jane Smith" },
    { id: 6, name: "Truck 003", plate: "PQR-678", status: "Maintenance", driver: null },
  ];

  const filteredDrivers = drivers.filter(
    (driver) =>
      driver.name.toLowerCase().includes(searchDriver.toLowerCase()) ||
      driver.phone.includes(searchDriver)
  );

  const filteredVehicles = vehicles.filter(
    (vehicle) =>
      vehicle.name.toLowerCase().includes(searchVehicle.toLowerCase()) ||
      vehicle.plate.includes(searchVehicle)
  );

  const availableVehicles = filteredVehicles.filter((v) => v.status === "Available");

  const handleAssign = () => {
    if (!selectedDriver || !selectedVehicle) {
      alert("Please select both a driver and a vehicle");
      return;
    }

    // TODO: Backend Integration
    // POST /api/company/vehicles/assign
    // {
    //   driverId: selectedDriver.id,
    //   vehicleId: selectedVehicle.id
    // }
    console.log("Assigning:", {
      driver: selectedDriver,
      vehicle: selectedVehicle,
    });

    alert(`Vehicle ${selectedVehicle.name} assigned to ${selectedDriver.name}`);
    setSelectedDriver(null);
    setSelectedVehicle(null);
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
          <h1 className="text-2xl font-bold text-gray-900">Assign Vehicle</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {/* Driver Selection */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h3 className="font-bold text-gray-900 mb-4">Select Driver</h3>

          {/* Search */}
          <div className="relative mb-4">
            <Search size={18} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              value={searchDriver}
              onChange={(e) => setSearchDriver(e.target.value)}
              placeholder="Search by name or phone..."
              className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Drivers List */}
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {filteredDrivers.map((driver) => (
              <button
                key={driver.id}
                onClick={() => setSelectedDriver(driver)}
                className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                  selectedDriver?.id === driver.id
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-gray-900">{driver.name}</p>
                    <p className="text-xs text-gray-500">{driver.phone}</p>
                    {driver.assignedVehicle && (
                      <p className="text-xs text-gray-600 mt-1">
                        Currently: {driver.assignedVehicle}
                      </p>
                    )}
                  </div>
                  {selectedDriver?.id === driver.id && (
                    <CheckCircle size={20} className="text-blue-600" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Vehicle Selection */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h3 className="font-bold text-gray-900 mb-4">Select Vehicle</h3>

          {/* Search */}
          <div className="relative mb-4">
            <Search size={18} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              value={searchVehicle}
              onChange={(e) => setSearchVehicle(e.target.value)}
              placeholder="Search by name or plate..."
              className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Vehicles List */}
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {availableVehicles.length > 0 ? (
              availableVehicles.map((vehicle) => (
                <button
                  key={vehicle.id}
                  onClick={() => setSelectedVehicle(vehicle)}
                  className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                    selectedVehicle?.id === vehicle.id
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-gray-900">{vehicle.name}</p>
                      <p className="text-xs text-gray-500">{vehicle.plate}</p>
                    </div>
                    {selectedVehicle?.id === vehicle.id && (
                      <CheckCircle size={20} className="text-blue-600" />
                    )}
                  </div>
                </button>
              ))
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">No available vehicles</p>
              </div>
            )}
          </div>
        </div>

        {/* Summary */}
        {selectedDriver && selectedVehicle && (
          <div className="bg-blue-50 rounded-lg border border-blue-200 p-6 mb-6">
            <h3 className="font-bold text-gray-900 mb-3">Assignment Summary</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Driver:</span>
                <span className="font-bold text-gray-900">{selectedDriver.name}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Phone:</span>
                <span className="font-bold text-gray-900">{selectedDriver.phone}</span>
              </div>
              <div className="border-t border-blue-200 my-2 pt-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Vehicle:</span>
                  <span className="font-bold text-gray-900">{selectedVehicle.name}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Plate:</span>
                  <span className="font-bold text-gray-900">{selectedVehicle.plate}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={() => navigate("/company/vehicles")}
            className="flex-1 border border-gray-300 text-gray-900 font-bold py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleAssign}
            disabled={!selectedDriver || !selectedVehicle}
            className={`flex-1 font-bold py-3 px-4 rounded-lg transition-colors ${
              selectedDriver && selectedVehicle
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            Assign Vehicle
          </button>
        </div>
      </div>
    </div>
  );
};

export default CompanyAssignVehiclePage;
