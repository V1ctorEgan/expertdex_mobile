export const VEHICLE_TYPES = [
  "Mini Van",
  "Standard Van",
  "Cargo Van",
  "Long Cargo Van",
  "Small Pickup",
  "Medium Pickup",
  "Large Pickup",
  "Dyna Mini",
  "Dyna Standard",
  "Dyna Heavy",
  "Flatbed Short",
  "Flatbed Standard",
  "Flatbed Long",
  "Safe-loader Standard",
  "Safe-loader Medium",
  "Safe-loader Large",
];

export const MOCK_VEHICLES = [
  { id: 1, type: "Cargo Van", plate: "LAG-456-KJ", color: "White", capacity: "2 tons", assignedDriver: "Chinedu Okoye", status: "Active", image: "/image/vanimages/Vanimage.png" },
  { id: 2, type: "Medium Pickup", plate: "ABJ-789-LM", color: "Blue", capacity: "1.5 tons", assignedDriver: "Aisha Bello", status: "In Maintenance", image: "/image/vanimages/pickuptruck.png" },
  { id: 3, type: "Dyna Standard", plate: "KAN-123-OP", color: "Red", capacity: "3 tons", assignedDriver: "Peter Nwosu", status: "Active", image: "/image/vanimages/dyna.png" },
];

export const MOCK_DRIVERS = [
  { id: 1, name: "Chinedu Okoye", phone: "+234 801 234 5678", email: "chinedu@example.com", vehicle: "Cargo Van (LAG-456-KJ)", completedJobs: 45, earnings: "₦450,000", status: "Active", image: "/image/americandriver.jpg" },
  { id: 2, name: "Aisha Bello", phone: "+234 802 345 6789", email: "aisha@example.com", vehicle: "Medium Pickup (ABJ-789-LM)", completedJobs: 32, earnings: "₦320,000", status: "Suspended", image: "/image/foureyesdriver.jpg" },
  { id: 3, name: "Peter Nwosu", phone: "+234 803 456 7890", email: "peter@example.com", vehicle: "Dyna Standard (KAN-123-OP)", completedJobs: 58, earnings: "₦580,000", status: "Active", image: "/image/femaledriver.jpg" },
];

export const MOCK_JOBS = [
  { id: 1, pickup: "123 Main St, Lagos", dropoff: "456 Market Rd, Ikeja", distance: "12 km", vehicle: "Cargo Van (LAG-456-KJ)", driver: "Chinedu Okoye", price: "₦15,000", status: "Active", estimatedTime: "45 mins" },
  { id: 2, pickup: "789 Industrial Ave, Apapa", dropoff: "321 Port Rd, Lagos", distance: "8 km", vehicle: "Dyna Standard (KAN-123-OP)", driver: "Peter Nwosu", price: "₦20,000", status: "Completed", estimatedTime: "30 mins" },
  { id: 3, pickup: "555 Business Park, Victoria Island", dropoff: "777 Warehouse St, Surulere", distance: "15 km", vehicle: "Medium Pickup (ABJ-789-LM)", driver: "Aisha Bello", price: "₦18,000", status: "Cancelled", estimatedTime: "50 mins" },
];

export const MOCK_DASHBOARD_DATA = {
  totalRevenue: "₦2,450,000",
  activeVehicles: 2,
  activeDrivers: 2,
  completedDeliveries: 135,
  pendingJobs: 3,
};

export const MOCK_CHART_DATA = {
  revenue: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    data: [300000, 450000, 380000, 520000, 480000, 320000],
  },
  deliveries: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    data: [18, 25, 22, 30, 27, 23],
  },
  fleetUtilization: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    data: [70, 85, 78, 90, 82, 75],
  },
};

export const MOCK_PAYOUTS_DATA = {
  availableBalance: "₦1,200,000",
  pendingWithdrawals: "₦300,000",
  completedWithdrawals: "₦950,000",
};

export const MOCK_COMPANY_PROFILE = {
  name: "Harborline Logistics",
  email: "admin@harborline.ng",
  phone: "+234 800 123 4567",
  address: "123 Business District, Lagos, Nigeria",
  logo: "/image/findhaul-logo.png",
};
