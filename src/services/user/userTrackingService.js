import { trackingTimelineByShipmentId } from "../../data/user/trackingTimeline.js";

/**
 * Future: GET /api/shipments/:id/tracking-events
 */
export async function fetchShipmentTrackingTimeline(shipmentId) {
  const key = trackingTimelineByShipmentId[shipmentId]
    ? shipmentId
    : "active";
  return {
    shipmentId,
    events: trackingTimelineByShipmentId[key] ?? [],
  };
}
