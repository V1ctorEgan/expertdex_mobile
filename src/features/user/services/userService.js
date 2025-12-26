import axiosInstance from "../../../core/api/axiosConfig";
import { ENDPOINTS } from "../../../core/api/endpoints";
import {
  mockUsers,
  mockBookings,
  delay,
  generateId,
} from "../../../core/api/mockData";

const USE_MOCK = true;

const userService = {
  // Get Profile
  getProfile: async () => {
    if (USE_MOCK) {
      await delay(500);

      const user = mockUsers.find((u) => u.id === "user-1");

      if (!user) {
        throw { response: { data: { message: "User not found" } } };
      }

      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    }

    const response = await axiosInstance.get(ENDPOINTS.USER.PROFILE);
    return response.data;
  },

  // Update Profile
  updateProfile: async (profileData) => {
    if (USE_MOCK) {
      await delay(800);

      const userIndex = mockUsers.findIndex((u) => u.id === "user-1");

      if (userIndex === -1) {
        throw { response: { data: { message: "User not found" } } };
      }

      mockUsers[userIndex] = {
        ...mockUsers[userIndex],
        ...profileData,
        updatedAt: new Date().toISOString(),
      };

      const { password, ...userWithoutPassword } = mockUsers[userIndex];
      return userWithoutPassword;
    }

    const response = await axiosInstance.put(
      ENDPOINTS.USER.UPDATE_PROFILE,
      profileData
    );
    return response.data;
  },

  // Get Booking History
  getBookingHistory: async () => {
    if (USE_MOCK) {
      await delay(600);

      const userBookings = mockBookings.filter((b) => b.userId === "user-1");

      return userBookings.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    }

    const response = await axiosInstance.get(ENDPOINTS.USER.BOOKING_HISTORY);
    return response.data;
  },

  // Get Payment Methods
  getPaymentMethods: async () => {
    if (USE_MOCK) {
      await delay(400);

      return [
        {
          id: "pm-1",
          type: "card",
          lastFour: "4242",
          brand: "Visa",
          expiryMonth: 12,
          expiryYear: 2025,
          isDefault: true,
        },
        {
          id: "pm-2",
          type: "card",
          lastFour: "5555",
          brand: "Mastercard",
          expiryMonth: 6,
          expiryYear: 2026,
          isDefault: false,
        },
      ];
    }

    const response = await axiosInstance.get(ENDPOINTS.USER.PAYMENT_METHODS);
    return response.data;
  },

  // Add Payment Method
  addPaymentMethod: async (paymentData) => {
    if (USE_MOCK) {
      await delay(800);

      const newPaymentMethod = {
        id: generateId("pm"),
        ...paymentData,
        createdAt: new Date().toISOString(),
      };

      return newPaymentMethod;
    }

    const response = await axiosInstance.post(
      ENDPOINTS.USER.ADD_PAYMENT_METHOD,
      paymentData
    );
    return response.data;
  },

  // Delete Payment Method
  deletePaymentMethod: async (paymentMethodId) => {
    if (USE_MOCK) {
      await delay(500);
      return { message: "Payment method deleted successfully" };
    }

    const response = await axiosInstance.delete(
      `/user/payment-methods/${paymentMethodId}`
    );
    return response.data;
  },

  // Set Default Payment Method
  setDefaultPaymentMethod: async (paymentMethodId) => {
    if (USE_MOCK) {
      await delay(400);
      return { message: "Default payment method updated" };
    }

    const response = await axiosInstance.put(
      `/user/payment-methods/${paymentMethodId}/default`
    );
    return response.data;
  },

  // Get Statistics
  getStatistics: async () => {
    if (USE_MOCK) {
      await delay(500);

      const userBookings = mockBookings.filter((b) => b.userId === "user-1");

      return {
        totalBookings: userBookings.length,
        completedBookings: userBookings.filter((b) => b.status === "completed")
          .length,
        cancelledBookings: userBookings.filter((b) => b.status === "cancelled")
          .length,
        inProgressBookings: userBookings.filter(
          (b) => b.status === "in_progress"
        ).length,
        totalSpent: userBookings
          .filter((b) => b.actualPrice)
          .reduce((sum, b) => sum + b.actualPrice, 0),
        averageRating: 4.8,
        savedAddresses: 3,
      };
    }

    const response = await axiosInstance.get("/user/statistics");
    return response.data;
  },

  // Update Preferences
  updatePreferences: async (preferences) => {
    if (USE_MOCK) {
      await delay(400);
      return { ...preferences, updatedAt: new Date().toISOString() };
    }

    const response = await axiosInstance.put("/user/preferences", preferences);
    return response.data;
  },

  // Get Notifications
  getNotifications: async () => {
    if (USE_MOCK) {
      await delay(500);

      return [
        {
          id: "notif-1",
          type: "booking_completed",
          title: "Booking Completed",
          message: "Your delivery to Lekki has been completed successfully",
          read: false,
          createdAt: "2024-12-20T15:45:00Z",
        },
        {
          id: "notif-2",
          type: "booking_accepted",
          title: "Booking Accepted",
          message: "Your booking request has been accepted by a provider",
          read: true,
          createdAt: "2024-12-20T14:30:00Z",
        },
        {
          id: "notif-3",
          type: "promotion",
          title: "Special Offer!",
          message: "Get 20% off on your next van booking",
          read: false,
          createdAt: "2024-12-19T10:00:00Z",
        },
      ];
    }

    const response = await axiosInstance.get("/user/notifications");
    return response.data;
  },

  // Mark Notification as Read
  markNotificationRead: async (notificationId) => {
    if (USE_MOCK) {
      await delay(300);
      return { message: "Notification marked as read" };
    }

    const response = await axiosInstance.put(
      `/user/notifications/${notificationId}/read`
    );
    return response.data;
  },

  // Clear All Notifications
  clearAllNotifications: async () => {
    if (USE_MOCK) {
      await delay(400);
      return { message: "All notifications cleared" };
    }

    const response = await axiosInstance.delete("/user/notifications");
    return response.data;
  },
};

export default userService;
