/**
 * Vehicle categories with image paths and descriptions
 * Maps vehicle types to their respective images
 */

export const VEHICLE_CATEGORIES = [
  {
    key: "vans",
    label: "Vans",
    image: "/image/vanimages/Vanimage.png",
    desc: "Small parcels & business delivery",
  },
  {
    key: "pickup",
    label: "Pickup Truck",
    image: "/image/vanimages/pickuptruck.png",
    desc: "Medium goods & furniture",
  },
  {
    key: "dyna",
    label: "Dyna Truck",
    image: "/image/vanimages/dyna.png",
    desc: "Heavy loads & construction",
  },
  {
    key: "flatbed",
    label: "Flatbed Truck",
    image: "/image/vanimages/flatbed.png",
    desc: "Oversized cargo & equipment",
  },
  {
    key: "box",
    label: "Box Truck",
    image: "/image/vanimages/box.png",
    desc: "Secure enclosed transport",
  },
  {
    key: "safe-loader",
    label: "Safe-loader Truck",
    image: "/image/vanimages/safeloader.png",
    desc: "Specialized loading equipment",
  },
];

/**
 * Get vehicle category by key
 */
export const getVehicleByKey = (key) => {
  return VEHICLE_CATEGORIES.find((v) => v.key === key);
};

/**
 * Get vehicle category by label
 */
export const getVehicleByLabel = (label) => {
  return VEHICLE_CATEGORIES.find((v) => v.label === label);
};

/**
 * Map delivery vehicle type string to vehicle image
 */
export const getVehicleImageByType = (vehicleType = "Vans") => {
  if (!vehicleType) return VEHICLE_CATEGORIES[0].image;
  const vehicle = VEHICLE_CATEGORIES.find(
    (v) => v.label.toLowerCase() === vehicleType.toLowerCase()
  );
  return vehicle ? vehicle.image : VEHICLE_CATEGORIES[0].image;
};
