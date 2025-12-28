import axiosInstance from "../../../core/api/axiosConfig";
import { delay, generateId } from "../../../core/api/mockData";

const USE_MOCK = true;

const onboardingService = {
  // Complete onboarding and create user account
  completeOnboarding: async (userData) => {
    if (USE_MOCK) {
      await delay(1000);

      // Simulate successful registration
      const newUser = {
        id: generateId("user"),
        ...userData,
        avatar:
          userData.profileImage ||
          `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`,
        createdAt: new Date().toISOString(),
        isOnboarded: true,
      };

      const { password, confirmPassword, ...userWithoutPassword } = newUser;
      const token = `mock-token-${newUser.id}`;

      return {
        user: userWithoutPassword,
        token,
        message: "Onboarding completed successfully",
      };
    }

    const response = await axiosInstance.post("/onboarding/complete", userData);
    return response.data;
  },

  // Validate email availability
  checkEmailAvailability: async (email) => {
    if (USE_MOCK) {
      await delay(500);

      // Mock: check if email is already used
      const existingEmails = ["test@example.com", "admin@expertdex.com"];
      const isAvailable = !existingEmails.includes(email.toLowerCase());

      return {
        available: isAvailable,
        message: isAvailable ? "Email is available" : "Email already exists",
      };
    }

    const response = await axiosInstance.post("/onboarding/check-email", {
      email,
    });
    return response.data;
  },

  // Upload profile image
  uploadProfileImage: async (imageFile) => {
    if (USE_MOCK) {
      await delay(800);

      // Mock: return a fake URL
      return {
        url: URL.createObjectURL(imageFile),
        message: "Image uploaded successfully",
      };
    }

    const formData = new FormData();
    formData.append("image", imageFile);

    const response = await axiosInstance.post(
      "/onboarding/upload-image",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  },

  // Save onboarding progress (for resuming later)
  saveProgress: async (progressData) => {
    if (USE_MOCK) {
      await delay(300);
      localStorage.setItem("onboarding_progress", JSON.stringify(progressData));
      return { message: "Progress saved" };
    }

    const response = await axiosInstance.post(
      "/onboarding/save-progress",
      progressData
    );
    return response.data;
  },

  // Load saved progress
  loadProgress: async () => {
    if (USE_MOCK) {
      await delay(300);
      const saved = localStorage.getItem("onboarding_progress");
      return saved ? JSON.parse(saved) : null;
    }

    const response = await axiosInstance.get("/onboarding/progress");
    return response.data;
  },
};

export default onboardingService;
