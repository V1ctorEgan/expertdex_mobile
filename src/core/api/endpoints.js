export const ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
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

  // Provider
  PROVIDER: {
    VEHICLES: "/provider/vehicles",
    ADD_VEHICLE: "/provider/vehicles",
    UPDATE_VEHICLE: (id) => `/provider/vehicles/${id}`,
    DELETE_VEHICLE: (id) => `/provider/vehicles/${id}`,
    JOBS: "/provider/jobs",
    ACCEPT_JOB: (id) => `/provider/jobs/${id}/accept`,
    COMPLETE_JOB: (id) => `/provider/jobs/${id}/complete`,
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
  },

  // Tracking
  TRACKING: {
    GET_LOCATION: (bookingId) => `/tracking/${bookingId}`,
  },
};
