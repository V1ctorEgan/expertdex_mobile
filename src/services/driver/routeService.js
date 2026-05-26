/**
 * Route Service
 * Calculates distance, ETA, and route information between coordinates
 */

const EARTH_RADIUS_KM = 6371; // Earth radius in kilometers

/**
 * Calculate distance between two coordinates using Haversine formula
 * Returns distance in kilometers
 */
export function calculateDistance(lat1, lng1, lat2, lng2) {
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = EARTH_RADIUS_KM * c;

  return Math.round(distance * 10) / 10; // Round to 1 decimal place
}

/**
 * Estimate ETA in minutes
 * Assumes average speed of 40 km/h in urban areas
 */
export function calculateETA(distanceKM, avgSpeedKMH = 40) {
  const minutes = Math.round((distanceKM / avgSpeedKMH) * 60);
  return Math.max(1, minutes); // Minimum 1 minute
}

/**
 * Build route data between pickup and dropoff
 */
export function buildRoute(pickupCoords, dropoffCoords, pickupAddress, dropoffAddress) {
  const { latitude: lat1, longitude: lng1 } = pickupCoords;
  const { latitude: lat2, longitude: lng2 } = dropoffCoords;

  const distanceKM = calculateDistance(lat1, lng1, lat2, lng2);
  const durationMins = calculateETA(distanceKM);

  console.log({
    pickup: pickupAddress,
    dropoff: dropoffAddress,
    distanceKM,
    duration: `${durationMins} mins`,
    driverPosition: pickupCoords,
  });

  return {
    pickup: pickupAddress,
    pickupCoords,
    dropoff: dropoffAddress,
    dropoffCoords,
    distanceKM,
    durationMins,
  };
}

function toRadians(degrees) {
  return degrees * (Math.PI / 180);
}
