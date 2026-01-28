// Mock Users

export const mockUsers = [
  {
    id: "user-1",
    email: "customer@expertdex.com",
    password: "password123",
    userType: "customer",
    firstName: "John",
    lastName: "Doe",
    phone: "+234 803 456 7890",
    avatar: "https://i.pravatar.cc/150?img=1",
    createdAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "provider-1",
    email: "provider@expertdex.com",
    password: "password123",
    userType: "provider",
    firstName: "Jane",
    lastName: "Smith",
    phone: "+234 803 456 7891",
    avatar: "https://i.pravatar.cc/150?img=5",
    companyName: "Swift Logistics",
    createdAt: "2024-01-10T10:00:00Z",
  },
];

// Mock Vehicles
export const mockVehicles = [
  {
    id: "vehicle-1",
    type: "bike",
    name: "Motorcycle",
    plateNumber: "ABC-123-XY",
    capacity: "50kg",
    image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=400",
    pricePerKm: 50,
    basePrice: 500,
    isActive: true,
    providerId: "provider-1",
  },
  {
    id: "vehicle-2",
    type: "van",
    name: "Delivery Van",
    plateNumber: "DEF-456-XY",
    capacity: "500kg",
    image: "https://images.unsplash.com/photo-1586941962765-6a77c0b6e5e2?w=400",
    pricePerKm: 150,
    basePrice: 2000,
    isActive: true,
    providerId: "provider-1",
  },
  {
    id: "vehicle-3",
    type: "pickup",
    name: "Pickup Truck",
    plateNumber: "GHI-789-XY",
    capacity: "1000kg",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400",
    pricePerKm: 200,
    basePrice: 3000,
    isActive: true,
    providerId: "provider-1",
  },
  {
    id: "vehicle-4",
    type: "truck",
    name: "Large Truck",
    plateNumber: "JKL-012-XY",
    capacity: "5000kg",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400",
    pricePerKm: 400,
    basePrice: 8000,
    isActive: true,
    providerId: "provider-1",
  },
];

// Mock Bookings
export const mockBookings = [
  {
    id: "booking-1",
    userId: "user-1",
    providerId: "provider-1",
    vehicleId: "vehicle-2",
    pickupLocation: {
      address: "15 Marina Road, Lagos Island",
      coordinates: { lat: 6.4281, lng: 3.4219 },
    },
    dropoffLocation: {
      address: "45 Admiralty Way, Lekki Phase 1",
      coordinates: { lat: 6.4474, lng: 3.47 },
    },
    distance: 12.5,
    estimatedPrice: 3875,
    actualPrice: 3875,
    status: "completed",
    paymentStatus: "paid",
    paymentMethod: "card",
    itemDescription: "Office supplies and documents",
    recipientName: "Sarah Johnson",
    recipientPhone: "+234 803 456 7892",
    scheduledDate: "2024-12-20T14:30:00Z",
    completedDate: "2024-12-20T15:45:00Z",
    rating: 5,
    review: "Excellent service! Very professional.",
    createdAt: "2024-12-20T12:00:00Z",
  },
  {
    id: "booking-2",
    userId: "user-1",
    providerId: "provider-1",
    vehicleId: "vehicle-1",
    pickupLocation: {
      address: "23 Allen Avenue, Ikeja",
      coordinates: { lat: 6.6018, lng: 3.3515 },
    },
    dropoffLocation: {
      address: "78 Opebi Road, Ikeja",
      coordinates: { lat: 6.5964, lng: 3.3515 },
    },
    distance: 3.2,
    estimatedPrice: 660,
    actualPrice: null,
    status: "in_progress",
    paymentStatus: "pending",
    paymentMethod: "cash",
    itemDescription: "Food delivery",
    recipientName: "Michael Brown",
    recipientPhone: "+234 803 456 7893",
    scheduledDate: "2024-12-26T11:00:00Z",
    completedDate: null,
    rating: null,
    review: null,
    createdAt: "2024-12-26T10:30:00Z",
  },
  {
    id: "booking-3",
    userId: "user-1",
    providerId: null,
    vehicleId: null,
    pickupLocation: {
      address: "10 Ajose Adeogun Street, Victoria Island",
      coordinates: { lat: 6.4281, lng: 3.4219 },
    },
    dropoffLocation: {
      address: "5 Adeola Odeku Street, Victoria Island",
      coordinates: { lat: 6.4304, lng: 3.4206 },
    },
    distance: 1.8,
    estimatedPrice: 1090,
    actualPrice: null,
    status: "pending",
    paymentStatus: "pending",
    paymentMethod: "card",
    itemDescription: "Electronics - Laptop",
    recipientName: "Emma Wilson",
    recipientPhone: "+234 803 456 7894",
    scheduledDate: "2024-12-26T16:00:00Z",
    completedDate: null,
    rating: null,
    review: null,
    createdAt: "2024-12-26T09:15:00Z",
  },
];

