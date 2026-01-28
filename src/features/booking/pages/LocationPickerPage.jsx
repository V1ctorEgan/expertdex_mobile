import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setPickupLocation, setDropoffLocation } from '../store/bookingSlice';
import { mockAllLocations } from '../../../core/api/mockData';
import { useApiIsLoaded } from '@vis.gl/react-google-maps';

const LocationPickerPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const isLoaded = useApiIsLoaded();  

  const { type, currentValue } = location.state || {};
  const [searchQuery, setSearchQuery] = useState(currentValue || '');
  const [suggestions, setSuggestions] = useState([]);
  const [placePredictions, setPlacePredictions] = useState([]);

  // Debounced search for Google Places
  useEffect(() => {
    if (!searchQuery.trim() || !isLoaded) {
      setPlacePredictions([]);
      setSuggestions(mockAllLocations);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        // Use new AutocompleteSuggestion API
        const { AutocompleteSuggestion } = await google.maps.importLibrary("places");
        
        const request = {
          input: searchQuery,
          includedRegionCodes: ['NG'], // Nigeria
        };

        const { suggestions } = await AutocompleteSuggestion.fetchAutocompleteSuggestions(request);
        
        if (suggestions && suggestions.length > 0) {
          setPlacePredictions(suggestions);
        } else {
          setPlacePredictions([]);
        }
      } catch (error) {
        console.error('Google Places error:', error);
        setPlacePredictions([]);
      }

      // Filter mock locations
      const filtered = mockAllLocations.filter(loc =>
        loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loc.address.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSuggestions(filtered);
    }, 500); // 500ms debounce

    return () => clearTimeout(timer);
  }, [searchQuery, isLoaded]);

