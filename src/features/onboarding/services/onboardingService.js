import api from "../../../core/api/api";
import { toast } from "react-toastify";

const onboardingService = {
  // Complete onboarding for different roles
  completeOnboarding: async (userData) => {
    try {
      // userData should include at least { role, commonFields, roleSpecificFields }
      if (userData.role === "driver") {
        const response = await api.onboarding.completeDriver(userData);
        toast.success("Driver onboarding completed successfully");
        return response.data;
      } else if (userData.role === "company") {
        const response = await api.onboarding.completeCompany(userData);
        toast.success("Company onboarding completed successfully");
        return response.data;
      }
      // For regular users nothing extra is required beyond registration
      return { success: true };
    } catch (error) {
      toast.error(error?.response?.data?.message || "Onboarding failed");
      throw error;
    }
  },

  checkEmailAvailability: async (email) => {
    try {
      // Backend endpoint not specified; leave as no-op or implement later
      // Could call /auth/check-email or similar
      return { available: true };
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to check email");
      throw error;
    }
  },

  uploadProfileImage: async (imageFile) => {
    try {
      const form = new FormData();
      form.append('image', imageFile);
      const response = await api.onboarding.uploadProfileImage(form);
      toast.success("Profile image uploaded successfully");
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to upload image");
      throw error;
    }
  },

  saveProgress: async (progressData) => {
    try {
      // Persist to localStorage
      localStorage.setItem('onboardingProgress', JSON.stringify(progressData));
      return { success: true };
    } catch (error) {
      toast.error(error?.message || "Failed to save progress");
      throw error;
    }
  },

  loadProgress: async () => {
    try {
      const data = localStorage.getItem('onboardingProgress');
      return data ? JSON.parse(data) : null;
    } catch (error) {
      toast.error(error?.message || "Failed to load progress");
      throw error;
    }
  },
};

export default onboardingService;
