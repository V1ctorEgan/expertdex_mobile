import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useGeolocation } from '../../../shared/hooks/useGeoLocate';
import { setPickupLocation } from '../store/bookingSlice';
import Button from '../../../shared/components/ui/Button';

const LocationPermissionPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { getPosition, loading } = useGeolocation();

  const handleAllowAccess = async () => {
    try {
      const coords = await getPosition();
      // We store the coordinates in the booking slice as the default pickup
      dispatch(setPickupLocation({ 
        address: "Current Location", 
        coordinates: coords,
        timestamp: Date.now() 
      }));
      // Navigate to the main dashboard
      navigate('/booking');
    } catch (error) {
      console.error("Location access denied", error);
      // Even if denied, move forward or show an alert
      navigate('/booking');
    }
  };

  return (
    <div className="relative h-screen w-full max-w-md mx-auto overflow-hidden bg-gray-200">
      {/* Background Map Placeholder */}
      <div className="absolute inset-0 z-0 opacity-60">
        <img 
          src="/assets/images/map-placeholder.png" 
          alt="Map" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/20 z-10" />

      {/* Bottom Sheet Modal */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-white rounded-t-[40px] px-8 pt-10 pb-8 flex flex-col items-center shadow-2xl animate-slide-up">
        {/* Close Button */}
        <button 
          onClick={() => navigate('/booking/new')}
          className="absolute top-4 right-6 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 font-bold"
        >
          ✕
        </button>

        {/* Illustration */}
        <div className="mb-8 w-full flex justify-center">
          <img 
            src="/assets/images/location-illustration.png" 
            alt="Location Access" 
            className="h-48 object-contain"
          />
        </div>

        {/* Text Content */}
        <h2 className="text-xl font-bold text-gray-900 mb-2">Allow location access</h2>
        <p className="text-center text-gray-500 text-sm mb-10 px-4 leading-relaxed">
          We need your location to find nearby vehicles and provide accurate pickup times.
        </p>

        {/* Actions */}
        <div className="w-full space-y-3">
          <Button 
            onClick={handleAllowAccess} 
            disabled={loading}
          >
            {loading ? "Accessing..." : "Allow location access"}
          </Button>
          
          <button 
            onClick={() => navigate('/booking/new')}
            className="w-full py-4 text-blue-600 font-bold text-sm"
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
};

export default LocationPermissionPage;