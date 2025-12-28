import { useAppSelector } from "./useAppSelector";

// Auth Selectors
export const useAuth = () => {
  return useAppSelector((state) => ({
    user: state.auth.user,
    token: state.auth.token,
    isAuthenticated: state.auth.isAuthenticated,
    isLoading: state.auth.isLoading,
    error: state.auth.error,
    userType: state.auth.userType,
  }));
};

// Booking Selectors
export const useBooking = () => {
  return useAppSelector((state) => ({
    currentBooking: state.booking.currentBooking,
    bookings: state.booking.bookings,
    activeBooking: state.booking.activeBooking,
    pickupLocation: state.booking.pickupLocation,
    dropoffLocation: state.booking.dropoffLocation,
    selectedVehicle: state.booking.selectedVehicle,
    priceEstimate: state.booking.priceEstimate,
    isLoading: state.booking.isLoading,
    error: state.booking.error,
    bookingStep: state.booking.bookingStep,
  }));
};

// Provider Selectors
export const useProvider = () => {
  return useAppSelector((state) => ({
    vehicles: state.provider.vehicles,
    jobs: state.provider.jobs,
    activeJobs: state.provider.activeJobs,
    completedJobs: state.provider.completedJobs,
    earnings: state.provider.earnings,
    selectedJob: state.provider.selectedJob,
    isOnline: state.provider.isOnline,
    isLoading: state.provider.isLoading,
    error: state.provider.error,
  }));
};

// User Selectors
export const useUser = () => {
  return useAppSelector((state) => ({
    profile: state.user.profile,
    bookingHistory: state.user.bookingHistory,
    paymentMethods: state.user.paymentMethods,
    notifications: state.user.notifications,
    preferences: state.user.preferences,
    isLoading: state.user.isLoading,
    error: state.user.error,
  }));
};

// UI Selectors
export const useUI = () => {
  return useAppSelector((state) => ({
    sidebarOpen: state.ui.sidebarOpen,
    theme: state.ui.theme,
    loading: state.ui.loading,
    toasts: state.ui.toasts,
    modals: state.ui.modals,
  }));
};

// Specific selectors for common use cases
export const useCurrentUser = () => useAppSelector((state) => state.auth.user);
export const useIsAuthenticated = () =>
  useAppSelector((state) => state.auth.isAuthenticated);
export const useUserType = () => useAppSelector((state) => state.auth.userType);
export const useBookingStep = () =>
  useAppSelector((state) => state.booking.bookingStep);
export const useIsOnline = () =>
  useAppSelector((state) => state.provider.isOnline);
export const useTheme = () => useAppSelector((state) => state.ui.theme);

export const useOnboarding = () => {
  return useAppSelector((state) => ({
    step: state.onboarding.step,
    userType: state.onboarding.userType,
    formData: state.onboarding.formData,
    errors: state.onboarding.errors,
    isLoading: state.onboarding.isLoading,
    isComplete: state.onboarding.isComplete,
  }));
};
