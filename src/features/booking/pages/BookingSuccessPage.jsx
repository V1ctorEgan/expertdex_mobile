import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { resetBookingFlow } from '../store/bookingSlice';
import Button from '../../../shared/components/ui/Button';

const BookingSuccessPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentBooking } = useSelector((state) => state.booking);

  useEffect(() => {
    // Reset booking flow after 30 seconds
    const timeout = setTimeout(() => {
      dispatch(resetBookingFlow());
    }, 30000);

    return () => clearTimeout(timeout);
  }, [dispatch]);

  const handleViewBooking = () => {
    if (currentBooking) {
      navigate(`/booking/track/${currentBooking.id}`);
    }
  };

  const handleNewBooking = () => {
    dispatch(resetBookingFlow());
    navigate('/booking');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6">
      {/* Success Animation */}
      <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mb-6 animate-bounce">
        <span className="text-5xl">✓</span>
      </div>

      <h1 className="text-2xl font-bold text-gray-900 mb-3 text-center">
        Booking Confirmed!
      </h1>
      
      <p className="text-center text-gray-600 font-semibold mb-8 max-w-sm">
        Your transport request has been sent to available drivers in your area
      </p>

      {currentBooking && (
        <div className="bg-gray-50 rounded-2xl p-6 mb-8 w-full max-w-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-500">Booking ID</span>
            <span className="font-mono font-semibold text-gray-900">
              #{currentBooking.id.slice(-6).toUpperCase()}
            </span>
          </div>
          
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-500">Estimated Price</span>
            <span className="font-bold text-lg text-gray-900">
              ₦{currentBooking.estimatedPrice?.toLocaleString()}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Status</span>
            <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-semibold">
              Finding Driver
            </span>
          </div>
        </div>
      )}

      <div className="w-full max-w-sm space-y-3">
        <Button onClick={handleViewBooking}>
          Track Booking
        </Button>
        
        <Button onClick={handleNewBooking} variant="outline">
          Make Another Booking
        </Button>
      </div>

      {/* Auto redirect message */}
      <p className="text-xs text-gray-400 mt-8 text-center">
        You'll be redirected in 30 seconds
      </p>
    </div>
  );
};

export default BookingSuccessPage;