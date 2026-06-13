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
  DELIVERY: "/user/delivery",
  DELIVERY_UPCOMING: (id) => `/user/delivery/upcoming/${id}`,
  DELIVERY_PAST: (id) => `/user/delivery/past/${id}`,
  PAYMENTS: "/user/payments",
  PAYMENT_DETAILS: (transactionId) => `/user/payments/${transactionId}`,
  PROFILE: "/user/profile",
  PROFILE_EDIT: "/user/profile/edit",
  PROFILE_PERSONAL: "/user/profile/personal-info",
  PROFILE_SECURITY: "/user/profile/login-security",
  PROFILE_DELETE: "/user/profile/delete-account",
  PROFILE_ACCOUNT_DELETED: "/user/profile/account-deleted",
    LOGIN: "/login",
};

/**
 * Reserved for upcoming driver experience (routes not wired yet).
 */
export const DRIVER_ROUTE_PREFIX = "/driver";

export const DRIVER_ROUTE_PATHS = {
  REGISTER_PERSONAL: "/driver/register/personal",
  REGISTER_VEHICLE: "/driver/register/vehicle",
  REGISTER_DOCUMENTS: "/driver/register/documents",
  OTP_VERIFICATION: "/driver/otp",
  AUTH_PROCESSING: "/driver/auth-processing",
  DASHBOARD: "/driver/dashboard",
  ACTIVITY: "/driver/activity",
  ACTIVITY_ACTIVE: "/driver/activity/active",
  ACTIVITY_COMPLETED: "/driver/activity/completed",
  ACTIVITY_DETAILS: (id) => `/driver/activity/${id}`,
  EARNINGS: "/driver/earnings",
  WALLET: "/driver/wallet",
  VEHICLE_MANAGEMENT: "/driver/vehicle",
  PROFILE: "/driver/profile",
};

/**
 * Reserved for upcoming company experience (routes not wired yet).
 */
export const COMPANY_ROUTE_PREFIX = "/company";

export const COMPANY_ROUTE_PATHS = {
  AUTH: "/company/auth",
  REGISTER: "/company/register",
  OTP: "/company/otp",
  DASHBOARD: "/company/dashboard",
  VEHICLES: "/company/vehicles",
  FLEET: "/company/fleet",
  DRIVERS: "/company/drivers",
  DRIVER_DETAILS: (id) => `/company/drivers/${id}`,
  PAY_DRIVER: (id) => `/company/drivers/${id}/pay`,
  PAY_DRIVER_LIST: "/company/pay-driver",
  TRACKING: "/company/tracking",
  DELIVERIES: "/company/deliveries",
  DELIVERY_DETAILS: (id) => `/company/deliveries/${id}`,
  PAYMENTS: "/company/payments",
  REPORTS: "/company/reports",
  SETTINGS: "/company/settings",
};