// Mock Jobs (for providers)
export const mockJobs = [
  {
    id: "booking-3",
    customerId: "user-1",
    customerName: "John Doe",
    customerPhone: "+234 803 456 7890",
    pickupLocation: {
      address: "10 Ajose Adeogun Street, Victoria Island",
      coordinates: { lat: 6.4281, lng: 3.4219 },
    },
    dropoffLocation: {
      address: "5 Adeola Odeku Street, Victoria Island",
      coordinates: { lat: 6.4304, lng: 3.4206 },
    },
    distance: 1.8,
    price: 1090,
    vehicleType: "van",
    itemDescription: "Electronics - Laptop",
    scheduledDate: "2024-12-26T16:00:00Z",
    status: "available",
    createdAt: "2024-12-26T09:15:00Z",
  },
  {
    id: "job-1",
    customerId: "user-2",
    customerName: "Alice Cooper",
    customerPhone: "+234 803 456 7895",
    pickupLocation: {
      address: "50 Awolowo Road, Ikoyi",
      coordinates: { lat: 6.4541, lng: 3.4316 },
    },
    dropoffLocation: {
      address: "100 Akin Adesola Street, Victoria Island",
      coordinates: { lat: 6.4281, lng: 3.4219 },
    },
    distance: 4.5,
    price: 2675,
    vehicleType: "van",
    itemDescription: "Furniture parts",
    scheduledDate: "2024-12-26T17:30:00Z",
    status: "available",
    createdAt: "2024-12-26T10:00:00Z",
  },
];

// Mock Earnings
export const mockEarnings = {
  today: 3875,
  week: 15400,
  month: 58200,
  total: 245600,
  transactions: [
    {
      id: "trans-1",
      bookingId: "booking-1",
      amount: 3875,
      date: "2024-12-20T15:45:00Z",
      status: "completed",
    },
    {
      id: "trans-2",
      bookingId: "booking-4",
      amount: 5200,
      date: "2024-12-19T14:30:00Z",
      status: "completed",
    },
  ],
};

// Vehicle Types Configuration
export const vehicleTypes = [
  {
    id: "bike",
    name: "Motorcycle",
    description: "Quick delivery for small items",
    capacity: "Up to 50kg",
    icon: "🏍️",
    basePrice: 500,
    pricePerKm: 50,
    estimatedTime: "Fast",
  },
  {
    id: "van",
    name: "Van",
    description: "Perfect for medium-sized deliveries",
    capacity: "Up to 500kg",
    icon: "🚐",
    basePrice: 2000,
    pricePerKm: 150,
    estimatedTime: "Moderate",
  },
  {
    id: "pickup",
    name: "Pickup Truck",
    description: "Ideal for bulky items",
    capacity: "Up to 1000kg",
    icon: "🛻",
    basePrice: 3000,
    pricePerKm: 200,
    estimatedTime: "Moderate",
  },
  {
    id: "truck",
    name: "Large Truck",
    description: "For heavy and bulk deliveries",
    capacity: "Up to 5000kg",
    icon: "🚚",
    basePrice: 8000,
    pricePerKm: 400,
    estimatedTime: "Standard",
  },
];

// Helper function to simulate API delay
export const delay = (ms = 1000) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// Helper to generate unique IDs
export const generateId = (prefix = "id") =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// ... (previous mock data)

// Location helpers
export const calculateDistance = (lat1, lng1, lat2, lng2) => {
  const R = 6371; // Radius of Earth in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Status helpers
export const bookingStatuses = {
  PENDING: "pending",
  ACCEPTED: "accepted",
  IN_PROGRESS: "in_progress",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
};

export const paymentStatuses = {
  PENDING: "pending",
  PAID: "paid",
  FAILED: "failed",
  REFUNDED: "refunded",
};

// Date helpers
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// Price helpers
export const formatPrice = (amount, currency = "NGN") => {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
  }).format(amount);
};

