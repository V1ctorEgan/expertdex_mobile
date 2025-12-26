import axiosInstance from "../../../core/api/axiosConfig";
import { ENDPOINTS } from "../../../core/api/endpoints";
import { mockUsers, delay, generateId } from "../../../core/api/mockData";

const USE_MOCK = true; // Set to false when backend is ready

const authService = {
  // Login
  login: async (credentials) => {
    if (USE_MOCK) {
      await delay(800);

      const user = mockUsers.find(
        (u) =>
          u.email === credentials.email && u.password === credentials.password
      );

      if (!user) {
        throw { response: { data: { message: "Invalid email or password" } } };
      }

      const { password, ...userWithoutPassword } = user;
      const token = `mock-token-${user.id}`;

      return {
        user: userWithoutPassword,
        token,
      };
    }

    const response = await axiosInstance.post(
      ENDPOINTS.AUTH.LOGIN,
      credentials
    );
    return response.data;
  },

  // Register
  register: async (userData) => {
    if (USE_MOCK) {
      await delay(1000);

      // Check if email already exists
      const existingUser = mockUsers.find((u) => u.email === userData.email);
      if (existingUser) {
        throw { response: { data: { message: "Email already registered" } } };
      }

      const newUser = {
        id: generateId("user"),
        ...userData,
        avatar: `https://i.pravatar.cc/150?img=${Math.floor(
          Math.random() * 70
        )}`,
        createdAt: new Date().toISOString(),
      };

      mockUsers.push(newUser);

      const { password, ...userWithoutPassword } = newUser;
      const token = `mock-token-${newUser.id}`;

      return {
        user: userWithoutPassword,
        token,
      };
    }

    const response = await axiosInstance.post(
      ENDPOINTS.AUTH.REGISTER,
      userData
    );
    return response.data;
  },

  // Get Current User
  getCurrentUser: async () => {
    if (USE_MOCK) {
      await delay(500);

      const token = localStorage.getItem("token");
      if (!token) {
        throw { response: { data: { message: "No token found" } } };
      }

      // Extract user ID from mock token
      const userId = token.replace("mock-token-", "");
      const user = mockUsers.find((u) => u.id === userId);

      if (!user) {
        throw { response: { data: { message: "User not found" } } };
      }

      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    }

    const response = await axiosInstance.get(ENDPOINTS.AUTH.CURRENT_USER);
    return response.data;
  },

  // Logout
  logout: async () => {
    if (USE_MOCK) {
      await delay(300);
      return { message: "Logged out successfully" };
    }

    const response = await axiosInstance.post(ENDPOINTS.AUTH.LOGOUT);
    return response.data;
  },

  // Refresh Token
  refreshToken: async () => {
    if (USE_MOCK) {
      await delay(300);
      const token = localStorage.getItem("token");
      return { token };
    }

    const response = await axiosInstance.post(ENDPOINTS.AUTH.REFRESH_TOKEN);
    return response.data;
  },
};

export default authService;
