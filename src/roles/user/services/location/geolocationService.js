import { formatPlaceLabel } from "./placesAutocompleteService.js";

export function requestCurrentPosition(options = {}) {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      return reject(new Error("Geolocation is not supported in this environment."));
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => resolve(pos),
      (err) => reject(err),
      options
    );
  });
}

/** Extract a human-readable place name — never raw lat/lng. */
export function extractPlaceNameFromResults(results) {
  if (!results?.length) return "Current location";

  const first = results[0];
  const label = formatPlaceLabel(first);
  if (label && !looksLikeCoords(label)) return label;

  const formatted = first.formatted_address;
  if (formatted) {
    const short = formatted.split(",").slice(0, 3).join(", ").trim();
    if (short && !looksLikeCoords(short)) return short;
  }

  return "Current location";
}

function looksLikeCoords(text) {
  return /^-?\d+\.\d+,\s*-?\d+\.\d+$/.test(String(text).trim());
}

export async function reverseGeocode({ lat, lng }) {
  if (typeof window === "undefined" || !window.google?.maps?.Geocoder) {
    return "Current location";
  }

  const geocoder = new window.google.maps.Geocoder();
  return new Promise((resolve) => {
    geocoder.geocode({ location: { lat, lng } }, (results, status) => {
      if (status === "OK" && results?.length) {
        resolve(extractPlaceNameFromResults(results));
      } else {
        resolve("Current location");
      }
    });
  });
}

export async function resolveCurrentPlace() {
  const pos = await requestCurrentPosition({
    enableHighAccuracy: true,
    timeout: 15000,
    maximumAge: 0,
  });

  const coords = {
    lat: pos.coords.latitude,
    lng: pos.coords.longitude,
  };

  const address = await reverseGeocode(coords);
  return { coords, address };
}
