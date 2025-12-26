import axiosInstance from "../../../core/api/axiosConfig";
import { delay, generateId } from "../../../core/api/mockData";

const USE_MOCK = true;

const paymentService = {
  // Initialize Payment
  initializePayment: async (paymentData) => {
    if (USE_MOCK) {
      await delay(800);

      return {
        paymentId: generateId("pay"),
        reference: `REF-${Date.now()}`,
        authorizationUrl: "#", // Mock URL
        accessCode: `ACC-${Date.now()}`,
        amount: paymentData.amount,
        currency: "NGN",
        status: "pending",
      };
    }

    const response = await axiosInstance.post(
      "/payments/initialize",
      paymentData
    );
    return response.data;
  },

  // Verify Payment
  verifyPayment: async (reference) => {
    if (USE_MOCK) {
      await delay(1000);

      return {
        reference,
        status: "success",
        amount: 3875,
        currency: "NGN",
        paidAt: new Date().toISOString(),
        channel: "card",
      };
    }

    const response = await axiosInstance.get(`/payments/verify/${reference}`);
    return response.data;
  },

  // Get Payment History
  getPaymentHistory: async () => {
    if (USE_MOCK) {
      await delay(600);

      return [
        {
          id: "pay-1",
          bookingId: "booking-1",
          amount: 3875,
          currency: "NGN",
          status: "success",
          method: "card",
          reference: "REF-1703088945000",
          paidAt: "2024-12-20T15:45:00Z",
        },
        {
          id: "pay-2",
          bookingId: "booking-4",
          amount: 5200,
          currency: "NGN",
          status: "success",
          method: "transfer",
          reference: "REF-1702997400000",
          paidAt: "2024-12-19T14:30:00Z",
        },
      ];
    }

    const response = await axiosInstance.get("/payments/history");
    return response.data;
  },

  // Process Cash Payment
  processCashPayment: async (bookingId) => {
    if (USE_MOCK) {
      await delay(500);

      return {
        bookingId,
        paymentMethod: "cash",
        status: "completed",
        processedAt: new Date().toISOString(),
      };
    }

    const response = await axiosInstance.post("/payments/cash", { bookingId });
    return response.data;
  },

  // Request Refund
  requestRefund: async (paymentId, reason) => {
    if (USE_MOCK) {
      await delay(800);

      return {
        refundId: generateId("refund"),
        paymentId,
        status: "processing",
        reason,
        requestedAt: new Date().toISOString(),
        estimatedCompletionDate: new Date(
          Date.now() + 7 * 24 * 60 * 60 * 1000
        ).toISOString(),
      };
    }

    const response = await axiosInstance.post("/payments/refund", {
      paymentId,
      reason,
    });
    return response.data;
  },
};

export default paymentService;
