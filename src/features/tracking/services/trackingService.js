import api from "../../../core/api/api";
import { toast } from "react-toastify";

const trackingService = {
  // Get Real-time Location
  getLocation: async (bookingId) => {
    try {
      const response = await api.tracking.getLocation(bookingId);
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to get tracking location");
      throw error;
    }
  },

  // Get Trip Route
  getTripRoute: async (bookingId) => {
    try {
      const response = await api.tracking.getTripRoute(bookingId);
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to get tracking route");
      throw error;
    }
  },

  // Send Message to Driver
  sendMessageToDriver: async (bookingId, message) => {
    try {
      const response = await api.tracking.sendMessage(bookingId, { message });
      toast.success("Message sent successfully");
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to send message");
      throw error;
    }
  },

  // Call Driver
  callDriver: async (bookingId) => {
    try {
      const response = await api.tracking.callDriver(bookingId);
      toast.success("Driver call initiated");
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to call driver");
      throw error;
    }
  },
};

export default trackingService;
