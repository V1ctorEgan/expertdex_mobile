import api from "../../../core/api/api";
import { toast } from "react-toastify";

const authService = {
  // Register
  register: async (userData) => {
    try {
      const response = await api.auth.register({
        name: userData.name,
        email: userData.email,
        password: userData.pwd || userData.password,
        accountType: userData.accountType,
        phoneNumber: userData.phoneNumber,
      });

      const { user, token } = response.data || response;

      // Store token and user
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      toast.success("Registration successful");
      return { user, token };
    } catch (error) {
      toast.error(error?.response?.data?.message || "Registration failed");
      throw error;
    }
  },

  // Login
  login: async (credentials) => {
    try {
      const response = await api.auth.login({
        email: credentials.email,
        password: credentials.password,
      });

      const { user, token } = response.data || response;

      if (!token) {
        throw new Error("Authentication token missing in response");
      }

      // Store token and user
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      toast.success("Login successful");
      return { user, token };
    } catch (error) {
      toast.error(error?.response?.data?.message || "Login failed");
      throw error;
    }
  },

  // Get Current User
  getCurrentUser: async () => {
    try {
      // Try to get from API first
      const response = await api.auth.getCurrentUser();
      const user = response.data || response;
      localStorage.setItem("user", JSON.stringify(user));
      return user;
    } catch (error) {
      // Fallback to localStorage
      const userStr = localStorage.getItem("user");
      if (!userStr) {
        toast.error("No user found");
        throw error;
      }
      return JSON.parse(userStr);
    }
  },

  // Logout
  logout: async () => {
    try {
      await api.auth.logout();
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      toast.success("Logged out successfully");
      return { message: "Logged out successfully" };
    } catch (error) {
      // Still clear local storage even if API call fails
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      return { message: "Logged out successfully" };
    }
  },

  // Refresh Token
  refreshToken: async () => {
    try {
      const response = await api.auth.refreshToken();
      const { token } = response.data || response;
      if (token) {
        localStorage.setItem("token", token);
      }
      return response.data || response;
    } catch (error) {
      toast.error("Session expired. Please login again");
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      throw error;
    }
  },
};

export default authService;
