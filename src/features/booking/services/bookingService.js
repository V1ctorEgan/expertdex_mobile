import axiosInstance from "../../../core/api/axiosConfig";
import { ENDPOINTS } from "../../../core/api/endpoints";
import {
  mockBookings,
  vehicleTypes,
  delay,
  generateId,
} from "../../../core/api/mockData";

const USE_MOCK = true;

const bookingService = {
  // Create Booking
  createBooking: async (bookingData) => {
    if (USE_MOCK) {
      await delay(1000);

      const newBooking = {
        id: generateId("booking"),
        userId: "user-1", // Current user
        providerId: null,
        vehicleId: null,
        ...bookingData,
        status: "pending",
        paymentStatus: "pending",
        actualPrice: null,
        completedDate: null,
        rating: null,
        review: null,
        createdAt: new Date().toISOString(),
      };

      mockBookings.unshift(newBooking);
      return newBooking;
    }

    const response = await axiosInstance.post(
      ENDPOINTS.BOOKINGS.CREATE,
      bookingData
    );
    return response.data;
  },

  // Get User Bookings
  getUserBookings: async () => {
    if (USE_MOCK) {
      await delay(600);

      // Filter bookings for current user
      const userBookings = mockBookings.filter((b) => b.userId === "user-1");

      // Sort by date (newest first)
      return userBookings.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    }

    const response = await axiosInstance.get(ENDPOINTS.BOOKINGS.GET_ALL);
    return response.data;
  },

  // Get Booking By ID
  getBookingById: async (bookingId) => {
    if (USE_MOCK) {
      await delay(400);

      const booking = mockBookings.find((b) => b.id === bookingId);

      if (!booking) {
        throw { response: { data: { message: "Booking not found" } } };
      }

      return booking;
    }

    const response = await axiosInstance.get(
      ENDPOINTS.BOOKINGS.GET_BY_ID(bookingId)
    );
    return response.data;
  },

  // Estimate Price
  estimatePrice: async (estimateData) => {
    if (USE_MOCK) {
      await delay(500);

      const { distance, vehicleType } = estimateData;

      const vehicle = vehicleTypes.find((v) => v.id === vehicleType);

      if (!vehicle) {
        throw { response: { data: { message: "Invalid vehicle type" } } };
      }

      const basePrice = vehicle.basePrice;
      const distancePrice = distance * vehicle.pricePerKm;
      const estimatedPrice = Math.round(basePrice + distancePrice);

      // Calculate estimated time (assuming 30km/h average speed)
      const estimatedMinutes = Math.round((distance / 30) * 60);

      return {
        estimatedPrice,
        basePrice,
        distancePrice,
        distance,
        vehicleType: vehicle.name,
        estimatedTime: `${estimatedMinutes} mins`,
        breakdown: {
          basePrice: `₦${basePrice.toLocaleString()}`,
          distanceCharge: `₦${distancePrice.toLocaleString()}`,
          total: `₦${estimatedPrice.toLocaleString()}`,
        },
      };
    }

    const response = await axiosInstance.post(
      ENDPOINTS.BOOKINGS.ESTIMATE,
      estimateData
    );
    return response.data;
  },

  // Cancel Booking
  cancelBooking: async (bookingId) => {
    if (USE_MOCK) {
      await delay(600);

      const booking = mockBookings.find((b) => b.id === bookingId);

      if (!booking) {
        throw { response: { data: { message: "Booking not found" } } };
      }

      if (booking.status === "completed") {
        throw {
          response: { data: { message: "Cannot cancel completed booking" } },
        };
      }

      booking.status = "cancelled";
      booking.cancelledAt = new Date().toISOString();

      return booking;
    }

    const response = await axiosInstance.put(
      ENDPOINTS.BOOKINGS.CANCEL(bookingId)
    );
    return response.data;
  },

  // Rate Booking
  rateBooking: async (bookingId, ratingData) => {
    if (USE_MOCK) {
      await delay(500);

      const booking = mockBookings.find((b) => b.id === bookingId);

      if (!booking) {
        throw { response: { data: { message: "Booking not found" } } };
      }

      booking.rating = ratingData.rating;
      booking.review = ratingData.review;

      return booking;
    }

    const response = await axiosInstance.post(
      ENDPOINTS.BOOKINGS.RATE(bookingId),
      ratingData
    );
    return response.data;
  },

  // Get Vehicle Types
  getVehicleTypes: async () => {
    if (USE_MOCK) {
      await delay(300);
      return vehicleTypes;
    }

    const response = await axiosInstance.get("/vehicles/types");
    return response.data;
  },
};

export default bookingService;
