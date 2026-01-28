import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Map, AdvancedMarker, Pin, useApiIsLoaded } from '@vis.gl/react-google-maps'; //
import Button from '../../../shared/components/ui/Button';
 
const VehicleConfirmationPage = () => {
const navigate = useNavigate();
  const isLoaded = useApiIsLoaded(); // Replaces useGoogleMaps hook
  const { selectedVehicle, pickupLocation, dropoffLocation } = useSelector((state) => state.booking);
  const [showFullMap, setShowFullMap] = useState(false);

  // Default to a fallback if location isn't available
  const mapCenter = pickupLocation?.coordinates || { lat: 4.8156, lng: 7.0498 };

  // If no vehicle selected, redirect back
useEffect(() => {
    if (!selectedVehicle) {
      navigate('/booking/vehicle-selection');
    }
  }, [selectedVehicle, navigate]);

  if (!selectedVehicle) return null;

  const vehicleVariant = selectedVehicle.variant || selectedVehicle;

  const handleConfirm = () => navigate('/booking/authentication');
  
  const handleClose = () => {
    if (showFullMap) setShowFullMap(false);
    else navigate(-1);
  };

return (
    <div className="min-h-screen bg-white relative">
      {/* Map Section */}
      <div 
        className={`relative w-full bg-gray-100 transition-all duration-300 ${
          showFullMap ? 'h-screen' : 'h-48'
        }`}
      >
        {/* Replacement Map Logic */}
        <Map
          defaultZoom={13}
          defaultCenter={mapCenter}
          mapId="YOUR_MAP_ID" // REQUIRED for AdvancedMarker
          disableDefaultUI={true}
        >
          {/* Pickup Marker */}
          {pickupLocation?.coordinates && (
            <AdvancedMarker position={pickupLocation.coordinates}>
              <Pin background={'#059669'} glyphColor={'#FFF'} borderColor={'#047857'} />
            </AdvancedMarker>
          )}

          {/* Dropoff Marker */}
          {dropoffLocation?.coordinates && (
            <AdvancedMarker position={dropoffLocation.coordinates}>
              <Pin background={'#DC2626'} glyphColor={'#FFF'} borderColor={'#B91C1C'} />
            </AdvancedMarker>
          )}
        </Map>

        {/* Loading Overlay (Maintains your UI) */}
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100 z-20">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-sm text-gray-600 font-medium">Loading map...</p>
            </div>
          </div>
        )}

        {/* UI Controls (Close and Expand) */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors z-30"
        >
          <span className="text-gray-600 text-xl font-bold">✕</span>
        </button>

        {!showFullMap && isLoaded && (
          <button
            onClick={() => setShowFullMap(true)}
            className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg px-4 py-2 flex items-center gap-2 hover:bg-gray-50 transition-colors z-30"
          >
            <span className="text-sm">🔍</span>
            <span className="text-xs font-medium text-gray-700">Expand Map</span>
          </button>
        )}
      </div>

      {/* Vehicle Details Card */}
      {!showFullMap && (
        <div className="bg-white rounded-t-3xl -mt-6 relative z-10 shadow-2xl">
          <div className="px-6 pt-8 pb-32">
            {/* Vehicle Image */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="w-64 h-32 bg-gray-100 rounded-2xl flex items-center justify-center">
                  <span className="text-6xl">{selectedVehicle.icon}</span>
                </div>
              </div>
            </div>

            {/* Vehicle Name */}
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {vehicleVariant.name}
            </h2>

            {/* Fare Section */}
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
              <span className="text-base font-semibold text-gray-900">Fare</span>
              <span className="text-2xl font-bold text-gray-900">
                ${vehicleVariant.price || vehicleVariant.finalPrice}
              </span>
            </div>

            {/* Vehicle Description */}
            <div className="mb-4">
              <p className="text-sm text-gray-600 leading-relaxed">
                {vehicleVariant.description || `≤ 1 ton Small parcels, food delivery`}
              </p>
            </div>

            {/* Price Disclaimer */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
              <p className="text-xs text-gray-700 leading-relaxed">
                The price estimate can change if actual tolls/surcharges differ from estimation (city based). If the journey changes, price will be based on rates provided.
              </p>
            </div>

            {/* Additional Details */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                  <span className="text-lg">📦</span>
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500">Capacity</p>
                  <p className="text-sm font-medium text-gray-900">
                    {selectedVehicle.capacity || 'Medium sized items'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center">
                  <span className="text-lg">⏱️</span>
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500">Estimated Time</p>
                  <p className="text-sm font-medium text-gray-900">
                    {selectedVehicle.estimatedTime || '30-45 mins'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center">
                  <span className="text-lg">🛡️</span>
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500">Insurance</p>
                  <p className="text-sm font-medium text-gray-900">
                    Up to $1,000 coverage
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Confirm Button */}
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-6 max-w-md mx-auto">
            <Button onClick={handleConfirm}>
              Confirm and Continue
            </Button>
          </div>
        </div>
      )}

      {/* Full Map Controls */}
      {showFullMap && (
        <div className="absolute bottom-0 left-0 right-0 bg-white p-6 max-w-md mx-auto">
          <Button onClick={handleConfirm}>
            Confirm and Continue
          </Button>
        </div>
      )}
    </div>
  );
};

export default VehicleConfirmationPage;