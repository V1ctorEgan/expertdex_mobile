import { userShipmentHistory } from "../../data/user/historyShipments.js";

/**
 * Future: GET /api/user/shipments/history
 */
export async function fetchUserShipmentHistory() {
  return userShipmentHistory;
}

export async function fetchUserShipmentHistoryItem(shipmentId) {
  const match = userShipmentHistory.find((row) => row.id === shipmentId);
  return match ?? null;
}
