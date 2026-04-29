import api from "../../../core/api/api";
import { toast } from "react-toastify";

const paymentService = {
  // Initialize Payment
  initializePayment: async (paymentData) => {
    try {
      const response = await api.payments.initialize(paymentData);
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to initialize payment");
      throw error;
    }
  },

  // Verify Payment
  verifyPayment: async (reference) => {
    try {
      const response = await api.payments.verify(reference);
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to verify payment");
      throw error;
    }
  },

  // Get Payment History
  getPaymentHistory: async () => {
    try {
      const response = await api.payments.getHistory();
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch payment history");
      throw error;
    }
  },

  // Process Cash Payment
  processCashPayment: async (bookingId) => {
    try {
      const response = await api.payments.recordCashPayment({ bookingId });
      toast.success("Cash payment recorded successfully");
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to process cash payment");
      throw error;
    }
  },

  // Request Refund
  requestRefund: async (paymentId, reason) => {
    try {
      const response = await api.payments.requestRefund({ paymentId, reason });
      toast.success("Refund requested successfully");
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to request refund");
      throw error;
    }
  },
};

export default paymentService;
