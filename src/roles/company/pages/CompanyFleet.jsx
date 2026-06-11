import { useState } from "react";
import { Plus, Eye, Edit, Ban, CheckCircle, Phone } from "lucide-react";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { Button } from "../../../components/common/Button.jsx";
import {
  MOCK_VEHICLES,
  VEHICLE_CATEGORIES,
  VEHICLE_TYPES,
  VEHICLE_IMAGES,
  MOCK_DRIVERS,
} from "../../../data/company/mockData.js";

export function CompanyFleet() {
  const [vehicles, setVehicles] = useState(MOCK_VEHICLES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [formData, setFormData] = useState({
    type: "",
    category: "",
    plate: "",
    color: "",
    capacity: "",
    driverId: "",
    status: "Active",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedDriver = MOCK_DRIVERS.find((d) => d.id === parseInt(formData.driverId));
    const newVehicle = {
      id: Date.now(),
      ...formData,
      driverName: selectedDriver?.name || "",
      driverPhone: selectedDriver?.phone || "",
      image: VEHICLE_IMAGES[formData.category] || "",
    };
    console.log("Assign Vehicle:", newVehicle);
    setVehicles([...vehicles, newVehicle]);
    setFormData({
      type: "",
      category: "",
      plate: "",
      color: "",
      capacity: "",
      driverId: "",
      status: "Active",
    });
    setIsModalOpen(false);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    const selectedDriver = MOCK_DRIVERS.find((d) => d.id === parseInt(formData.driverId));
    const updatedVehicle = {
      ...editingVehicle,
      ...formData,
      driverName: selectedDriver?.name || "",
      driverPhone: selectedDriver?.phone || "",
    };
    console.log("Update Vehicle:", updatedVehicle);
    setVehicles(
      vehicles.map((v) => (v.id === editingVehicle.id ? updatedVehicle : v))
    );
    setIsEditModalOpen(false);
    setEditingVehicle(null);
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

  const handleEdit = (vehicle) => {
    setEditingVehicle(vehicle);
    const driverId = MOCK_DRIVERS.find((d) => d.name === vehicle.driverName)?.id || "";
    setFormData({
      type: vehicle.type,
      category: vehicle.category,
      plate: vehicle.plate,
      color: vehicle.color,
      capacity: vehicle.capacity,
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
        <Button onClick={() => setIsModalOpen(true)} fullWidth={false}>
          <Plus className="h-5 w-5 mr-2" />
          Assign Vehicle
        </Button>
      </div>

      {/* Vehicle Cards */}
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

              {/* make sure that the view button is working and delete the text after you have fixed this issues  */}
              <Button
                variant="outline"
                fullWidth
                onClick={() => console.log("View Vehicle:", vehicle.id)}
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

      {/* Assign Vehicle Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <SurfaceCard padding="p-6" className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-6">
              Assign Vehicle
            </h2>

            {/* i want the form to have the dropdown list of the vehicle the company has saved in the db or in the vehicle section and the same as the driver .  */}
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
              <div>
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
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Assign Driver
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
                  Assign Vehicle
                </Button>
              </div>
            </form>
          </SurfaceCard>
        </div>
      )}

      {/* Edit Vehicle Modal */}
      {isEditModalOpen && editingVehicle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <SurfaceCard padding="p-6" className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-6">
              Edit Vehicle
            </h2>

            {/* the edit button have the dropdown list of the driver and the dropdown of the vehicle and make sure the admin knows that the driver or the vehicle has been assigned and fix this after you have fixed it  */}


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
              <div>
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
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Assign Driver
                </label>
                <select
                  value={formData.driverId}
                  onChange={(e) =>
                    setFormData({ ...formData, driverId: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                >
                  <option value="">Select driver</option>
                  {MOCK_DRIVERS.filter((d) => d.status === "Active").map((driver) => (
                    <option key={driver.id} value={driver.id}>
                      {driver.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  fullWidth
                  onClick={() => {
                    setIsEditModalOpen(false);
                    setEditingVehicle(null);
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
