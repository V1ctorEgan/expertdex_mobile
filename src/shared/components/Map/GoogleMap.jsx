import React, { useEffect, useRef, useState } from 'react';
import { initializeMap, addRouteMarkers, drawRoute } from '../../utils/googleMaps';
import { loadGoogleMaps } from '../../utils/loadGoogleMaps';

const GoogleMap = ({
  pickupLocation,
  dropoffLocation,
  onMapReady,
  height = '100%',
  className = ''
}) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Load Google Maps API
    const loadMaps = async () => {
      try {
        await loadGoogleMaps();
        setIsLoading(false);
        initMap();
      } catch (err) {
        console.error('Failed to load Google Maps:', err);
        setError(err.message);
        setIsLoading(false);
      }
    };

    const initMap = () => {
      if (mapRef.current && !mapInstanceRef.current) {
        // Initialize map
        const map = initializeMap('google-map-container', {
          center: { lat: 4.8156, lng: 7.0498 }, // Default: Port Harcourt
          zoom: 13,
        });

        if (map) {
          mapInstanceRef.current = map;

          // Add markers if locations are provided
          if (pickupLocation && dropoffLocation) {
            addRouteMarkers(map, pickupLocation, dropoffLocation);

            // Draw route
            drawRoute(
              map,
              pickupLocation.coordinates,
              dropoffLocation.coordinates
            ).then((routeData) => {
              if (onMapReady) {
                onMapReady(routeData);
              }
            });
          }
        }
      }
    };

    loadMaps();

    // Cleanup
    return () => {
      mapInstanceRef.current = null;
    };
  }, [pickupLocation, dropoffLocation, onMapReady]);

  return (
    <div
      id="google-map-container"
      ref={mapRef}
      style={{ height, width: '100%' }}
      className={className}
    >
      {/* Loading state */}
      {isLoading && (
        <div className="w-full h-full flex items-center justify-center bg-gray-100">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
            <p className="text-sm text-gray-600">Loading map...</p>
          </div>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="w-full h-full flex items-center justify-center bg-red-50">
          <div className="text-center p-6">
            <span className="text-4xl mb-4 block">⚠️</span>
            <p className="text-sm text-red-700 font-semibold mb-2">
              Map Error
            </p>
            <p className="text-xs text-red-600 max-w-xs">
              {error}
            </p>
          </div>
        </div>
      )}

      {/* Placeholder when Google Maps is not loaded */}
      {!isLoading && !error && typeof google === 'undefined' && (
        <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-blue-100 via-green-50 to-yellow-50">
          <div className="text-center p-6">
            <span className="text-6xl mb-4 block">🗺️</span>
            <p className="text-sm text-gray-700 font-semibold mb-2">
              Map Placeholder
            </p>
            <p className="text-xs text-gray-600 max-w-xs">
              Add your Google Maps API key to enable interactive maps
            </p>
            <div className="mt-4 p-3 bg-white rounded-lg shadow-sm">
              <p className="text-xs text-gray-500 font-mono">
                Add VITE_GOOGLE_API_KEY to .env
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GoogleMap;