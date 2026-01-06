import axiosInstance from "../../../core/api/axiosConfig";
import { ENDPOINTS } from "../../../core/api/endpoints";
import { mockUsers, delay, generateId } from "../../../core/api/mockData";

const USE_MOCK = false; // Changed to false to use real backend

const authService = {
  // Register
  register: async (userData) => {
    if (USE_MOCK) {
      await delay(1000);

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

      const { password, pwd, ...userWithoutPassword } = newUser;
      const token = `mock-token-${newUser.id}`;

      return {
        user: userWithoutPassword,
        token,
      };
    }

    // Real API call
    try {
      const response = await fetch(
        "https://main-expertdex.onrender.com/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: userData.name,
            email: userData.email,
            pwd: userData.pwd,
            accountType: userData.accountType,
            phoneNumber: userData.phoneNumber,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      // Create user object from response
      const user = {
        id: generateId("user"),
        name: userData.name,
        email: userData.email,
        phoneNumber: userData.phoneNumber,
        accountType: userData.accountType,
        userType:
          userData.accountType === "individual" ? "user" : userData.accountType,
        avatar: `https://i.pravatar.cc/150?img=${Math.floor(
          Math.random() * 70
        )}`,
        createdAt: new Date().toISOString(),
      };

      // Generate a mock token (you'll replace this with real token from backend later)
      const token = `token-${user.id}`;

      // Store token
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      return {
        user,
        token,
        message: data.success,
      };
    } catch (error) {
      throw {
        response: {
          data: {
            message: error.message || "Registration failed. Please try again.",
          },
        },
      };
    }
  },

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

    // For now, keep using mock for login until backend has login endpoint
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
  },

  // Get Current User
  getCurrentUser: async () => {
    if (USE_MOCK) {
      await delay(500);

      const token = localStorage.getItem("token");
      if (!token) {
        throw { response: { data: { message: "No token found" } } };
      }

      const userId = token.replace("mock-token-", "");
      const user = mockUsers.find((u) => u.id === userId);

      if (!user) {
        throw { response: { data: { message: "User not found" } } };
      }

      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    }

    // Get user from localStorage for now
    const userStr = localStorage.getItem("user");
    if (!userStr) {
      throw { response: { data: { message: "No user found" } } };
    }

    return JSON.parse(userStr);
  },

  // Logout
  logout: async () => {
    await delay(300);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    return { message: "Logged out successfully" };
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
