// Export environment variables for use in components
export const ENV = {
  GOOGLE_API_KEY: import.meta.env.VITE_GOOGLE_API_KEY || "",
  API_BASE_URL:
    import.meta.env.VITE_API_BASE_URL || "https://main-expertdex.onrender.com",
};

// Make ENV available globally
if (typeof window !== "undefined") {
  window.ENV = ENV;
}

export default ENV;