// Mock Popular Locations (for autocomplete)
export const popularLocations = [
  {
    id: "loc-1",
    name: "Marina Road, Lagos Island",
    address: "15 Marina Road, Lagos Island",
    coordinates: { lat: 6.4281, lng: 3.4219 },
  },
  {
    id: "loc-2",
    name: "Admiralty Way, Lekki",
    address: "45 Admiralty Way, Lekki Phase 1",
    coordinates: { lat: 6.4474, lng: 3.47 },
  },
  {
    id: "loc-3",
    name: "Allen Avenue, Ikeja",
    address: "23 Allen Avenue, Ikeja",
    coordinates: { lat: 6.6018, lng: 3.3515 },
  },
  {
    id: "loc-4",
    name: "Victoria Island",
    address: "10 Ajose Adeogun Street, Victoria Island",
    coordinates: { lat: 6.4281, lng: 3.4219 },
  },
  {
    id: "loc-5",
    name: "Ikoyi",
    address: "50 Awolowo Road, Ikoyi",
    coordinates: { lat: 6.4541, lng: 3.4316 },
  },
];

// Mock Reviews/Ratings
export const mockReviews = [
  {
    id: "review-1",
    bookingId: "booking-1",
    userId: "user-1",
    userName: "John Doe",
    rating: 5,
    comment:
      "Excellent service! Driver was professional and delivery was on time.",
    createdAt: "2024-12-20T16:00:00Z",
  },
  {
    id: "review-2",
    bookingId: "booking-4",
    userId: "user-1",
    userName: "John Doe",
    rating: 4,
    comment: "Good service, slight delay but overall satisfied.",
    createdAt: "2024-12-19T15:00:00Z",
  },
];

// Mock Saved Addresses
export const mockSavedAddresses = [
  {
    id: "addr-1",
    userId: "user-1",
    label: "Home",
    address: "15 Marina Road, Lagos Island",
    coordinates: { lat: 6.4281, lng: 3.4219 },
    isDefault: true,
  },
  {
    id: "addr-2",
    userId: "user-1",
    label: "Office",
    address: "45 Admiralty Way, Lekki Phase 1",
    coordinates: { lat: 6.4474, lng: 3.47 },
    isDefault: false,
  },
  {
    id: "addr-3",
    userId: "user-1",
    label: "Warehouse",
    address: "23 Allen Avenue, Ikeja",
    coordinates: { lat: 6.6018, lng: 3.3515 },
    isDefault: false,
  },
];

// Notification types
export const notificationTypes = {
  BOOKING_CREATED: "booking_created",
  BOOKING_ACCEPTED: "booking_accepted",
  BOOKING_IN_PROGRESS: "booking_in_progress",
  BOOKING_COMPLETED: "booking_completed",
  BOOKING_CANCELLED: "booking_cancelled",
  PAYMENT_RECEIVED: "payment_received",
  PROMOTION: "promotion",
  SYSTEM: "system",
};

// Add to existing mockData.js file

// Mock Popular/Recent Locations
export const mockRecentLocations = [
  {
    id: 1,
    name: "Market Square Shop",
    address: "Onitsha, Rivers State",
    coordinates: { lat: 6.1667, lng: 6.7833 },
    type: "recent",
  },
  {
    id: 2,
    name: "Main Market",
    address: "Port Harcourt, Rivers State",
    coordinates: { lat: 4.8156, lng: 7.0498 },
    type: "recent",
  },
  {
    id: 3,
    name: "Aba Road Junction",
    address: "Port Harcourt, Rivers State",
    coordinates: { lat: 4.8242, lng: 7.0335 },
    type: "saved",
  },
  {
    id: 4,
    name: "Ikwerre Road",
    address: "Port Harcourt, Rivers State",
    coordinates: { lat: 4.8281, lng: 7.0219 },
    type: "recent",
  },
  {
    id: 5,
    name: "Rumuola Junction",
    address: "Port Harcourt, Rivers State",
    coordinates: { lat: 4.8456, lng: 6.9968 },
    type: "saved",
  },
];

