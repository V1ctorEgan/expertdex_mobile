export const ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: "/auth",
    REGISTER: "/register",
    LOGOUT: "/auth/logout",
    CURRENT_USER: "/auth/me",
    REFRESH_TOKEN: "/auth/refresh",
  },

  // Bookings
  BOOKINGS: {
    CREATE: "/bookings",
    GET_ALL: "/bookings",
    GET_BY_ID: (id) => `/bookings/${id}`,
    ESTIMATE: "/bookings/estimate",
    CANCEL: (id) => `/bookings/${id}/cancel`,
    RATE: (id) => `/bookings/${id}/rate`,
  },

  // Payments
  PAYMENTS: {
    INITIALIZE: "/payments/initialize",
    VERIFY: (reference) => `/payments/verify/${reference}`,
    CASH_PAYMENT: "/payments/cash",
    HISTORY: "/payments/history",
    REQUEST_REFUND: "/payments/refund",
  },

  // Provider/Driver
  PROVIDER: {
    // Vehicles
    VEHICLES: "/provider/vehicles",
    ADD_VEHICLE: "/provider/vehicles",
    UPDATE_VEHICLE: (id) => `/provider/vehicles/${id}`,
    DELETE_VEHICLE: (id) => `/provider/vehicles/${id}`,
    GET_VEHICLE: (id) => `/provider/vehicles/${id}`,

    // Jobs
    JOBS: "/provider/jobs",
    GET_AVAILABLE_JOBS: "/provider/jobs?status=available",
    ACCEPT_JOB: (id) => `/provider/jobs/${id}/accept`,
    COMPLETE_JOB: (id) => `/provider/jobs/${id}/complete`,
    GET_ACTIVE_JOBS: "/provider/jobs?status=active",
    GET_COMPLETED_JOBS: "/provider/jobs?status=completed",

    // Status & Earnings
    EARNINGS: "/provider/earnings",
    ONLINE_STATUS: "/provider/status",
  },

  // User
  USER: {
    PROFILE: "/user/profile",
    UPDATE_PROFILE: "/user/profile",
    BOOKING_HISTORY: "/user/bookings",
    PAYMENT_METHODS: "/user/payment-methods",
    ADD_PAYMENT_METHOD: "/user/payment-methods",
    DELETE_PAYMENT_METHOD: (id) => `/user/payment-methods/${id}`,
    SET_DEFAULT_PAYMENT: (id) => `/user/payment-methods/${id}/default`,
    STATISTICS: "/user/statistics",
    PREFERENCES: "/user/preferences",
    NOTIFICATIONS: "/user/notifications",
  },

  // Tracking
  TRACKING: {
    GET_LOCATION: (bookingId) => `/tracking/${bookingId}`,
    GET_ROUTE: (bookingId) => `/tracking/${bookingId}/route`,
    SEND_MESSAGE: (bookingId) => `/tracking/${bookingId}/message`,
    CALL_DRIVER: (bookingId) => `/tracking/${bookingId}/call`,
  },

  // Company
  COMPANY: {
    // Company Profile
    REGISTER: "/company/register",
    PROFILE: "/company/profile",
    UPDATE_PROFILE: "/company/profile",
    STATS: "/company/stats",
    SETTINGS: "/company/settings",
    UPDATE_SETTINGS: "/company/settings",

    // Wallet
    WALLET: "/company/wallet",
    WALLET_TOPUP: "/company/wallet/topup",
    WALLET_WITHDRAW: "/company/wallet/withdraw",

    // Drivers
    DRIVERS: "/company/drivers",
    GET_DRIVER: (id) => `/company/drivers/${id}`,
    GET_DRIVER_PROFILE: (id) => `/company/drivers/${id}/profile`,
    INVITE_DRIVER: "/company/drivers/invite",
    ASSIGN_VEHICLE: (id) => `/company/drivers/${id}/assign-vehicle`,
    REMOVE_DRIVER: (id) => `/company/drivers/${id}`,
    GET_DRIVER_AVAILABILITY: (id) => `/company/drivers/${id}/availability`,

    // Vehicles
    VEHICLES: "/company/vehicles",
    GET_VEHICLE: (id) => `/company/vehicles/${id}`,
    ADD_VEHICLE: "/company/vehicles",
    UPDATE_VEHICLE: (id) => `/company/vehicles/${id}`,
    DELETE_VEHICLE: (id) => `/company/vehicles/${id}`,

    // Jobs & Payroll
    JOBS: "/company/jobs",
    GET_JOB: (id) => `/company/jobs/${id}`,
    ASSIGN_JOB: "/company/jobs/assign",
    PAY_DRIVER: "/company/pay-driver",
  },

  // Driver
  DRIVER: {
    // Profile
    PROFILE: "/driver/profile",
    UPDATE_PROFILE: "/driver/profile",

    // Vehicles
    VEHICLES: "/driver/vehicles",
    ADD_VEHICLE: "/driver/vehicles",
    UPDATE_VEHICLE: (id) => `/driver/vehicles/${id}`,
    DELETE_VEHICLE: (id) => `/driver/vehicles/${id}`,
    GET_VEHICLE: (id) => `/driver/vehicles/${id}`,

    // Availability
    AVAILABILITY: "/driver/availability",
    UPDATE_AVAILABILITY: "/driver/availability",

    // Jobs
    JOBS: "/driver/jobs",
    AVAILABLE_JOBS: "/driver/jobs/available",
    ACCEPT_JOB: (id) => `/driver/jobs/${id}/accept`,

    // Documents
    DOCUMENTS: "/driver/documents",
    UPLOAD_LICENSE: "/driver/documents/license",

    // Onboarding
    ONBOARDING_COMPLETE: "/driver/onboarding/complete",
  },

  // Vehicle Types
  VEHICLE_TYPES: {
    GET_ALL: "/vehicle-types",
    GET_BY_ID: (id) => `/vehicle-types/${id}`,
    GET_SUBTYPES: (id) => `/vehicle-types/${id}/subtypes`,
  },

  // Onboarding
  ONBOARDING: {
    STATUS: "/onboarding/status",
    COMPLETE_DRIVER: "/driver/onboarding/complete",
    COMPLETE_COMPANY: "/company/onboarding/complete",
  },
};

