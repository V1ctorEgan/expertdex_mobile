import { useState, useCallback } from "react";
import * as geo from "../../services/location/geolocationService";
import * as storage from "../../services/location/locationStorage";

export function useUserLocation() {
  const [coords, setCoords] = useState(() => storage.getCoords() || null);
  const [address, setAddress] = useState(() => storage.getPickup() || "");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const requestLocation = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const pos = await geo.requestCurrentPosition({ enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 });
      const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      const addr = await geo.reverseGeocode(loc);
      setCoords(loc);
      setAddress(addr);
      storage.saveCoords(loc);
      storage.savePickup(addr);
      storage.setHasSeenLocationOverlay();
      setIsLoading(false);
      return { loc, addr };
    } catch (err) {
      setError(err?.message || "Unable to get location");
      setIsLoading(false);
      throw err;
    }
  }, []);

  const setManualLocation = useCallback((loc, addr) => {
    setCoords(loc);
    setAddress(addr || "");
    storage.saveCoords(loc);
    if (addr) storage.savePickup(addr);
  }, []);

  return { coords, address, isLoading, error, requestLocation, setManualLocation };
}

export default useUserLocation;
