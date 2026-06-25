import { useState, useEffect, useRef } from "react";
import {
  fetchPlacePredictions,
  fetchPlaceDetails,
  isPlacesReady,
} from "../../services/location/placesAutocompleteService.js";

const DEBOUNCE_MS = 320;

export function useGooglePlacesAutocomplete({ enabled = true, minChars = 2 } = {}) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState(null);
  const debounceRef = useRef(null);

  useEffect(() => {
    if (!enabled || !isPlacesReady()) {
      setSuggestions([]);
      return;
    }

    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (!query.trim() || query.trim().length < minChars) {
      setSuggestions([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    debounceRef.current = setTimeout(async () => {
      try {
        const results = await fetchPlacePredictions(query);
        setSuggestions(results);
        setError(null);
      } catch (err) {
        setSuggestions([]);
        setError(err?.message || "Could not load places");
      } finally {
        setIsSearching(false);
      }
    }, DEBOUNCE_MS);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query, enabled, minChars]);

  const resolvePlace = async (prediction) => {
    if (!prediction?.placeId) return null;
    return fetchPlaceDetails(prediction.placeId);
  };

  return {
    query,
    setQuery,
    suggestions,
    isSearching,
    error,
    resolvePlace,
    isReady: isPlacesReady(),
  };
}

export default useGooglePlacesAutocomplete;
