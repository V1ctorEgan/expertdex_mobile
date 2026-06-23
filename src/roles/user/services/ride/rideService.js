/**
 * Ride state helpers — localStorage today, swap for API calls when backend is ready.
 */

const KEYS = {
  justPaid: "findhaul:just-paid",
  activeRide: "findhaul:active-ride",
  paymentAmount: "findhaul:payment-amount",
};

export const RIDE_STATES = {
  IDLE: "idle",
  SEARCHING: "searching",
  DRIVER_FOUND: "driverFound",
  IN_PROGRESS: "inProgress",
  AWAITING_CONFIRMATION: "awaitingConfirmation",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
};

export const MOCK_DRIVER = {
  id: "drv-001",
  name: "Chidi Okeke",
  rating: "4.9",
  trips: "234",
  vehicle: "Toyota Hilux",
  plate: "ABC 123DE",
  eta: "5 mins",
  distance: "1.2 km",
  phone: "+2348012345678",
  location: { lat: 4.8196, lng: 7.0458 },
};

const DEFAULT_CANCEL_FEE = 2500;

function safeParse(raw) {
  try {
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/** Mark that payment just succeeded — consumed on dashboard mount. */
export function markJustPaid(amount = "60,000") {
  localStorage.setItem(KEYS.justPaid, "true");
  localStorage.setItem(KEYS.paymentAmount, amount);
}

/** Returns true once, then clears the flag. */
export function consumeJustPaid() {
  const flag = localStorage.getItem(KEYS.justPaid);
  if (flag === "true") {
    localStorage.removeItem(KEYS.justPaid);
    return true;
  }
  return false;
}

export function getPaymentAmount() {
  return localStorage.getItem(KEYS.paymentAmount) || "60,000";
}

export function saveActiveRide(ride) {
  localStorage.setItem(KEYS.activeRide, JSON.stringify(ride));
}

export function getActiveRide() {
  return safeParse(localStorage.getItem(KEYS.activeRide));
}

export function clearActiveRide() {
  localStorage.removeItem(KEYS.activeRide);
}

/** Build ride payload from stored booking data. */
export function createRideFromBooking() {
  const pickup = localStorage.getItem("findhaul:pickup-location") || "";
  const dropoff = localStorage.getItem("findhaul:dropoff-location") || "";
  const pickupCoords = safeParse(localStorage.getItem("findhaul:user-coords"));
  const dropoffCoords = safeParse(localStorage.getItem("findhaul:dropoff-coords"));
  const vehicle = safeParse(localStorage.getItem("findhaul:selected-vehicle"));
  const amount = getPaymentAmount();

  return {
    id: `job-${Date.now()}`,
    state: RIDE_STATES.SEARCHING,
    pickup,
    dropoff,
    pickupCoords,
    dropoffCoords,
    vehicle: vehicle?.name || vehicle?.category || "Pickup Truck",
    amount,
    driver: null,
    driverDistanceKm: 0,
    createdAt: new Date().toISOString(),
  };
}

/** Simulates backend driver matching. Replace with WebSocket / polling later. */
export function mockSearchDriver(delayMs = 4000) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ ...MOCK_DRIVER }), delayMs);
  });
}

/** Simulates driver travelling toward pickup — used for cancel-fee logic. */
export function mockDriverEnRoute(ride, onProgress) {
  let km = 0;
  const interval = setInterval(() => {
    km = Math.min(km + 0.3, 1.2);
    onProgress?.(km);
    if (km >= 1.2) clearInterval(interval);
  }, 2000);
  return () => clearInterval(interval);
}

export function getCancelFee(driverDistanceKm) {
  if (driverDistanceKm <= 0) return 0;
  if (driverDistanceKm < 0.5) return 1000;
  if (driverDistanceKm < 1) return DEFAULT_CANCEL_FEE;
  return 3500;
}

/** Backend hook: POST /rides/:id/cancel */
export function mockCancelRide(ride, acceptFee) {
  console.log("🚫 Ride cancelled", { rideId: ride?.id, acceptFee, fee: getCancelFee(ride?.driverDistanceKm ?? 0) });
  clearActiveRide();
  return { success: true };
}

/** Backend hook: POST /rides/:id/confirm-completion */
export function mockConfirmJobDone(ride) {
  console.log("✅ Job confirmed — payment released to driver", { rideId: ride?.id, amount: ride?.amount });
  clearActiveRide();
  return { success: true, message: "Payment released to driver" };
}

/** Backend hook: POST /rides/:id/dispute */
export function mockDisputeJob(ride) {
  console.log("⚠️ Job disputed — support notified", { rideId: ride?.id });
  return { success: true, message: "Support team will review your report" };
}
