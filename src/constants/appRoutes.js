/**
 * Central route paths. User flows are namespaced for future driver/company parity.
 */
export const USER_ROUTE_PATHS = {
  SPLASH: "/",
  AUTH: "/user/auth",
  AUTH_ROLE: (role) => `/auth/${role}`,
  ONBOARDING: "/user/onboarding",
  OTP_VERIFICATION: "/user/otp-verification",
  OTP_SUCCESS: "/user/otp-success",
  DASHBOARD: "/user/dashboard",
  VEHICLE_SELECTION: "/user/vehicle-selection",
  REQUEST_TRUCK: "/user/request-truck",
  requestDetails: (requestId) => `/user/requests/${requestId}`,
  tracking: (shipmentId = "active") => `/user/tracking/${shipmentId}`,
  HISTORY: "/user/history",
  historyDetails: (shipmentId) => `/user/history/${shipmentId}`,
  PAYMENTS: "/user/payments",
  PAYMENT_DETAILS: (transactionId) => `/user/payments/${transactionId}`,
  PROFILE: "/user/profile",
  PROFILE_EDIT: "/user/profile/edit",
};

/**
 * Reserved for upcoming driver experience (routes not wired yet).
 */
export const DRIVER_ROUTE_PREFIX = "/driver";

/**
 * Reserved for upcoming company experience (routes not wired yet).
 */
export const COMPANY_ROUTE_PREFIX = "/company";
