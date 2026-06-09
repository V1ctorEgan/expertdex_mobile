import { useState } from "react";
import { Plus, Eye, Edit, Ban } from "lucide-react";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { Button } from "../../../components/common/Button.jsx";
import {
  MOCK_VEHICLES,
  VEHICLE_CATEGORIES,
  VEHICLE_TYPES,
  VEHICLE_IMAGES,
} from "../../../data/company/mockData.js";

export function CompanyFleet() {
  const [vehicles, setVehicles] = useState(MOCK_VEHICLES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    type: "",
    category: "",
    plate: "",
    color: "",
    capacity: "",
    driverName: "",
    driverPhone: "",
    status: "Active",
    image: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Add Vehicle:", formData);
    const newVehicle = {
      id: Date.now(),
      ...formData,
      image: formData.image || VEHICLE_IMAGES[formData.type] || "",
    };
    setVehicles([...vehicles, newVehicle]);
    setFormData({
      type: "",
      category: "",
      plate: "",
      color: "",
      capacity: "",
      driverName: "",
      driverPhone: "",
      status: "Active",
      image: "",
    });
    setIsModalOpen(false);
  };

  const handleCategoryChange = (e) => {
    const category = e.target.value;
    const firstType = VEHICLE_TYPES[category]?.[0] || "";
    setFormData({
      ...formData,
      category,
      type: firstType,
      image: VEHICLE_IMAGES[firstType] || "",
    });
  };

  const handleTypeChange = (e) => {
    const type = e.target.value;
    setFormData({
      ...formData,
      type,
      image: VEHICLE_IMAGES[type] || "",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
            Fleet Management
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            Manage your company vehicles
          </p>
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          fullWidth={false}
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Vehicle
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
                className="h-20 w-20 rounded-xl object-cover"
              />
              <div className="flex-1">
                <h3 className="font-bold text-[var(--color-text-primary)]">
                  {vehicle.type}
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {vehicle.category}
                </p>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  Plate Number
                </span>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {vehicle.plate}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[var(--color-text-secondary)]">
                  Driver
                </span>
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {vehicle.driverName}
                </span>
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
                onClick={() => console.log("View Vehicle:", vehicle.id)}
              >
                <Eye className="h-4 w-4 mr-2" />
                View
              </Button>
              <Button
                variant="outline"
                fullWidth
                onClick={() => console.log("Edit Vehicle:", vehicle.id)}
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
              <Button
                variant="secondary"
                fullWidth
                onClick={() => console.log("Deactivate Vehicle:", vehicle.id)}
              >
                <Ban className="h-4 w-4 mr-2" />
                Deactivate
              </Button>
            </div>
          </SurfaceCard>
        ))}
      </div>

      {/* Add Vehicle Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <SurfaceCard padding="p-6" className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-6">
              Add New Vehicle
            </h2>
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
                  onChange={handleTypeChange}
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
                  Driver Name
                </label>
                <input
                  type="text"
                  value={formData.driverName}
                  onChange={(e) =>
                    setFormData({ ...formData, driverName: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Driver Phone
                </label>
                <input
                  type="tel"
                  value={formData.driverPhone}
                  onChange={(e) =>
                    setFormData({ ...formData, driverPhone: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-text-primary)]"
                  required
                />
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
                  Add Vehicle
                </Button>
              </div>
            </form>
          </SurfaceCard>
        </div>
      )}
    </div>
  );
}
