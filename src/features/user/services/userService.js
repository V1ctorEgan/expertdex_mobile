import api from "../../../core/api/api";
import { toast } from "react-toastify";

const userService = {
  // Get Profile
  getProfile: async () => {
    try {
      const response = await api.user.getProfile();
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch profile");
      throw error;
    }
  },

  // Update Profile
  updateProfile: async (profileData) => {
    try {
      const response = await api.user.updateProfile(profileData);
      toast.success("Profile updated successfully");
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update profile");
      throw error;
    }
  },

  // Get Booking History
  getBookingHistory: async () => {
    try {
      const response = await api.user.getBookings();
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch bookings");
      throw error;
    }
  },

  // Get Payment Methods
  getPaymentMethods: async () => {
    try {
      const response = await api.user.getPaymentMethods();
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch payment methods");
      throw error;
    }
  },

  // Add Payment Method
  addPaymentMethod: async (paymentData) => {
    try {
      const response = await api.user.addPaymentMethod(paymentData);
      toast.success("Payment method added successfully");
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to add payment method");
      throw error;
    }
  },

  // Delete Payment Method
  deletePaymentMethod: async (paymentMethodId) => {
    try {
      const response = await api.user.deletePaymentMethod(paymentMethodId);
      toast.success("Payment method deleted successfully");
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete payment method");
      throw error;
    }
  },

  // Set Default Payment Method
  setDefaultPaymentMethod: async (paymentMethodId) => {
    try {
      const response = await api.user.setDefaultPaymentMethod(paymentMethodId);
      toast.success("Default payment method updated");
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to set default payment method");
      throw error;
    }
  },

  // Get Statistics
  getStatistics: async () => {
    try {
      const response = await api.user.getStatistics();
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch statistics");
      throw error;
    }
  },

  // Update Preferences
  updatePreferences: async (preferences) => {
    try {
      const response = await api.user.updatePreferences(preferences);
      toast.success("Preferences updated successfully");
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update preferences");
      throw error;
    }
  },

  // Get Notifications
  getNotifications: async () => {
    try {
      const response = await api.user.getNotifications();
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch notifications");
      throw error;
    }
  },
};

export default userService;
