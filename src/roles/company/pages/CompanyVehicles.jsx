import { useState } from "react";
import { Plus, Eye, Edit, Ban, X } from "lucide-react";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { Button } from "../../../components/common/Button.jsx";
import {
  MOCK_VEHICLES,
  VEHICLE_CATEGORIES,
  VEHICLE_TYPES,
  VEHICLE_IMAGES,
} from "../../../data/company/mockData.js";

export function CompanyVehicles() {
  const [vehicles, setVehicles] = useState(MOCK_VEHICLES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [formData, setFormData] = useState({
    type: "",
    category: "",
    plate: "",
    color: "",
    // capacity: "",
    status: "Active",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newVehicle = {
      id: Date.now(),
      ...formData,
      driverName: "Unassigned",
      driverPhone: "",
      image: VEHICLE_IMAGES[formData.category] || "",
    };
    console.log("Add Vehicle:", newVehicle);
    setVehicles([...vehicles, newVehicle]);
    setFormData({
      type: "",
      category: "",
      plate: "",
      color: "",
      // capacity: "",
      status: "Active",
    });
    setIsModalOpen(false);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    const updatedVehicle = {
      ...selectedVehicle,
      ...formData,
      image: VEHICLE_IMAGES[formData.category] || selectedVehicle.image,
    };
    console.log("Update Vehicle:", updatedVehicle);
    setVehicles(
      vehicles.map((v) => (v.id === selectedVehicle.id ? updatedVehicle : v))
    );
    setIsEditModalOpen(false);
    setSelectedVehicle(null);
  };

  const handleCategoryChange = (e) => {
    const category = e.target.value;
    const firstType = VEHICLE_TYPES[category]?.[0] || "";
    setFormData({
      ...formData,
      category,
      type: firstType,
    });
  };

  const handleView = (vehicle) => {
    setSelectedVehicle(vehicle);
    setIsViewModalOpen(true);
  };

  const handleEdit = (vehicle) => {
    setSelectedVehicle(vehicle);
    setFormData({
      type: vehicle.type,
      category: vehicle.category,
      plate: vehicle.plate,
      color: vehicle.color,
      // capacity: vehicle.capacity,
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
            Vehicles
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            Manage your company vehicles
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} fullWidth={false}>
          <Plus className="h-5 w-5 mr-2" />
          Add Vehicle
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
              <div className="flex justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  Category
                </span>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {vehicle.category}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  Color
                </span>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {vehicle.color}
                </span>
              </div>
              <div className="flex justify-between">
                {/* <span className="text-sm text-[var(--color-text-secondary)]">
                  Capacity
                </span> */}
                {/* <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {vehicle.capacity}
                </span> */}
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
                <Ban className="h-4 w-4 mr-2" />
                {vehicle.status === "Active" ? "Deactivate" : "Activate"}
              </Button>
            </div>
          </SurfaceCard>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <SurfaceCard padding="p-6" className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
                Add New Vehicle
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-lg hover:bg-[var(--color-background)] transition-colors"
              >
                <X className="h-5 w-5 text-[var(--color-text-secondary)]" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Vehicle Category
                </label>
                <select
                  value={formData.category}
                  onChange={handleCategoryChange}
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                >
                  <option value="">Select category</option>
                  {VEHICLE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Vehicle Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                >
                  <option value="">Select type</option>
                  {formData.category &&
                    VEHICLE_TYPES[formData.category].map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Plate Number
                </label>
                <input
                  type="text"
                  value={formData.plate}
                  onChange={(e) =>
                    setFormData({ ...formData, plate: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Vehicle Color
                </label>
                <input
                  type="text"
                  value={formData.color}
                  onChange={(e) =>
                    setFormData({ ...formData, color: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                />
              </div>
              {/* <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Capacity
                </label>
                <input
                  type="text"
                  value={formData.capacity}
                  onChange={(e) =>
                    setFormData({ ...formData, capacity: e.target.value })
                  }
                  placeholder="e.g. 2 tons"
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                />
              </div> */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  fullWidth
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" fullWidth>
                  Add Vehicle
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
                Vehicle Details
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
                <StatusBadge status={selectedVehicle.status} />
              </div>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-[var(--color-text-secondary)]">Category</p>
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    {selectedVehicle.category}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-secondary)]">Plate Number</p>
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    {selectedVehicle.plate}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-secondary)]">Color</p>
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    {selectedVehicle.color}
                  </p>
                </div>
                <div>
                  {/* <p className="text-sm text-[var(--color-text-secondary)]">Capacity</p>
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    {selectedVehicle.capacity}
                  </p> */}
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-secondary)]">Driver</p>
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    {selectedVehicle.driverName}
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
                Edit Vehicle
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
                  Vehicle Category
                </label>
                <select
                  value={formData.category}
                  onChange={handleCategoryChange}
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                >
                  <option value="">Select category</option>
                  {VEHICLE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Vehicle Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                >
                  <option value="">Select type</option>
                  {formData.category &&
                    VEHICLE_TYPES[formData.category].map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Plate Number
                </label>
                <input
                  type="text"
                  value={formData.plate}
                  onChange={(e) =>
                    setFormData({ ...formData, plate: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Vehicle Color
                </label>
                <input
                  type="text"
                  value={formData.color}
                  onChange={(e) =>
                    setFormData({ ...formData, color: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                />
              </div>
              {/* <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Capacity
                </label>
                <input
                  type="text"
                  value={formData.capacity}
                  onChange={(e) =>
                    setFormData({ ...formData, capacity: e.target.value })
                  }
                  placeholder="e.g. 2 tons"
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                />
              </div> */}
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
