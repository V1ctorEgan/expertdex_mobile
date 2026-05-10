import { userDashboardSummary } from "../../data/user/dashboardSummary.js";

/**
 * Future: GET /api/user/dashboard-summary
 */
export async function fetchUserDashboardSummary() {
  return userDashboardSummary;
}
