import axiosInstance from "./axiosConfig";
import { ENDPOINTS } from "./endpoints";

/**
 * Comprehensive API wrapper for all backend endpoints
 * All requests include proper error handling and response formatting
 */
const api = {
  // ==================== AUTHENTICATION ====================
  auth: {
    register: (data) => axiosInstance.post(ENDPOINTS.AUTH.REGISTER, data),
    login: (data) => axiosInstance.post(ENDPOINTS.AUTH.LOGIN, data),
    logout: () => axiosInstance.post(ENDPOINTS.AUTH.LOGOUT),
    getCurrentUser: () => axiosInstance.get(ENDPOINTS.AUTH.CURRENT_USER),
    refreshToken: () => axiosInstance.get(ENDPOINTS.AUTH.REFRESH_TOKEN),
  },

  // ==================== BOOKINGS ====================
  bookings: {
    create: (data) => axiosInstance.post(ENDPOINTS.BOOKINGS.CREATE, data),
    getAll: () => axiosInstance.get(ENDPOINTS.BOOKINGS.GET_ALL),
    getById: (id) => axiosInstance.get(ENDPOINTS.BOOKINGS.GET_BY_ID(id)),
    estimate: (data) => axiosInstance.post(ENDPOINTS.BOOKINGS.ESTIMATE, data),
    cancel: (id, data) => axiosInstance.put(ENDPOINTS.BOOKINGS.CANCEL(id), data),
    rate: (id, data) => axiosInstance.post(ENDPOINTS.BOOKINGS.RATE(id), data),
  },

  // ==================== PAYMENTS ====================
  payments: {
    initialize: (data) => 
      axiosInstance.post(ENDPOINTS.PAYMENTS.INITIALIZE, data),
    verify: (reference) => 
      axiosInstance.get(ENDPOINTS.PAYMENTS.VERIFY(reference)),
    recordCashPayment: (data) => 
      axiosInstance.post(ENDPOINTS.PAYMENTS.CASH_PAYMENT, data),
    getHistory: (params) => 
      axiosInstance.get(ENDPOINTS.PAYMENTS.HISTORY, { params }),
    requestRefund: (data) => 
      axiosInstance.post(ENDPOINTS.PAYMENTS.REQUEST_REFUND, data),
  },

  // ==================== PROVIDER/DRIVER ====================
  provider: {
    // Vehicles
    getVehicles: () => axiosInstance.get(ENDPOINTS.PROVIDER.VEHICLES),
    addVehicle: (data) => axiosInstance.post(ENDPOINTS.PROVIDER.ADD_VEHICLE, data),
    updateVehicle: (id, data) => 
      axiosInstance.put(ENDPOINTS.PROVIDER.UPDATE_VEHICLE(id), data),
    deleteVehicle: (id) => 
      axiosInstance.delete(ENDPOINTS.PROVIDER.DELETE_VEHICLE(id)),

    // Jobs
    getJobs: () => axiosInstance.get(ENDPOINTS.PROVIDER.JOBS),
    getAvailableJobs: () => 
      axiosInstance.get(ENDPOINTS.PROVIDER.GET_AVAILABLE_JOBS),
    getActiveJobs: () => 
      axiosInstance.get(ENDPOINTS.PROVIDER.GET_ACTIVE_JOBS),
    getCompletedJobs: () => 
      axiosInstance.get(ENDPOINTS.PROVIDER.GET_COMPLETED_JOBS),
    acceptJob: (id, data) => 
      axiosInstance.post(ENDPOINTS.PROVIDER.ACCEPT_JOB(id), data),
    completeJob: (id, data) => 
      axiosInstance.post(ENDPOINTS.PROVIDER.COMPLETE_JOB(id), data),

    // Status & Earnings
    setOnlineStatus: (status) => 
      axiosInstance.put(ENDPOINTS.PROVIDER.ONLINE_STATUS, { status }),
    getEarnings: (params) => 
      axiosInstance.get(ENDPOINTS.PROVIDER.EARNINGS, { params }),
  },

  // ==================== USER ====================
  user: {
    getProfile: () => axiosInstance.get(ENDPOINTS.USER.PROFILE),
    updateProfile: (data) => 
      axiosInstance.put(ENDPOINTS.USER.UPDATE_PROFILE, data),
    getBookings: (params) => 
      axiosInstance.get(ENDPOINTS.USER.BOOKING_HISTORY, { params }),
    getBookingHistory: (params) => 
      axiosInstance.get(ENDPOINTS.USER.BOOKING_HISTORY, { params }),
    getPaymentMethods: () => 
      axiosInstance.get(ENDPOINTS.USER.PAYMENT_METHODS),
    addPaymentMethod: (data) => 
      axiosInstance.post(ENDPOINTS.USER.ADD_PAYMENT_METHOD, data),
    deletePaymentMethod: (id) => 
      axiosInstance.delete(ENDPOINTS.USER.DELETE_PAYMENT_METHOD(id)),
    setDefaultPaymentMethod: (id) => 
      axiosInstance.put(ENDPOINTS.USER.SET_DEFAULT_PAYMENT(id), {}),
    getStatistics: () => 
      axiosInstance.get(ENDPOINTS.USER.STATISTICS),
    getPreferences: () => 
      axiosInstance.get(ENDPOINTS.USER.PREFERENCES),
    updatePreferences: (data) =>
      axiosInstance.put(ENDPOINTS.USER.PREFERENCES, data),
    getNotifications: () => 
      axiosInstance.get(ENDPOINTS.USER.NOTIFICATIONS),
  },

  // ==================== TRACKING ====================
  tracking: {
    getLocation: (bookingId) => 
      axiosInstance.get(ENDPOINTS.TRACKING.GET_LOCATION(bookingId)),
    getRoute: (bookingId) => 
      axiosInstance.get(ENDPOINTS.TRACKING.GET_ROUTE(bookingId)),
    getTripRoute: (bookingId) => 
      axiosInstance.get(ENDPOINTS.TRACKING.GET_ROUTE(bookingId)),
    sendMessage: (bookingId, data) => 
      axiosInstance.post(ENDPOINTS.TRACKING.SEND_MESSAGE(bookingId), data),
    callDriver: (bookingId) => 
      axiosInstance.post(ENDPOINTS.TRACKING.CALL_DRIVER(bookingId), {}),
  },

  // ==================== COMPANY ====================
  company: {
    register: (data) => axiosInstance.post(ENDPOINTS.COMPANY.REGISTER, data),
    getProfile: () => axiosInstance.get(ENDPOINTS.COMPANY.PROFILE),
    updateProfile: (data) => 
      axiosInstance.put(ENDPOINTS.COMPANY.UPDATE_PROFILE, data),
    getStats: () => axiosInstance.get(ENDPOINTS.COMPANY.STATS),
    getSettings: () => axiosInstance.get(ENDPOINTS.COMPANY.SETTINGS),
    updateSettings: (data) => 
      axiosInstance.put(ENDPOINTS.COMPANY.UPDATE_SETTINGS, data),

    // Wallet
    getWallet: () => axiosInstance.get(ENDPOINTS.COMPANY.WALLET),
    topupWallet: (data) => 
      axiosInstance.post(ENDPOINTS.COMPANY.WALLET_TOPUP, data),
    withdrawWallet: (data) => 
      axiosInstance.post(ENDPOINTS.COMPANY.WALLET_WITHDRAW, data),

    // Drivers
    drivers: {
      getAll: (params) => 
        axiosInstance.get(ENDPOINTS.COMPANY.DRIVERS, { params }),
      getById: (id) => 
        axiosInstance.get(ENDPOINTS.COMPANY.GET_DRIVER(id)),
      getProfile: (id) => 
        axiosInstance.get(ENDPOINTS.COMPANY.GET_DRIVER_PROFILE(id)),
      invite: (data) => 
        axiosInstance.post(ENDPOINTS.COMPANY.INVITE_DRIVER, data),
      assignVehicle: (id, data) => 
        axiosInstance.post(ENDPOINTS.COMPANY.ASSIGN_VEHICLE(id), data),
      remove: (id) => 
        axiosInstance.delete(ENDPOINTS.COMPANY.REMOVE_DRIVER(id)),
      
      // Driver filtering
      getByVehicleType: (vehicleType, params) => 
        axiosInstance.get(
          `/company/drivers/filter/by-vehicle-type?vehicleType=${vehicleType}`,
          { params }
        ),
      getAvailable: (params) => 
        axiosInstance.get("/company/drivers/available", { params }),
      getUnverified: (params) => 
        axiosInstance.get("/company/drivers/unverified", { params }),

      // Availability
      getAvailability: (driverId) => 
        axiosInstance.get(`/company/drivers/${driverId}/availability`),
      watchAvailability: (driverId) => 
        axiosInstance.get(`/company/drivers/${driverId}/availability/watch`),
    },

    // Vehicles
    vehicles: {
      getAll: (params) => 
        axiosInstance.get(ENDPOINTS.COMPANY.VEHICLES, { params }),
      getById: (id) => 
        axiosInstance.get(ENDPOINTS.COMPANY.GET_VEHICLE(id)),
      add: (data) => 
        axiosInstance.post(ENDPOINTS.COMPANY.ADD_VEHICLE, data),
      update: (id, data) => 
        axiosInstance.put(ENDPOINTS.COMPANY.UPDATE_VEHICLE(id), data),
      delete: (id) => 
        axiosInstance.delete(ENDPOINTS.COMPANY.DELETE_VEHICLE(id)),
      getByType: (vehicleType, params) => 
        axiosInstance.get(`/company/vehicles/filter/by-type?type=${vehicleType}`, 
          { params }),
    },

    // Jobs & Payroll
    jobs: {
      getAll: (params) => 
        axiosInstance.get(ENDPOINTS.COMPANY.JOBS, { params }),
      getById: (id) => 
        axiosInstance.get(ENDPOINTS.COMPANY.GET_JOB(id)),
      assign: (data) => 
        axiosInstance.post(`${ENDPOINTS.COMPANY.JOBS}/assign`, data),
    },
    payDriver: (data) => 
      axiosInstance.post(ENDPOINTS.COMPANY.PAY_DRIVER, data),
  },

  // ==================== DRIVER AVAILABILITY & VEHICLES ====================
  driver: {
    // Profile
    getProfile: () => axiosInstance.get("/driver/profile"),
    updateProfile: (data) => 
      axiosInstance.put("/driver/profile", data),

    // Vehicles
    getVehicles: () => axiosInstance.get("/driver/vehicles"),
    addVehicle: (data) => axiosInstance.post("/driver/vehicles", data),
    updateVehicle: (id, data) => 
      axiosInstance.put(`/driver/vehicles/${id}`, data),
    deleteVehicle: (id) => 
      axiosInstance.delete(`/driver/vehicles/${id}`),
    getVehicle: (id) => axiosInstance.get(`/driver/vehicles/${id}`),

    // Availability
    updateAvailability: (status) => 
      axiosInstance.put("/driver/availability", { status }),
    getAvailability: () => 
      axiosInstance.get("/driver/availability"),

    // Jobs
    getAvailableJobs: (params) => 
      axiosInstance.get("/driver/jobs/available", { params }),
    acceptJob: (jobId, data) => 
      axiosInstance.post(`/driver/jobs/${jobId}/accept`, data),
    getMyJobs: (params) => 
      axiosInstance.get("/driver/jobs", { params }),

    // Documents
    uploadLicense: (formData) => 
      axiosInstance.post("/driver/documents/license", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      }),
    getDocuments: () => axiosInstance.get("/driver/documents"),
  },

  // ==================== VEHICLE TYPES ====================
  vehicles: {
    getTypes: () => axiosInstance.get("/vehicle-types"),
    getTypeById: (typeId) => axiosInstance.get(`/vehicle-types/${typeId}`),
    getSubtypes: (typeId) => 
      axiosInstance.get(`/vehicle-types/${typeId}/subtypes`),
  },

  // ==================== ONBOARDING ====================
  onboarding: {
    completeDriver: (data) => 
      axiosInstance.post("/driver/onboarding/complete", data),
    completeCompany: (data) => 
      axiosInstance.post("/company/onboarding/complete", data),
    getOnboardingStatus: () => 
      axiosInstance.get("/onboarding/status"),
    uploadProfileImage: (formData) =>
      axiosInstance.post("/onboarding/upload-image", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      }),
  },
};

export default api;
