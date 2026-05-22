import { useState, useEffect } from "react";
import { filterPlaces } from "../../services/location/mockPlaces";
import * as storage from "../../services/location/locationStorage";

export function usePlaceSearch() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState(() => storage.getRecent() || []);

  useEffect(() => {
    if (!query) {
      setSuggestions(storage.getRecent() || []);
      return;
    }

    setSuggestions(filterPlaces(query));
  }, [query]);

  const saveRecent = (list) => storage.saveRecent(list);

  return { query, setQuery, suggestions, saveRecent };
}

export default usePlaceSearch;
