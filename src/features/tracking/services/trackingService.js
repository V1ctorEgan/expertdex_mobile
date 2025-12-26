import axiosInstance from "../../../core/api/axiosConfig";
import { ENDPOINTS } from "../../../core/api/endpoints";
import { delay } from "../../../core/api/mockData";
const USE_MOCK = true;

const trackingService = {
  // Get Real-time Location
  getLocation: async (bookingId) => {
    if (USE_MOCK) {
      await delay(500);

      // Simulate driver location moving
      const baseLocation = { lat: 6.4281, lng: 3.4219 };
      const randomOffset = () => (Math.random() - 0.5) * 0.01;

      return {
        bookingId,
        driverLocation: {
          lat: baseLocation.lat + randomOffset(),
          lng: baseLocation.lng + randomOffset(),
        },
        driverName: "Emmanuel Okafor",
        driverPhone: "+234 803 456 7896",
        vehicleNumber: "DEF-456-XY",
        vehicleType: "van",
        estimatedArrival: "15 mins",
        status: "on_the_way",
        lastUpdated: new Date().toISOString(),
      };
    }

    const response = await axiosInstance.get(
      ENDPOINTS.TRACKING.GET_LOCATION(bookingId)
    );
    return response.data;
  },

  // Get Trip Route
  getTripRoute: async (bookingId) => {
    if (USE_MOCK) {
      await delay(400);

      // Simulate route coordinates
      return {
        bookingId,
        route: [
          { lat: 6.4281, lng: 3.4219 },
          { lat: 6.435, lng: 3.43 },
          { lat: 6.44, lng: 3.445 },
          { lat: 6.4474, lng: 3.47 },
        ],
        distance: 12.5,
        duration: 25,
      };
    }

    const response = await axiosInstance.get(`/tracking/${bookingId}/route`);
    return response.data;
  },

  // Send Message to Driver
  sendMessageToDriver: async (bookingId, message) => {
    if (USE_MOCK) {
      await delay(500);

      return {
        bookingId,
        message,
        sentAt: new Date().toISOString(),
        status: "delivered",
      };
    }

    const response = await axiosInstance.post(
      `/tracking/${bookingId}/message`,
      { message }
    );
    return response.data;
  },

  // Call Driver
  callDriver: async (bookingId) => {
    if (USE_MOCK) {
      await delay(300);

      return {
        bookingId,
        driverPhone: "+234 803 456 7896",
        callInitiated: true,
      };
    }

    const response = await axiosInstance.post(`/tracking/${bookingId}/call`);
    return response.data;
  },
};

export default trackingService;
