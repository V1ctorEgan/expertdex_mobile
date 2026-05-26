/**
 * Reverse Geocoding Service
 * Converts lat/lng coordinates to readable address names
 */

// Mock location fallback data (if Google Geocoder is unavailable)
const MOCK_LOCATIONS = {
  "3.0,6.0": "Port Harcourt, Rivers State",
  "3.1,6.1": "Obio-Akpor, Rivers State",
  "3.2,6.2": "Choba, Rivers State",
  "3.05,6.05": "Aluu, Rivers State",
  "3.15,6.15": "Eneka, Rivers State",
};

export async function reverseGeocode(latitude, longitude) {
  try {
    // Try Google Geocoder first
    if (typeof window !== "undefined" && window.google && window.google.maps) {
      return await reverseGeocodeWithGoogle(latitude, longitude);
    }
  } catch (err) {
    console.warn("Google Geocoder error, falling back to mock:", err);
  }

  // Fallback to mock location
  const locationName = getMockLocation(latitude, longitude);
  console.log({ latitude, longitude, locationName });
  return locationName;
}

function reverseGeocodeWithGoogle(latitude, longitude) {
  return new Promise((resolve) => {
    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ location: { lat: latitude, lng: longitude } }, (results, status) => {
      if (status === "OK" && results && results[0]) {
        const locationName = results[0].formatted_address;
        console.log({ latitude, longitude, locationName });
        resolve(locationName);
      } else {
        const fallback = getMockLocation(latitude, longitude);
        console.log({ latitude, longitude, locationName: fallback });
        resolve(fallback);
      }
    });
  });
}

function getMockLocation(latitude, longitude) {
  // Try exact match first
  const key = `${latitude},${longitude}`;
  if (MOCK_LOCATIONS[key]) {
    return MOCK_LOCATIONS[key];
  }

  // Try nearby match (within 0.1 degrees)
  const rounded = `${Math.round(latitude * 10) / 10},${Math.round(longitude * 10) / 10}`;
  if (MOCK_LOCATIONS[rounded]) {
    return MOCK_LOCATIONS[rounded];
  }

  // Default fallback
  return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
}
