import { useState } from "react";
import { motion } from "framer-motion";
import { PrimaryButton } from "../../../components/ui/PrimaryButton.jsx";
import { Input } from "../../../components/common/Input.jsx";
import { getVehicleImageByType } from "../../../constants/vehicleData.js";

/**
 * DriverVehicleManagementPage — Manage vehicle details.
 */
export function DriverVehicleManagementPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [vehicle, setVehicle] = useState({
    category: "Mini Van",
    subtype: "Standard",
    color: "White",
    plateNumber: "ABC-123-XY",
    image: null,
  });

  const [editForm, setEditForm] = useState(vehicle);

  const categories = ["Mini Van", "Standard Van", "Cargo Van", "Pickup Truck", "Box Truck"];
  const subtypes = {
    "Mini Van": ["Compact", "Standard", "Deluxe"],
    "Standard Van": ["6-Seater", "8-Seater", "12-Seater"],
    "Cargo Van": ["Refrigerated", "Standard", "Open Bed"],
    "Pickup Truck": ["Single Cab", "Double Cab", "Crew Cab"],
    "Box Truck": ["10ft", "14ft", "18ft"],
  };

  const colors = ["White", "Black", "Silver", "Blue", "Red", "Green", "Yellow", "Orange"];

  const handleSave = () => {
    setVehicle(editForm);
    setIsEditing(false);
    console.log("Vehicle updated:", editForm);
  };

  return (
    <div className="min-h-screen bg-white px-4 py-6">
      <div className="mx-auto max-w-md space-y-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h1 className="text-2xl font-bold text-(--color-text-primary)">Vehicle Management</h1>
          <p className="text-sm text-(--color-text-secondary)">Update your vehicle details</p>
        </motion.div>

        {!isEditing ? (
          // View Mode
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="space-y-3"
          >
            {/* Vehicle Image Placeholder */}
            <div className="rounded-2xl border border-(--color-border) bg-slate-100 h-48 flex items-center justify-center overflow-hidden">
              <img 
                src={getVehicleImageByType(vehicle.category)} 
                alt={vehicle.category} 
                className="w-full h-full object-cover" 
              />
            </div>

            {/* Vehicle Details */}
            {[
              { label: "Category", value: vehicle.category },
              { label: "Subtype", value: vehicle.subtype },
              { label: "Color", value: vehicle.color },
              { label: "Plate Number", value: vehicle.plateNumber },
            ].map((field) => (
              <div
                key={field.label}
                className="rounded-2xl border border-(--color-border) bg-white p-4"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-(--color-text-secondary)">
                  {field.label}
                </p>
                <p className="mt-2 text-sm font-semibold text-(--color-text-primary)">
                  {field.value}
                </p>
              </div>
            ))}

            <PrimaryButton
              type="button"
              className="w-full rounded-3xl"
              onClick={() => {
                setEditForm(vehicle);
                setIsEditing(true);
              }}
            >
              Edit Vehicle
            </PrimaryButton>
          </motion.div>
        ) : (
          // Edit Mode
          <motion.form
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            onSubmit={(e) => {
              e.preventDefault();
              handleSave();
            }}
            className="space-y-4"
          >
            {/* Category Select */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-(--color-text-primary)">
                Vehicle Category
              </label>
              <select
                value={editForm.category}
                onChange={(e) => {
                  setEditForm((prev) => ({
                    ...prev,
                    category: e.target.value,
                    subtype: subtypes[e.target.value]?.[0] || "",
                  }));
                }}
                className="w-full rounded-lg border border-(--color-border) bg-white px-4 py-2.5 text-sm font-semibold text-(--color-text-primary) transition hover:border-(--color-primary) focus:border-(--color-primary) focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Subtype Select */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-(--color-text-primary)">
                Subtype
              </label>
              <select
                value={editForm.subtype}
                onChange={(e) =>
                  setEditForm((prev) => ({ ...prev, subtype: e.target.value }))
                }
                className="w-full rounded-lg border border-(--color-border) bg-white px-4 py-2.5 text-sm font-semibold text-(--color-text-primary) transition hover:border-(--color-primary) focus:border-(--color-primary) focus:outline-none"
              >
                {(subtypes[editForm.category] || []).map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>

            {/* Color Select */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-(--color-text-primary)">
                Color
              </label>
              <select
                value={editForm.color}
                onChange={(e) =>
                  setEditForm((prev) => ({ ...prev, color: e.target.value }))
                }
                className="w-full rounded-lg border border-(--color-border) bg-white px-4 py-2.5 text-sm font-semibold text-(--color-text-primary) transition hover:border-(--color-primary) focus:border-(--color-primary) focus:outline-none"
              >
                {colors.map((color) => (
                  <option key={color} value={color}>
                    {color}
                  </option>
                ))}
              </select>
            </div>

            {/* Plate Number Input */}
            <Input
              label="Plate Number"
              value={editForm.plateNumber}
              onChange={(e) =>
                setEditForm((prev) => ({ ...prev, plateNumber: e.target.value }))
              }
              placeholder="ABC-123-XY"
            />

            {/* Buttons */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="flex-1 rounded-3xl border border-(--color-border) bg-white px-4 py-3 text-sm font-semibold text-(--color-text-primary) transition hover:bg-(--color-background)"
              >
                Cancel
              </button>
              <PrimaryButton
                type="submit"
                className="flex-1 rounded-3xl"
              >
                Save Changes
              </PrimaryButton>
            </div>
          </motion.form>
        )}
      </div>
    </div>
  );
}
