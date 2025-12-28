import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { calculatePrice, createBooking, resetBookingFlow } from '../store/bookingSlice';
import Button from '../../../shared/components/ui/Button';
import Input from '../../../shared/components/ui/Input';

const BookingDetailsPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { 
    pickupLocation, 
    dropoffLocation, 
    selectedVehicle, 
    priceEstimate,
    isLoading 
  } = useSelector((state) => state.booking);

  const [bookingDetails, setBookingDetails] = useState({
    itemDescription: '',
    recipientName: '',
    recipientPhone: '',
    scheduledDate: '',
    paymentMethod: 'cash',
    notes: '',
  });

  useEffect(() => {
    // Calculate price when component mounts
    if (pickupLocation && dropoffLocation && selectedVehicle) {
      dispatch(calculatePrice({
        distance: 10, // Mock distance - replace with actual calculation
        vehicleType: selectedVehicle.id,
      }));
    }
  }, [dispatch, pickupLocation, dropoffLocation, selectedVehicle]);

  const handleChange = (e) => {
    setBookingDetails({
      ...bookingDetails,
      [e.target.name]: e.target.value,
    });
  };

  const handleConfirmBooking = async () => {
    try {
      await dispatch(createBooking({
        pickupLocation,
        dropoffLocation,
        vehicleType: selectedVehicle.id,
        distance: 10, // Mock
        estimatedPrice: priceEstimate?.estimatedPrice || 0,
        ...bookingDetails,
      })).unwrap();

      // Navigate to tracking or success page
      navigate('/booking/success');
    } catch (error) {
      console.error('Booking failed:', error);
      alert('Failed to create booking. Please try again.');
    }
  };

  if (!pickupLocation || !dropoffLocation || !selectedVehicle) {
    navigate('/booking');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b border-gray-100">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-4">
            <span className="text-2xl">←</span>
          </button>
          <h1 className="text-lg font-semibold text-gray-900">
            Booking Details
          </h1>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Route Summary */}
        <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <div className="flex items-start mb-3">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-3 shrink-0">
              <span className="text-green-600 text-sm">📍</span>
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-500 mb-1">Pickup</p>
              <p className="text-sm font-medium text-gray-900">
                {pickupLocation.address}
              </p>
            </div>
          </div>

          <div className="h-8 border-l-2 border-dashed border-gray-200 ml-4"></div>

          <div className="flex items-start">
            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mr-3 shrink-0">
              <span className="text-red-600 text-sm">📍</span>
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-500 mb-1">Dropoff</p>
              <p className="text-sm font-medium text-gray-900">
                {dropoffLocation.address}
              </p>
            </div>
          </div>
        </div>

        {/* Vehicle & Price */}
        <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <span className="text-3xl mr-3">{selectedVehicle.icon}</span>
              <div>
                <p className="font-semibold text-gray-900">{selectedVehicle.name}</p>
                <p className="text-xs text-gray-500">{selectedVehicle.capacity}</p>
              </div>
            </div>
            {priceEstimate && (
              <div className="text-right">
                <p className="font-bold text-lg text-gray-900">
                  ₦{priceEstimate.estimatedPrice?.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">Estimated</p>
              </div>
            )}
          </div>
        </div>

        {/* Booking Form */}
        <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-4">Delivery Details</h3>

          <Input
            label="What are you sending?"
            name="itemDescription"
            value={bookingDetails.itemDescription}
            onChange={handleChange}
            placeholder="e.g., Documents, Electronics"
          />

          <Input
            label="Recipient Name"
            name="recipientName"
            value={bookingDetails.recipientName}
            onChange={handleChange}
            placeholder="Full name"
          />

          <Input
            label="Recipient Phone"
            name="recipientPhone"
            type="tel"
            value={bookingDetails.recipientPhone}
            onChange={handleChange}
            placeholder="+234 803 456 7890"
          />

          <Input
            label="Scheduled Date & Time"
            name="scheduledDate"
            type="datetime-local"
            value={bookingDetails.scheduledDate}
            onChange={handleChange}
          />

          <div className="mb-4">
            <label className="block text-sm font-bold mb-2 text-gray-900">
              Payment Method
            </label>
            <div className="grid grid-cols-2 gap-3">
              {['cash', 'card'].map((method) => (
                <button
                  key={method}
                  onClick={() => setBookingDetails({
                    ...bookingDetails,
                    paymentMethod: method
                  })}
                  className={`py-3 rounded-xl border-2 transition-all font-medium capitalize ${
                    bookingDetails.paymentMethod === method
                      ? 'border-blue-600 bg-blue-50 text-blue-600'
                      : 'border-gray-200 text-gray-900'
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>

          <Input
            label="Additional Notes (Optional)"
            name="notes"
            isTextArea
            value={bookingDetails.notes}
            onChange={handleChange}
            placeholder="Any special instructions..."
          />
        </div>
      </div>

      {/* Confirm Button - Fixed at bottom */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-6">
        <Button
          onClick={handleConfirmBooking}
          disabled={
            isLoading ||
            !bookingDetails.itemDescription ||
            !bookingDetails.recipientName ||
            !bookingDetails.recipientPhone
          }
        >
          {isLoading ? 'Confirming...' : 'Confirm Booking'}
        </Button>
      </div>
    </div>
  );
};

export default BookingDetailsPage;