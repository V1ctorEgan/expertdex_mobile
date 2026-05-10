import { vehicleFleetOptions } from "../../data/user/vehicleFleetOptions.js";

/**
 * Future: GET /api/fleet/vehicle-classes?audience=user
 */
export async function fetchVehicleFleetOptions() {
  return vehicleFleetOptions;
}