const handleGooglePlaceSelect = async (placePrediction) => {
  try {
    const { Place } = await google.maps.importLibrary("places");
    
    const place = new Place({
      id: placePrediction.placePrediction.placeId,
    });

    // We MUST fetch these specific fields
    await place.fetchFields({
      fields: ['displayName', 'formattedAddress', 'location'],
    });

    const locationData = {
      // FIX: displayName is an object, we need the text property or toString()
      name: place.displayName || "Selected Location", 
      address: place.formattedAddress,
      fullAddress: place.formattedAddress,
      coordinates: {
        // FIX: Ensure we call these as functions to get the numbers
        lat: typeof place.location.lat === 'function' ? place.location.lat() : place.location.lat,
        lng: typeof place.location.lng === 'function' ? place.location.lng() : place.location.lng,
      },
    };

    console.log("Dispatching Location Data:", locationData); // Debug log

    if (type === 'pickup') {
      dispatch(setPickupLocation(locationData));
    } else {
      dispatch(setDropoffLocation(locationData));
    }

    navigate(-1);
  } catch (error) {
    console.error('Error getting place details:', error);
    alert('Failed to get location details. Please try again.');
  }
};

  const handleLocationSelect = (selectedLocation) => {
    const locationData = {
      address: `${selectedLocation.name}, ${selectedLocation.address}`,
      name: selectedLocation.name,
      fullAddress: selectedLocation.address,
      coordinates: selectedLocation.coordinates,
    };

    if (type === 'pickup') {
      dispatch(setPickupLocation(locationData));
    } else {
      dispatch(setDropoffLocation(locationData));
    }

    navigate(-1);
  };

  const handleUseCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const coordinates = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };

          try {
            if (isLoaded) {
              // Use new Geocoding API
              const { Geocoder } = await google.maps.importLibrary("geocoding");
              const geocoder = new Geocoder();

              const { results } = await geocoder.geocode({ location: coordinates });
              
              if (results && results[0]) {
                const locationData = {
                  address: results[0].formatted_address,
                  name: 'Current Location',
                  fullAddress: results[0].formatted_address,
                  coordinates,
                };

                if (type === 'pickup') {
                  dispatch(setPickupLocation(locationData));
                } else {
                  dispatch(setDropoffLocation(locationData));
                }

                navigate(-1);
              }
            } else {
              // Fallback without geocoding
              const locationData = {
                address: 'Current Location',
                name: 'Current Location',
                fullAddress: `${coordinates.lat}, ${coordinates.lng}`,
                coordinates,
              };

              if (type === 'pickup') {
                dispatch(setPickupLocation(locationData));
              } else {
                dispatch(setDropoffLocation(locationData));
              }

              navigate(-1);
            }
          } catch (error) {
            console.error('Geocoding error:', error);
            // Fallback
            const locationData = {
              address: 'Current Location',
              name: 'Current Location',
              fullAddress: `${coordinates.lat}, ${coordinates.lng}`,
              coordinates,
            };

            if (type === 'pickup') {
              dispatch(setPickupLocation(locationData));
            } else {
              dispatch(setDropoffLocation(locationData));
            }

            navigate(-1);
          }
        },
        (error) => {
          console.error('Error getting location:', error);
          alert('Unable to get your location. Please ensure location services are enabled.');
        }
      );
    } else {
      alert('Geolocation is not supported by your browser');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b border-gray-100 sticky top-0 z-10">
        <div className="flex items-center mb-4">
          <button onClick={() => navigate(-1)} className="mr-4">
            <span className="text-2xl">←</span>
          </button>
          <h1 className="text-lg font-semibold text-gray-900">
            {type === 'pickup' ? 'Pickup Location' : 'Dropoff Location'}
          </h1>
        </div>

        {/* Search Input */}
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for a location"
            className="w-full bg-gray-50 rounded-xl px-4 py-3 pl-12 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            🔍
          </span>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Current Location Button */}
      <div className="px-6 py-4 border-b border-gray-100">
        <button
          onClick={handleUseCurrentLocation}
          className="w-full flex items-center p-3 hover:bg-gray-50 rounded-xl transition-colors"
        >
          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center mr-3">
            <span className="text-blue-600">📍</span>
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-semibold text-blue-600">
              Use current location
            </p>
            <p className="text-xs text-gray-500 mt-0.5">
              {isLoaded ? 'Tap to use your location' : 'Loading Maps...'}
            </p>
          </div>
        </button>
      </div>

      {/* Location Suggestions */}
      <div className="px-6 py-4">
        {/* Google Places Predictions */}
        {placePredictions.map((suggestion, index) => (
          <button
            key={`google-${index}`}
            onClick={() => handleGooglePlaceSelect(suggestion)}
            className="w-full flex items-start p-3 hover:bg-gray-50 rounded-xl transition-colors text-left"
          >
            <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center mr-3 shrink-0"><span>📍</span></div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{suggestion.placePrediction.text.text}</p>
              <p className="text-xs text-gray-500 truncate mt-0.5">{suggestion.placePrediction.structuredFormat?.secondaryText?.text}</p>
            </div>
          </button>
        ))}

        {/* Mock/Saved Locations */}
        {suggestions.length > 0 && (
          <>
            <h3 className="text-xs font-semibold text-gray-500 uppercase mb-3">
              {searchQuery ? 'Other Results' : 'Saved Locations'}
            </h3>
            <div className="space-y-1">
              {suggestions.map((loc) => (
                <button
                  key={loc.id}
                  onClick={() => handleLocationSelect(loc)}
                  className="w-full flex items-start p-3 hover:bg-gray-50 rounded-xl transition-colors text-left"
                >
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mr-3 shrink-0">
                    <span>📍</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {loc.name}
                    </p>
                    <p className="text-xs text-gray-500 truncate mt-0.5">
                      {loc.address}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        {/* No Results */}
        {searchQuery && suggestions.length === 0 && placePredictions.length === 0 && (
          <div className="text-center py-12">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-400 font-medium">No locations found</p>
            <p className="text-sm text-gray-400 mt-2">
              Try a different search term
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LocationPickerPage;