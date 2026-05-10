import { draftTruckRequestDefaults } from "../../data/user/draftTruckRequest.js";

/**
 * Future: GET /api/user/truck-requests/:requestId
 */
export async function fetchTruckRequestSummary(requestId) {
  return {
    requestId: requestId ?? "REQ-77821",
    ...draftTruckRequestDefaults,
  };
}

/**
 * Future: POST /api/user/truck-requests
 */
export async function fetchTruckRequestDraftDefaults() {
  return { ...draftTruckRequestDefaults };
}

/**
 * Future: POST /api/user/truck-requests
 */
export async function submitTruckRequestPreview(payload) {
  return {
    requestId: "REQ-77821",
    submittedAt: new Date().toISOString(),
    summary: payload,
  };
}
