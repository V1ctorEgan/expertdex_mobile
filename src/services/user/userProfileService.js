import { userProfileSnapshot } from "../../data/user/profileSnapshot.js";

const PROFILE_STORAGE_KEY = "expertdex:user-profile-local";

/**
 * Future: GET /api/user/profile
 */
export async function fetchUserProfile() {
  const raw = sessionStorage.getItem(PROFILE_STORAGE_KEY);
  if (!raw) return { ...userProfileSnapshot };
  try {
    return { ...userProfileSnapshot, ...JSON.parse(raw) };
  } catch {
    return { ...userProfileSnapshot };
  }
}

/**
 * Future: PATCH /api/user/profile
 */
export async function updateUserProfileDraft(nextProfile) {
  sessionStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(nextProfile));
  return { ...nextProfile };
}
