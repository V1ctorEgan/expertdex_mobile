import api from "../../../core/api/api";
import { toast } from "react-toastify";

const bookingService = {
  // Create Booking
  createBooking: async (bookingData) => {
    try {
      const response = await api.bookings.create(bookingData);
      toast.success("Booking created successfully");
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Booking creation failed");
      throw error;
    }
  },

  // Get User Bookings
  getUserBookings: async () => {
    try {
      const response = await api.bookings.getAll();
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch bookings");
      throw error;
    }
  },

  // Get Booking By ID
  getBookingById: async (bookingId) => {
    try {
      const response = await api.bookings.getById(bookingId);
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch booking");
      throw error;
    }
  },

  // Estimate Price
  estimatePrice: async (estimateData) => {
    try {
      const response = await api.bookings.estimate(estimateData);
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to estimate price");
      throw error;
    }
  },

  // Cancel Booking
  cancelBooking: async (bookingId) => {
    try {
      const response = await api.bookings.cancel(bookingId);
      toast.success("Booking cancelled successfully");
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to cancel booking");
      throw error;
    }
  },

  // Rate Booking
  rateBooking: async (bookingId, ratingData) => {
    try {
      const response = await api.bookings.rate(bookingId, ratingData);
      toast.success("Booking rated successfully");
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to rate booking");
      throw error;
    }
  },

  // Get Vehicle Types
  getVehicleTypes: async () => {
    try {
      const response = await api.vehicles.getTypes();
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch vehicle types");
      throw error;
    }
  },
};

export default bookingService;
