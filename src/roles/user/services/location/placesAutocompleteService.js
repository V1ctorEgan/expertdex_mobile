/**
 * Google Places Autocomplete + place details.
 * Swap session tokens / backend proxy here when scaling up.
 */

const NG_BIAS = { lat: 4.8156, lng: 7.0498 };

function getAutocompleteService() {
  if (!window.google?.maps?.places) return null;
  return new window.google.maps.places.AutocompleteService();
}

function getPlacesService() {
  if (!window.google?.maps?.places) return null;
  const div = document.createElement("div");
  return new window.google.maps.places.PlacesService(div);
}

export function isPlacesReady() {
  return Boolean(window.google?.maps?.places);
}

export function fetchPlacePredictions(input, options = {}) {
  return new Promise((resolve) => {
    const service = getAutocompleteService();
    const trimmed = input?.trim();

    if (!service || !trimmed) {
      resolve([]);
      return;
    }

    service.getPlacePredictions(
      {
        input: trimmed,
        componentRestrictions: { country: "ng" },
        location: new window.google.maps.LatLng(NG_BIAS.lat, NG_BIAS.lng),
        radius: 80000,
        ...options,
      },
      (predictions, status) => {
        const ok = status === window.google.maps.places.PlacesServiceStatus.OK;
        if (!ok || !predictions?.length) {
          resolve([]);
          return;
        }

        resolve(
          predictions.map((p) => ({
            id: p.place_id,
            placeId: p.place_id,
            name: p.structured_formatting?.main_text || p.description,
            address: p.structured_formatting?.secondary_text || p.description,
            description: p.description,
          }))
        );
      }
    );
  });
}

export function fetchPlaceDetails(placeId) {
  return new Promise((resolve, reject) => {
    const service = getPlacesService();
    if (!service || !placeId) {
      reject(new Error("Places service unavailable"));
      return;
    }

    service.getDetails(
      {
        placeId,
        fields: ["geometry", "formatted_address", "name", "address_components"],
      },
      (place, status) => {
        const ok = status === window.google.maps.places.PlacesServiceStatus.OK;
        if (!ok || !place?.geometry?.location) {
          reject(new Error(status || "Place details failed"));
          return;
        }

        const lat = place.geometry.location.lat();
        const lng = place.geometry.location.lng();
        const label = formatPlaceLabel(place);

        resolve({
          coords: { lat, lng },
          name: place.name || label,
          address: label,
          formattedAddress: place.formatted_address,
          placeId,
        });
      }
    );
  });
}

/** Build a readable label like "Market square shop, Choba, Rivers State". */
export function formatPlaceLabel(place) {
  if (!place) return "";

  const components = place.address_components || [];
  const get = (type) => components.find((c) => c.types.includes(type))?.long_name;

  const primary =
    place.name ||
    get("establishment") ||
    get("point_of_interest") ||
    get("premise") ||
    get("route") ||
    get("sublocality_level_1");

  const area = get("sublocality_level_1") || get("sublocality") || get("neighborhood");
  const city = get("locality") || get("administrative_area_level_2");
  const state = get("administrative_area_level_1");

  const parts = [primary, area !== primary ? area : null, city !== area ? city : null, state]
    .filter(Boolean)
    .filter((v, i, arr) => arr.indexOf(v) === i);

  if (parts.length) return parts.join(", ");
  return place.formatted_address || "";
}

/** Geocode a free-text address when coords are missing. */
export function geocodeAddress(address) {
  return new Promise((resolve) => {
    if (!address?.trim() || !window.google?.maps?.Geocoder) {
      resolve(null);
      return;
    }

    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ address, componentRestrictions: { country: "NG" } }, (results, status) => {
      if (status !== "OK" || !results?.[0]?.geometry?.location) {
        resolve(null);
        return;
      }

      const loc = results[0].geometry.location;
      resolve({
        coords: { lat: loc.lat(), lng: loc.lng() },
        address: formatPlaceLabel(results[0]) || results[0].formatted_address,
      });
    });
  });
}
