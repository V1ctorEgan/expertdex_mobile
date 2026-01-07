/**
 * Decode JWT token payload
 * @param {string} token - JWT token
 * @returns {object} - Decoded payload
 */
export const decodeJWT = (token) => {
  try {
    // Split token into parts
    const parts = token.split(".");
    if (parts.length !== 3) {
      throw new Error("Invalid JWT token");
    }

    // Get payload (middle part)
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");

    // Decode base64
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );

    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error("Error decoding JWT:", error);
    return null;
  }
};

/**
 * Check if JWT token is expired
 * @param {string} token - JWT token
 * @returns {boolean} - True if expired
 */
export const isTokenExpired = (token) => {
  try {
    const decoded = decodeJWT(token);
    if (!decoded || !decoded.exp) {
      return true;
    }

    // exp is in seconds, Date.now() is in milliseconds
    return decoded.exp * 1000 < Date.now();
  } catch (error) {
    return true;
  }
};

/**
 * Get user info from JWT token
 * @param {string} token - JWT token
 * @returns {object|null} - User info or null
 */
export const getUserFromToken = (token) => {
  try {
    const decoded = decodeJWT(token);
    return decoded?.UserInfo || null;
  } catch (error) {
    return null;
  }
};

export default {
  decodeJWT,
  isTokenExpired,
  getUserFromToken,
};
