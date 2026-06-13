import { useState } from "react";
import { Plus, Eye, Edit, Ban, CheckCircle, Phone, X } from "lucide-react";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { Button } from "../../../components/common/Button.jsx";
import {
  MOCK_VEHICLES,
  VEHICLE_IMAGES,
  MOCK_DRIVERS,
} from "../../../data/company/mockData.js";

export function CompanyFleet() {
  const [vehicles, setVehicles] = useState(MOCK_VEHICLES);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [formData, setFormData] = useState({
    vehicleId: "",
    driverId: "",
    status: "Active",
  });

  const getVehicleById = (id) => vehicles.find((v) => v.id === id);
  const getDriverById = (id) => MOCK_DRIVERS.find((d) => d.id === id);

  const handleAssignSubmit = (e) => {
    e.preventDefault();
    const selectedVehicle = getVehicleById(parseInt(formData.vehicleId));
    const selectedDriver = getDriverById(parseInt(formData.driverId));
    const newAssignment = {
      ...selectedVehicle,
      id: Date.now(),
      driverName: selectedDriver?.name || "Unassigned",
      driverPhone: selectedDriver?.phone || "",
      status: formData.status,
    };
    console.log("Assign Vehicle:", newAssignment);
    setVehicles([...vehicles, newAssignment]);
    setFormData({
      vehicleId: "",
      driverId: "",
      status: "Active",
    });
    setIsAssignModalOpen(false);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    const selectedDriver = getDriverById(parseInt(formData.driverId));
    const selectedVehicleObj = getVehicleById(parseInt(formData.vehicleId));
    const updatedVehicle = {
      ...selectedVehicle,
      ...selectedVehicleObj,
      driverName: selectedDriver?.name || "Unassigned",
      driverPhone: selectedDriver?.phone || "",
      status: formData.status,
    };
    console.log("Update Assignment:", updatedVehicle);
    setVehicles(
      vehicles.map((v) => (v.id === selectedVehicle.id ? updatedVehicle : v))
    );
    setIsEditModalOpen(false);
    setSelectedVehicle(null);
  };

  const handleView = (vehicle) => {
    setSelectedVehicle(vehicle);
    setIsViewModalOpen(true);
  };

  const handleEdit = (vehicle) => {
    setSelectedVehicle(vehicle);
    const driverId = MOCK_DRIVERS.find((d) => d.name === vehicle.driverName)?.id || "";
    setFormData({
      vehicleId: vehicle.id.toString(),
      driverId: driverId.toString(),
      status: vehicle.status,
    });
    setIsEditModalOpen(true);
  };

  const handleToggleStatus = (vehicleId) => {
    setVehicles(
      vehicles.map((v) => {
        if (v.id === vehicleId) {
          const newStatus = v.status === "Active" ? "In Maintenance" : "Active";
          console.log("Toggle Vehicle Status:", vehicleId, newStatus);
          return { ...v, status: newStatus };
        }
        return v;
      })
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
            Fleet Management
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            Manage vehicle-driver assignments
          </p>
        </div>
        <Button onClick={() => setIsAssignModalOpen(true)} fullWidth={false}>
          <Plus className="h-5 w-5 mr-2" />
          Assign Vehicle
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {vehicles.map((vehicle) => (
          <SurfaceCard key={vehicle.id} padding="p-6">
            <div className="flex gap-4">
              <img
                src={vehicle.image}
                alt={vehicle.type}
                className="h-20 w-20 rounded-xl object-contain"
              />
              <div className="flex-1">
                <h3 className="font-bold text-[var(--color-text-primary)]">
                  {vehicle.type}
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {vehicle.plate}
                </p>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  Driver
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-[var(--color-text-primary)]">
                    {vehicle.driverName}
                  </span>
                  {vehicle.driverPhone && (
                    <a
                      href={`tel:${vehicle.driverPhone}`}
                      className="p-1 rounded-full bg-[var(--color-primary)]/10 hover:bg-[var(--color-primary)]/20"
                    >
                      <Phone className="h-4 w-4 text-[var(--color-primary)]" />
                    </a>
                  )}
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  Status
                </span>
                <StatusBadge status={vehicle.status} />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button
                variant="outline"
                fullWidth
                onClick={() => handleView(vehicle)}
              >
                <Eye className="h-4 w-4 mr-2" />
                View
              </Button>
              <Button
                variant="outline"
                fullWidth
                onClick={() => handleEdit(vehicle)}
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
              <Button
                variant={vehicle.status === "Active" ? "secondary" : "primary"}
                fullWidth
                onClick={() => handleToggleStatus(vehicle.id)}
              >
                {vehicle.status === "Active" ? (
                  <>
                    <Ban className="h-4 w-4 mr-2" />
                    Deactivate
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Activate
                  </>
                )}
              </Button>
            </div>
          </SurfaceCard>
        ))}
      </div>

      {isAssignModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <SurfaceCard padding="p-6" className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
                Assign Vehicle
              </h2>
              <button
                onClick={() => setIsAssignModalOpen(false)}
                className="p-2 rounded-lg hover:bg-[var(--color-background)] transition-colors"
              >
                <X className="h-5 w-5 text-[var(--color-text-secondary)]" />
              </button>
            </div>
            <form onSubmit={handleAssignSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Select Vehicle
                </label>
                <select
                  value={formData.vehicleId}
                  onChange={(e) =>
                    setFormData({ ...formData, vehicleId: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                >
                  <option value="">Select vehicle</option>
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.type} - {v.plate}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Select Driver
                </label>
                <select
                  value={formData.driverId}
                  onChange={(e) =>
                    setFormData({ ...formData, driverId: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                >
                  <option value="">Select driver</option>
                  {MOCK_DRIVERS.filter((d) => d.status === "Active").map((driver) => (
                    <option key={driver.id} value={driver.id}>
                      {driver.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                >
                  <option value="Active">Active</option>
                  <option value="In Maintenance">In Maintenance</option>
                </select>
              </div>
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  fullWidth
                  onClick={() => setIsAssignModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" fullWidth>
                  Assign Vehicle
                </Button>
              </div>
            </form>
          </SurfaceCard>
        </div>
      )}

      {isViewModalOpen && selectedVehicle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <SurfaceCard padding="p-6" className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
                Assignment Details
              </h2>
              <button
                onClick={() => setIsViewModalOpen(false)}
                className="p-2 rounded-lg hover:bg-[var(--color-background)] transition-colors"
              >
                <X className="h-5 w-5 text-[var(--color-text-secondary)]" />
              </button>
            </div>
            <div className="flex items-center gap-4 mb-6">
              <img
                src={selectedVehicle.image}
                alt={selectedVehicle.type}
                className="h-24 w-24 rounded-xl object-contain"
              />
              <div>
                <h3 className="font-bold text-[var(--color-text-primary)]">
                  {selectedVehicle.type}
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {selectedVehicle.plate}
                </p>
                <StatusBadge status={selectedVehicle.status} />
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-[var(--color-text-secondary)]">Driver</p>
                <div className="flex items-center gap-2 mt-1">
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    {selectedVehicle.driverName}
                  </p>
                  {selectedVehicle.driverPhone && (
                    <a
                      href={`tel:${selectedVehicle.driverPhone}`}
                      className="p-1 rounded-full bg-[var(--color-primary)]/10"
                    >
                      <Phone className="h-4 w-4 text-[var(--color-primary)]" />
                    </a>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-[var(--color-text-secondary)]">Category</p>
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    {selectedVehicle.category}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-secondary)]">Capacity</p>
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    {selectedVehicle.capacity}
                  </p>
                </div>
              </div>
            </div>
            <div className="pt-6">
              <Button
                variant="outline"
                fullWidth
                onClick={() => setIsViewModalOpen(false)}
              >
                Close
              </Button>
            </div>
          </SurfaceCard>
        </div>
      )}

      {isEditModalOpen && selectedVehicle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <SurfaceCard padding="p-6" className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
                Edit Assignment
              </h2>
              <button
                onClick={() => {
                  setIsEditModalOpen(false);
                  setSelectedVehicle(null);
                }}
                className="p-2 rounded-lg hover:bg-[var(--color-background)] transition-colors"
              >
                <X className="h-5 w-5 text-[var(--color-text-secondary)]" />
              </button>
            </div>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Select Vehicle
                </label>
                <select
                  value={formData.vehicleId}
                  onChange={(e) =>
                    setFormData({ ...formData, vehicleId: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                >
                  <option value="">Select vehicle</option>
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.type} - {v.plate}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Select Driver
                </label>
                <select
                  value={formData.driverId}
                  onChange={(e) =>
                    setFormData({ ...formData, driverId: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                >
                  <option value="">Select driver</option>
                  {MOCK_DRIVERS.filter((d) => d.status === "Active").map((driver) => (
                    <option key={driver.id} value={driver.id}>
                      {driver.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                >
                  <option value="Active">Active</option>
                  <option value="In Maintenance">In Maintenance</option>
                </select>
              </div>
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  fullWidth
                  onClick={() => {
                    setIsEditModalOpen(false);
                    setSelectedVehicle(null);
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" fullWidth>
                  Save Changes
                </Button>
              </div>
            </form>
          </SurfaceCard>
        </div>
      )}
    </div>
  );
}