// Mock All Available Locations (for search)
export const mockAllLocations = [
  {
    id: 1,
    name: "Market Square Shop",
    address: "Onitsha, Rivers State",
    coordinates: { lat: 6.1667, lng: 6.7833 },
  },
  {
    id: 2,
    name: "Main Market",
    address: "Port Harcourt, Rivers State",
    coordinates: { lat: 4.8156, lng: 7.0498 },
  },
  {
    id: 3,
    name: "Aba Road Junction",
    address: "Port Harcourt, Rivers State",
    coordinates: { lat: 4.8242, lng: 7.0335 },
  },
  {
    id: 4,
    name: "Ikwerre Road",
    address: "Port Harcourt, Rivers State",
    coordinates: { lat: 4.8281, lng: 7.0219 },
  },
  {
    id: 5,
    name: "Rumuola Junction",
    address: "Port Harcourt, Rivers State",
    coordinates: { lat: 4.8456, lng: 6.9968 },
  },
  {
    id: 6,
    name: "Trans-Amadi",
    address: "Port Harcourt, Rivers State",
    coordinates: { lat: 4.7833, lng: 7.0167 },
  },
  {
    id: 7,
    name: "GRA Phase 2",
    address: "Port Harcourt, Rivers State",
    coordinates: { lat: 4.8156, lng: 7.0498 },
  },
  {
    id: 8,
    name: "Mile 1 Market",
    address: "Port Harcourt, Rivers State",
    coordinates: { lat: 4.7711, lng: 7.0141 },
  },
  {
    id: 9,
    name: "Eleme Junction",
    address: "Port Harcourt, Rivers State",
    coordinates: { lat: 4.7667, lng: 7.1167 },
  },
  {
    id: 10,
    name: "Choba",
    address: "Port Harcourt, Rivers State",
    coordinates: { lat: 4.8992, lng: 6.9172 },
  },
  {
    id: 11,
    name: "Alakahia",
    address: "Port Harcourt, Rivers State",
    coordinates: { lat: 4.9, lng: 6.9167 },
  },
  {
    id: 12,
    name: "Woji",
    address: "Port Harcourt, Rivers State",
    coordinates: { lat: 4.8333, lng: 7.05 },
  },
  {
    id: 13,
    name: "Elelenwo",
    address: "Port Harcourt, Rivers State",
    coordinates: { lat: 4.8667, lng: 7.05 },
  },
  {
    id: 14,
    name: "Oyigbo",
    address: "Rivers State",
    coordinates: { lat: 4.8833, lng: 7.1333 },
  },
  {
    id: 15,
    name: "Eliozu",
    address: "Port Harcourt, Rivers State",
    coordinates: { lat: 4.85, lng: 7.0333 },
  },
];

// Vehicle types with detailed info
export const mockVehicleTypes = [
  {
    id: "bike",
    name: "Bike",
    icon: "🏍️",
    capacity: "50kg",
    description: "Quick delivery for small items",
    basePrice: 500,
    pricePerKm: 50,
    estimatedTime: "15-20 mins",
    features: ["Fast delivery", "Small packages", "Documents"],
  },
  {
    id: "van-small",
    name: "Van",
    icon: "🚐",
    capacity: "500kg",
    description: "Perfect for medium-sized deliveries",
    basePrice: 2000,
    pricePerKm: 150,
    estimatedTime: "30-45 mins",
    features: ["Medium loads", "Furniture parts", "Bulk items"],
  },
  {
    id: "truck",
    name: "Truck",
    icon: "🚚",
    capacity: "1000kg",
    description: "For heavy and bulk deliveries",
    basePrice: 3000,
    pricePerKm: 200,
    estimatedTime: "45-60 mins",
    features: ["Heavy items", "Bulk delivery", "Construction materials"],
  },
  {
    id: "van",
    name: "Van",
    icon: "🚚",
    capacity: "1000kg",
    description: "For heavy and bulk deliveries",
    basePrice: 3000,
    pricePerKm: 200,
    estimatedTime: "45-60 mins",
    features: ["Heavy items", "Bulk delivery", "Construction materials"],
  },
];
// Extended vehicle types with variants
export const mockVehicleVariants = {
  bike: [
    { id: "bike-standard", name: "Standard Bike", weight: "5kg", price: 500 },
    {
      id: "bike-express",
      name: "Express Bike",
      weight: "5kg",
      price: 700,
      recommended: true,
    },
  ],
  van: [
    { id: "van-mini", name: "Mini Van", weight: "1-2 kg", price: 40 },
    {
      id: "van-standard",
      name: "Standard Van",
      weight: "5-10 kg",
      price: 80,
      recommended: true,
    },
    { id: "van-cargo", name: "Cargo Van", weight: "15-25 kg", price: 80 },
    {
      id: "van-long-cargo",
      name: "Long Cargo Van",
      weight: "25-40 kg",
      price: 100,
    },
  ],
  truck: [
    { id: "truck-small", name: "Small Truck", weight: "100kg", price: 3000 },
    {
      id: "truck-medium",
      name: "Medium Truck",
      weight: "500kg",
      price: 5000,
      recommended: true,
    },
    { id: "truck-large", name: "Large Truck", weight: "1000kg", price: 8000 },
  ],
};
