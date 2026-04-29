/**
 * Vehicle Types Constants
 * Defines all vehicle categories and their specifications
 */

export const VEHICLE_TYPES = {
  VAN: 'van',
  PICKUP: 'pickup',
  DYNA: 'dyna',
  FLATBED: 'flatbed',
};

export const VEHICLE_CATEGORIES = [
  {
    id: VEHICLE_TYPES.VAN,
    name: 'Vans',
    icon: '🚐',
    description: 'Small to medium parcels',
    subtypes: [
      {
        id: 'mini_van',
        name: 'Mini Van',
        capacity: '≤ 1 ton',
        description: 'Small parcels, food delivery',
      },
      {
        id: 'standard_van',
        name: 'Standard Van',
        capacity: '1–1.5 tons',
        description: 'Small business deliveries',
      },
      {
        id: 'cargo_van',
        name: 'Cargo Van',
        capacity: '1.5–2 tons',
        description: 'Appliances, boxed goods',
      },
    ],
  },
  {
    id: VEHICLE_TYPES.PICKUP,
    name: 'Pickup Truck',
    icon: '🚚',
    description: 'Flexible cargo solutions',
    subtypes: [
      {
        id: 'small_pickup',
        name: 'Small Pickup',
        capacity: '1–2 tons',
        description: 'Light goods',
      },
      {
        id: 'medium_pickup',
        name: 'Medium Pickup',
        capacity: '2–3 tons',
        description: 'Furniture',
      },
      {
        id: 'large_pickup',
        name: 'Large Pickup',
        capacity: '3–4 tons',
        description: 'Heavy goods',
      },
    ],
  },
  {
    id: VEHICLE_TYPES.DYNA,
    name: 'Dyna Truck',
    icon: '🚛',
    description: 'Heavy-duty hauling',
    subtypes: [
      {
        id: 'dyna_mini',
        name: 'Dyna Mini',
        capacity: '3-5 tons',
        description: 'City hauling',
      },
      {
        id: 'dyna_standard',
        name: 'Dyna Standard',
        capacity: '5-7 tons',
        description: 'Medium loads',
      },
    ],
  },
  {
    id: VEHICLE_TYPES.FLATBED,
    name: 'Flatbed Truck',
    icon: '📦',
    description: 'Large items and relocations',
    subtypes: [
      {
        id: 'box_small',
        name: 'Box Small',
        capacity: '3 tons',
        description: 'Office moves',
      },
      {
        id: 'box_medium',
        name: 'Box Medium',
        capacity: '5 tons',
        description: 'Warehouse runs',
      },
      {
        id: 'box_large',
        name: 'Box Large',
        capacity: '10 tons',
        description: 'Large relocations',
      },
    ],
  },
];

/**
 * Get vehicle category by ID
 */
export const getVehicleCategory = (typeId) => {
  return VEHICLE_CATEGORIES.find((cat) => cat.id === typeId);
};

/**
 * Get vehicle subtype by ID
 */
export const getVehicleSubtype = (typeId, subtypeId) => {
  const category = getVehicleCategory(typeId);
  return category?.subtypes.find((sub) => sub.id === subtypeId);
};

/**
 * Get all subtypes for a vehicle type
 */
export const getVehicleSubtypes = (typeId) => {
  const category = getVehicleCategory(typeId);
  return category?.subtypes || [];
};

/**
 * Get all vehicle type IDs
 */
export const getAllVehicleTypeIds = () => {
  return VEHICLE_CATEGORIES.map((cat) => cat.id);
};

export default VEHICLE_CATEGORIES;
