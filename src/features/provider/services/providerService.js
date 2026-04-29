import api from "../../../core/api/api";
import { toast } from "react-toastify";

const providerService = {
  // ==================== VEHICLES ====================
  
  // Get Provider Vehicles
  getVehicles: async () => {
    try {
      const response = await api.provider.getVehicles();
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch vehicles");
      throw error;
    }
  },

  // Add Vehicle
  addVehicle: async (vehicleData) => {
    try {
      const response = await api.provider.addVehicle(vehicleData);
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to add vehicle");
      throw error;
    }
  },

  // Update Vehicle
  updateVehicle: async (vehicleId, vehicleData) => {
    try {
      const response = await api.provider.updateVehicle(vehicleId, vehicleData);
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update vehicle");
      throw error;
    }
  },

  // Delete Vehicle
  deleteVehicle: async (vehicleId) => {
    try {
      const response = await api.provider.deleteVehicle(vehicleId);
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete vehicle");
      throw error;
    }
  },

  // Get Vehicle by ID
  getVehicle: async (vehicleId) => {
    try {
      const response = await api.provider.getVehicles(); // Get from list, filter by ID if needed
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch vehicle");
      throw error;
    }
  },

  // ==================== JOBS ====================

  // Get Available Jobs
  getAvailableJobs: async () => {
    try {
      const response = await api.provider.getAvailableJobs();
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch available jobs");
      throw error;
    }
  },

  // Get Active Jobs
  getActiveJobs: async () => {
    try {
      const response = await api.provider.getActiveJobs();
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch active jobs");
      throw error;
    }
  },

  // Get Completed Jobs
  getCompletedJobs: async () => {
    try {
      const response = await api.provider.getCompletedJobs();
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch completed jobs");
      throw error;
    }
  },

  // Accept Job
  acceptJob: async (jobId, vehicleData = {}) => {
    try {
      const response = await api.provider.acceptJob(jobId, vehicleData);
      toast.success("Job accepted successfully");
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to accept job");
      throw error;
    }
  },

  // Complete Job
  completeJob: async (jobId, completionData = {}) => {
    try {
      const response = await api.provider.completeJob(jobId, completionData);
      toast.success("Job completed successfully");
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to complete job");
      throw error;
    }
  },

  // ==================== STATUS & EARNINGS ====================

  // Set Online Status
  setOnlineStatus: async (status) => {
    try {
      const response = await api.provider.setOnlineStatus(status);
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update status");
      throw error;
    }
  },

  // Get Earnings
  getEarnings: async (period = null) => {
    try {
      const response = await api.provider.getEarnings({ period });
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch earnings");
      throw error;
    }
  },
};

export default providerService;
