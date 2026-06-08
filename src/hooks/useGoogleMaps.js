import { useJsApiLoader } from "@react-google-maps/api";

// Defined OUTSIDE the hook so the array reference never changes between renders.
// If this were inside the hook, a new array reference every render would cause
// the script to reload on every render — a common and painful bug.
const LIBRARIES = ["places"];

/**
 * useGoogleMaps()
 *
 * Call this at the top of any page/component that renders a GoogleMap.
 * The script is only fetched once — subsequent calls reuse the cached load.
 *
 * Returns: { isLoaded, loadError }
 *
 * Usage:
 *   const { isLoaded, loadError } = useGoogleMaps();
 *   if (loadError) return <MapError />;
 *   if (!isLoaded) return <MapLoading />;
 *   return <GoogleMap ... />;
 */
export function useGoogleMaps() {
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_API_KEY,
    libraries:        LIBRARIES,
  });

  return { isLoaded, loadError };
}
