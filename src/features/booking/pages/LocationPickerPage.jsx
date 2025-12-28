import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setPickupLocation, setDropoffLocation } from '../store/bookingSlice';
import { mockAllLocations } from '../../../core/api/mockData';

const LocationPickerPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const { type, currentValue } = location.state || {};
  const [searchQuery, setSearchQuery] = useState(currentValue || '');
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    if (searchQuery.trim()) {
      // Filter locations based on search
      const filtered = mockAllLocations.filter(loc =>
        loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loc.address.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSuggestions(filtered);
    } else {
      setSuggestions(mockAllLocations);
    }
  }, [searchQuery]);

  const handleLocationSelect = (selectedLocation) => {
    const locationData = {
      address: `${selectedLocation.name}, ${selectedLocation.address}`,
      name: selectedLocation.name,
      fullAddress: selectedLocation.address,
      coordinates: selectedLocation.coordinates,
    };

    // Update Redux based on type
    if (type === 'pickup') {
      dispatch(setPickupLocation(locationData));
    } else {
      dispatch(setDropoffLocation(locationData));
    }

    // Go back to route page
    navigate(-1);
  };

  const handleUseCurrentLocation = () => {
    // Request user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const locationData = {
            address: 'Current Location',
            name: 'Current Location',
            fullAddress: 'Your current location',
            coordinates: {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            },
          };

          if (type === 'pickup') {
            dispatch(setPickupLocation(locationData));
          } else {
            dispatch(setDropoffLocation(locationData));
          }

          navigate(-1);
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
              Enable location services
            </p>
          </div>
        </button>
      </div>

      {/* Location Suggestions */}
      <div className="px-6 py-4">
        {suggestions.length > 0 ? (
          <>
            <h3 className="text-xs font-semibold text-gray-500 uppercase mb-3">
              {searchQuery ? 'Search Results' : 'All Locations'}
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
        ) : (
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