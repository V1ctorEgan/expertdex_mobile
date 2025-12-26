import axiosInstance from "../../../core/api/axiosConfig";
import { ENDPOINTS } from "../../../core/api/endpoints";
import {
  mockVehicles,
  mockJobs,
  mockEarnings,
  mockBookings,
  delay,
  generateId,
} from "../../../core/api/mockData";

const USE_MOCK = true;

const providerService = {
  // Get Provider Vehicles
  getVehicles: async () => {
    if (USE_MOCK) {
      await delay(600);

      // Filter vehicles for current provider
      return mockVehicles.filter((v) => v.providerId === "provider-1");
    }

    const response = await axiosInstance.get(ENDPOINTS.PROVIDER.VEHICLES);
    return response.data;
  },

  // Add Vehicle
  addVehicle: async (vehicleData) => {
    if (USE_MOCK) {
      await delay(800);

      const newVehicle = {
        id: generateId("vehicle"),
        ...vehicleData,
        providerId: "provider-1",
        isActive: true,
        createdAt: new Date().toISOString(),
      };

      mockVehicles.push(newVehicle);
      return newVehicle;
    }

    const response = await axiosInstance.post(
      ENDPOINTS.PROVIDER.ADD_VEHICLE,
      vehicleData
    );
    return response.data;
  },

  // Update Vehicle
  updateVehicle: async (vehicleId, vehicleData) => {
    if (USE_MOCK) {
      await delay(600);

      const vehicleIndex = mockVehicles.findIndex((v) => v.id === vehicleId);

      if (vehicleIndex === -1) {
        throw { response: { data: { message: "Vehicle not found" } } };
      }

      mockVehicles[vehicleIndex] = {
        ...mockVehicles[vehicleIndex],
        ...vehicleData,
        updatedAt: new Date().toISOString(),
      };

      return mockVehicles[vehicleIndex];
    }

    const response = await axiosInstance.put(
      ENDPOINTS.PROVIDER.UPDATE_VEHICLE(vehicleId),
      vehicleData
    );
    return response.data;
  },

  // Delete Vehicle
  deleteVehicle: async (vehicleId) => {
    if (USE_MOCK) {
      await delay(500);

      const vehicleIndex = mockVehicles.findIndex((v) => v.id === vehicleId);

      if (vehicleIndex === -1) {
        throw { response: { data: { message: "Vehicle not found" } } };
      }

      mockVehicles.splice(vehicleIndex, 1);
      return { message: "Vehicle deleted successfully" };
    }

    const response = await axiosInstance.delete(
      ENDPOINTS.PROVIDER.DELETE_VEHICLE(vehicleId)
    );
    return response.data;
  },

  // Get Available Jobs
  getAvailableJobs: async () => {
    if (USE_MOCK) {
      await delay(600);

      // Return jobs that match provider's vehicle types
      return mockJobs.filter((job) => job.status === "available");
    }

    const response = await axiosInstance.get(ENDPOINTS.PROVIDER.JOBS);
    return response.data;
  },

  // Accept Job
  acceptJob: async (jobId) => {
    if (USE_MOCK) {
      await delay(800);

      const jobIndex = mockJobs.findIndex((j) => j.id === jobId);

      if (jobIndex === -1) {
        throw { response: { data: { message: "Job not found" } } };
      }

      const job = mockJobs[jobIndex];

      if (job.status !== "available") {
        throw { response: { data: { message: "Job no longer available" } } };
      }

      // Update job status
      job.status = "accepted";
      job.providerId = "provider-1";
      job.acceptedAt = new Date().toISOString();

      // Update corresponding booking
      const booking = mockBookings.find((b) => b.id === jobId);
      if (booking) {
        booking.status = "in_progress";
        booking.providerId = "provider-1";
      }

      return job;
    }

    const response = await axiosInstance.post(
      ENDPOINTS.PROVIDER.ACCEPT_JOB(jobId)
    );
    return response.data;
  },

  // Complete Job
  completeJob: async (jobId) => {
    if (USE_MOCK) {
      await delay(800);

      const jobIndex = mockJobs.findIndex((j) => j.id === jobId);

      if (jobIndex === -1) {
        throw { response: { data: { message: "Job not found" } } };
      }

      const job = mockJobs[jobIndex];
      job.status = "completed";
      job.completedAt = new Date().toISOString();

      // Update corresponding booking
      const booking = mockBookings.find((b) => b.id === jobId);
      if (booking) {
        booking.status = "completed";
        booking.completedDate = new Date().toISOString();
        booking.actualPrice = booking.estimatedPrice;
        booking.paymentStatus = "paid";
      }

      // Update earnings
      mockEarnings.today += job.price;
      mockEarnings.week += job.price;
      mockEarnings.month += job.price;
      mockEarnings.total += job.price;

      return job;
    }

    const response = await axiosInstance.post(
      ENDPOINTS.PROVIDER.COMPLETE_JOB(jobId)
    );
    return response.data;
  },

  // Get Earnings
  getEarnings: async () => {
    if (USE_MOCK) {
      await delay(500);
      return mockEarnings;
    }

    const response = await axiosInstance.get(ENDPOINTS.PROVIDER.EARNINGS);
    return response.data;
  },

  // Set Online Status
  setOnlineStatus: async (isOnline) => {
    if (USE_MOCK) {
      await delay(300);
      return { isOnline, updatedAt: new Date().toISOString() };
    }

    const response = await axiosInstance.post(
      ENDPOINTS.PROVIDER.ONLINE_STATUS,
      {
        isOnline,
      }
    );
    return response.data;
  },

  // Get Active Jobs
  getActiveJobs: async () => {
    if (USE_MOCK) {
      await delay(500);

      return mockJobs.filter(
        (job) => job.providerId === "provider-1" && job.status === "accepted"
      );
    }

    const response = await axiosInstance.get(
      `${ENDPOINTS.PROVIDER.JOBS}?status=active`
    );
    return response.data;
  },

  // Get Completed Jobs
  getCompletedJobs: async () => {
    if (USE_MOCK) {
      await delay(500);

      return mockJobs.filter(
        (job) => job.providerId === "provider-1" && job.status === "completed"
      );
    }

    const response = await axiosInstance.get(
      `${ENDPOINTS.PROVIDER.JOBS}?status=completed`
    );
    return response.data;
  },
};

export default providerService;
