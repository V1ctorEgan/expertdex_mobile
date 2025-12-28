import React, { useEffect, useRef } from 'react';
import { initializeMap, addRouteMarkers, drawRoute } from '../../utils/googleMaps';

const GoogleMap = ({ 
  pickupLocation, 
  dropoffLocation, 
  onMapReady,
  height = '100%',
  className = '' 
}) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    // Check if Google Maps API is loaded
    const checkGoogleMaps = () => {
      if (typeof google !== 'undefined' && google.maps) {
        initMap();
      } else {
        // Google Maps not loaded yet, show placeholder
        console.log('Google Maps API not loaded. Add your API key to enable maps.');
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

    checkGoogleMaps();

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
      {/* Placeholder when Google Maps is not loaded */}
      {typeof google === 'undefined' && (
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
                Add script tag in index.html
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GoogleMap;