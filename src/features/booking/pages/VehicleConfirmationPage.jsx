import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Button from '../../../shared/components/ui/Button';

const VehicleConfirmationPage = () => {
  const navigate = useNavigate();
  const { selectedVehicle } = useSelector((state) => state.booking);
  const [showFullMap, setShowFullMap] = useState(false);

  // If no vehicle selected, redirect back
  if (!selectedVehicle) {
    navigate('/booking/vehicle-selection');
    return null;
  }

  const vehicleVariant = selectedVehicle.variant || selectedVehicle;

  const handleConfirm = () => {
    // Navigate to route selection
    navigate('/booking/authentication');
  };

  const handleClose = () => {
    if (showFullMap) {
      // If full map is showing, just hide it
      setShowFullMap(false);
    } else {
      // Otherwise, go back to vehicle details
    //   navigate(-1);
    setShowFullMap(true);
    }
  };

  return (
    <div className="min-h-screen bg-white relative">
      {/* Map Section - Full screen or partial */}
      <div 
        className={`relative w-full bg-gray-100 transition-all duration-300 ${
          showFullMap ? 'h-screen' : 'h-48'
        }`}
      >
        {/* Map Placeholder - Ready for Google Maps Integration */}
        <div 
          id="map-container" 
          className="w-full h-full bg-linear-to-br from-blue-100 via-green-50 to-yellow-50"
        >
          {/* This div will hold the Google Map */}
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center">
              <span className="text-6xl mb-2 block">🗺️</span>
              <p className="text-sm text-gray-600 font-medium">Map View</p>
              <p className="text-xs text-gray-500 mt-1">
                Google Maps will render here
              </p>
            </div>
          </div>
        </div>

        {/* Close Button (X) - Top Right */}
        <p
          onClick={handleClose}
          className="absolute top-50  right-2 w-10 h-10 bg-transparent rounded-full  flex items-center justify-center hover:bg-gray-100 transition-colors z-11"
        >
          <span className="text-gray-600 text-xl font-bold">✕</span>
        </p>

        {/* Route Markers (when not full map) */}
        {/* {!showFullMap && (
          <>
            <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg px-3 py-2">
              <p className="text-xs text-gray-600 font-medium">📍 Pickup Point</p>
            </div>
            <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg px-3 py-2">
              <p className="text-xs text-gray-600 font-medium">📍 Dropoff Point</p>
            </div>
          </>
        )} */}

        {/* Expand Map Button (when not full screen) */}
        {/* {!showFullMap && (
          <button
            onClick={() => setShowFullMap(true)}
            className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg px-4 py-2 flex items-center gap-2 hover:bg-gray-50 transition-colors"
          >
            <span className="text-sm">🔍</span>
            <span className="text-xs font-medium text-gray-700">Expand Map</span>
          </button>
        )} */}
      </div>

      {/* Vehicle Details Card - Hidden when full map */}
      {!showFullMap && (
        <div className="bg-white rounded-t-3xl  relative z-10 shadow-2xl border">
          <div className="px-6 pt-8 pb-32">
            {/* Vehicle Image */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                {/* Vehicle Illustration Placeholder */}
                <div className="w-64 h-32 bg-gray-100 rounded-2xl flex items-center justify-center">
                  <span className="text-6xl">{selectedVehicle.icon}</span>
                </div>
                {/* You can replace this with an actual vehicle image */}
                {/* <img 
                  src="/path-to-vehicle-image.png" 
                  alt={vehicleVariant.name}
                  className="w-64 h-32 object-contain"
                /> */}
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
            <div className="bg-white rounded-xl py-4">
              <p className="text-[14px] text-[#393939] leading-relaxed">
                The price estimate can change if actual tolls/ surcharges differ from estimation (city based). If the journey changes, price will be based on rates provided.
              </p>
            </div>

            {/* Additional Details (Optional) */}
             <div className="mt-6 space-y-3">
              {/* <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                  <span className="text-lg">📦</span>
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500">Capacity</p>
                  <p className="text-sm font-medium text-gray-900">
                    {selectedVehicle.capacity || 'Medium sized items'}
                  </p>
                </div>
              </div>  */}

              {/* <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center">
                  <span className="text-lg">⏱️</span>
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500">Estimated Time</p>
                  <p className="text-sm font-medium text-gray-900">
                    {selectedVehicle.estimatedTime || '30-45 mins'}
                  </p>
                </div>
              </div> */}

              {/* <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center">
                  <span className="text-lg">🛡️</span>
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500">Insurance</p>
                  <p className="text-sm font-medium text-gray-900">
                    Up to $1,000 coverage
                  </p>
                </div>
              </div> */}
            </div>
          </div>

          {/* Confirm Button - Fixed at bottom */}
          <div className=" bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-6 max-w-md mx-auto">
            <Button onClick={handleConfirm}>
              Confirm and Continue
            </Button>
          </div>
        </div>
      )}

      {/* Full Map Controls (when expanded) */}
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