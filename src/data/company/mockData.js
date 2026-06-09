export const VEHICLE_CATEGORIES = ["Van", "Pickup", "Dyna", "Flatbed", "Safeloader"];

export const VEHICLE_TYPES = {
  Van: ["Mini Van", "Standard Van", "Cargo Van"],
  Pickup: ["Small Pickup", "Medium Pickup", "Large Pickup"],
  Dyna: ["Dyna Mini", "Dyna Standard", "Dyna Heavy"],
  Flatbed: ["Flatbed Short", "Flatbed Standard", "Flatbed Long"],
  Safeloader: ["Safeloader Standard", "Safeloader Medium", "Safeloader Large"],
};

export const VEHICLE_IMAGES = {
  "Mini Van": "https://images.unsplash.com/photo-1617806082718-739730416a4?w=400",
  "Standard Van": "https://images.unsplash.com/photo-1551836939-8c3dd91890?w=400",
  "Cargo Van": "https://images.unsplash.com/photo-1503376780353-7135072182068784?w=400",
  "Small Pickup": "https://images.unsplash.com/photo-1606246194882-82000?w=400",
  "Medium Pickup": "https://images.unsplash.com/photo-1517457373976-614f4e43a588?w=400",
  "Large Pickup": "https://images.unsplash.com/photo-1493246507139-95e78?w=400",
  "Dyna Mini": "https://images.unsplash.com/photo-1504198266227-18a477?w=400",
  "Dyna Standard": "https://images.unsplash.com/photo-1514362547809-92636?w=400",
  "Dyna Heavy": "https://images.unsplash.com/photo-1508791758563-7?w=400",
  "Flatbed Short": "https://images.unsplash.com/photo-16197678869767?w=400",
  "Flatbed Standard": "https://images.unsplash.com/photo-1580273916550?w=400",
  "Flatbed Long": "https://images.unsplash.com/photo-16188979974?w=400",
  "Safeloader Standard": "https://images.unsplash.com/photo-16263316333?w=400",
  "Safeloader Medium": "https://images.unsplash.com/photo-1503376780353-7135072182068784?w=400",
  "Safeloader Large": "https://images.unsplash.com/photo-1621058144?w=400",
};

export const MOCK_VEHICLES = [
  {
    id: 1,
    type: "Cargo Van",
    category: "Van",
    plate: "LAG-456-KJ",
    color: "White",
    capacity: "2 tons",
    driverName: "Chinedu Okoye",
    driverPhone: "+234 801 234 5678",
    status: "Active",
    image: VEHICLE_IMAGES["Cargo Van"],
  },
  {
    id: 2,
    type: "Medium Pickup",
    category: "Pickup",
    plate: "ABJ-789-LM",
    color: "Blue",
    capacity: "1.5 tons",
    driverName: "Aisha Bello",
    driverPhone: "+234 802 345 6789",
    status: "In Maintenance",
    image: VEHICLE_IMAGES["Medium Pickup"],
  },
  {
    id: 3,
    type: "Dyna Standard",
    category: "Dyna",
    plate: "KAN-123-OP",
    color: "Red",
    capacity: "3 tons",
    driverName: "Peter Nwosu",
    driverPhone: "+234 803 456 7890",
    status: "Active",
    image: VEHICLE_IMAGES["Dyna Standard"],
  },
];

export const MOCK_DRIVERS = [
  {
    id: 1,
    name: "Chinedu Okoye",
    phone: "+234 801 234 5678",
    email: "chinedu@findhaul.com",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
    vehicle: "Cargo Van (LAG-456-KJ)",
    completedTrips: 45,
    earnings: "₦450,000",
    rating: 4.8,
    status: "Active",
    currentLocation: "Lagos Island",
  },
  {
    id: 2,
    name: "Aisha Bello",
    phone: "+234 802 345 6789",
    email: "aisha@findhaul.com",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
    vehicle: "Medium Pickup (ABJ-789-LM)",
    completedTrips: 32,
    earnings: "₦320,000",
    rating: 4.6,
    status: "Suspended",
    currentLocation: "Ikeja",
  },
  {
    id: 3,
    name: "Peter Nwosu",
    phone: "+234 803 456 7890",
    email: "peter@findhaul.com",
    photo: "https://images.unsplash.com/photo-1599566150103-50?w=200",
    vehicle: "Dyna Standard (KAN-123-OP)",
    completedTrips: 58,
    earnings: "₦580,000",
    rating: 4.9,
    status: "Active",
    currentLocation: "Apapa",
  },
];

export const MOCK_DELIVERIES = [
  {
    id: 1,
    pickup: "123 Main St, Lagos",
    dropoff: "456 Market Rd, Ikeja",
    distance: "12 km",
    estimatedDuration: "45 mins",
    price: "₦15,000",
    status: "Active",
    vehicle: "Cargo Van (LAG-456-KJ)",
    driver: "Chinedu Okoye",
  },
  {
    id: 2,
    pickup: "789 Industrial Ave, Apapa",
    dropoff: "321 Port Rd, Lagos",
    distance: "8 km",
    estimatedDuration: "30 mins",
    price: "₦20,000",
    status: "Completed",
    vehicle: "Dyna Standard (KAN-123-OP)",
    driver: "Peter Nwosu",
  },
  {
    id: 3,
    pickup: "555 Business Park, Victoria Island",
    dropoff: "777 Warehouse St, Surulere",
    distance: "15 km",
    estimatedDuration: "50 mins",
    price: "₦18,000",
    status: "Pending",
    vehicle: "Medium Pickup (ABJ-789-LM)",
    driver: "Aisha Bello",
  },
];

export const MOCK_DELIVERY_TREND = [
  { day: "Mon", count: 12 },
  { day: "Tue", count: 18 },
  { day: "Wed", count: 15 },
  { day: "Thu", count: 22 },
  { day: "Fri", count: 25 },
  { day: "Sat", count: 19 },
  { day: "Sun", count: 14 },
];

export const MOCK_TRACKING_MARKERS = [
  {
    id: 1,
    driverId: 1,
    lat: 6.5244,
    lng: 3.3792,
    status: "Active",
    speed: 45,
  },
  {
    id: 2,
    driverId: 3,
    lat: 6.4550,
    lng: 3.3941,
    status: "Active",
    speed: 35,
  },
];

export const MOCK_TRANSACTIONS = [
  {
    id: 1,
    date: "2024-06-08",
    reference: "FH-PAY-001",
    driver: "Chinedu Okoye",
    amount: "₦75,000",
    status: "Completed",
  },
  {
    id: 2,
    date: "2024-06-07",
    reference: "FH-PAY-002",
    driver: "Peter Nwosu",
    amount: "₦90,000",
    status: "Pending",
  },
];

export const MOCK_COMPANY_INFO = {
  name: "Harborline Logistics",
  phone: "+234 800 123 4567",
  email: "admin@harborline.com",
  address: "123 Business District, Lagos, Nigeria",
};
