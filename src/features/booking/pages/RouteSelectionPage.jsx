import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setPickupLocation, setDropoffLocation } from '../store/bookingSlice';
import locateIcon from "../../../assets/locate.png"
import Button from '../../../shared/components/ui/Button';

const RouteSelectionPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { pickupLocation, dropoffLocation } = useSelector((state) => state.booking);

  const [localPickup, setLocalPickup] = useState(pickupLocation?.address || '');
  const [localDropoff, setLocalDropoff] = useState(dropoffLocation?.address || '');

  useEffect(() => {
    // If location was passed from previous page
    if (location.state?.pickupLocation) {
      setLocalPickup(location.state.pickupLocation.name);
    }
  }, [location.state]);

  const handleSwapLocations = () => {
    const temp = localPickup;
    setLocalPickup(localDropoff);
    setLocalDropoff(temp);
  };

  const handlePickupClick = () => {
    navigate('/booking/location-picker', { 
      state: { 
        type: 'pickup',
        currentValue: localPickup 
      } 
    });
  };

  const handleDropoffClick = () => {
    navigate('/booking/location-picker', { 
      state: { 
        type: 'dropoff',
        currentValue: localDropoff 
      } 
    });
  };

  const handleContinue = () => {
    if (localPickup && localDropoff) {
      // Save to Redux
      dispatch(setPickupLocation({ 
        address: localPickup, 
        coordinates: { lat: 0, lng: 0 } // Will be set by location picker
      }));
      dispatch(setDropoffLocation({ 
        address: localDropoff, 
        coordinates: { lat: 0, lng: 0 } 
      }));
      
      // Navigate to booking details/confirmation
      navigate('/booking/vehicle-selection');
    }
  };

  return (
    <div className="min-h-screen bg-white  w-screen md:w-93 justify-center items-center border mx-auto">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b border-gray-100">
        <div className="flex items-center">
          <button 
            onClick={() => navigate(-1)}
            className="mr-4"
          >
            <span className="text-2xl">✕</span>
          </button>
          <p className="text-lg font-semibold text-gray-900">Your route</p>
        </div>
      </div>

      {/* Route Inputs */}
      <div className="px-6 py-6">
        {/* Pickup Location */}
        <div className="relative">
          <button
            onClick={handlePickupClick}
            className="w-[85%] bg-gray-50 rounded-xl p-4 flex items-center text-left mb-4 hover:bg-gray-100 transition-colors border"
          >
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center mr-3 shadow-sm">
              <span className="text-sm">🔍</span>
            </div>
            <div className="flex-1">
              {localPickup ? (
                <span className="text-gray-900 font-medium">{localPickup}</span>
              ) : (
                <span className="text-gray-400">Pickup location</span>
              )}
            </div>
            <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center ml-2">
              {/* <span className="text-white text-xs">📅</span> */}
              <img src={locateIcon} alt='location'/>
            </div>
          </button>

          {/* Connecting Line */}
          <div className="absolute left-9 top-14 w-0.5 h-4 bg-gray-300"></div>

          {/* Swap Button */}
          <button
            color=''
            onClick={handleSwapLocations}
            disabled={!localPickup || !localDropoff}
            className="absolute right-2 top-20 w-8 h-8 rounded-full bg-white border-2 border-red-50 flex items-center justify-center z-10 disabled:opacity-50"
          >
            <span className="text-2xl bg-white z-11">⇅</span>
          </button>
        </div>

        {/* Dropoff Location */}
        <button
          onClick={handleDropoffClick}
          className="w-[85%] bg-gray-50 rounded-xl p-4 flex items-center text-left hover:bg-gray-100 transition-colors"
        >
          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center mr-3 shadow-sm">
            <span className="text-sm">🔍</span>
          </div>
          <div className="flex-1">
            {localDropoff ? (
              <span className="text-gray-900 font-medium">{localDropoff}</span>
            ) : (
              <span className="text-gray-400">Dropoff location</span>
            )}
          </div>
          <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center ml-2">
            {/* <span className="text-xs">📍</span> */}
            <img src={locateIcon} />
          </div>
        </button>

        {/* Recent/Suggested Locations */}
        {!localPickup && !localDropoff && (
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">
              Recent locations
            </h3>
            <div className="space-y-2">
              {[1, 2, 3].map((item) => (
                <button
                  key={item}
                  className="w-full flex items-center p-3 hover:bg-gray-50 rounded-xl transition-colors"
                  onClick={() => setLocalPickup(`Market square shop ${item}`)}
                >
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                    <span>📍</span>
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium text-gray-900">
                      Market square shop
                    </p>
                    <p className="text-xs text-gray-500">
                      Onitsha, Rivers State
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Continue Button - Show when both locations are set */}
      {localPickup && localDropoff && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-6">
          <Button
            onClick={handleContinue}
            className="w-full py-4 rounded-xl font-semibold bg-blue-600 text-white active:scale-[0.98] transition-all"
          >
            Continue
          </Button>
        </div>
      )}
    </div>
  );
};

export default RouteSelectionPage;