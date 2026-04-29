import React, { useState } from 'react';

// simple haversine distance util
const computeDistance = (p1, p2) => {
  if (!p1 || !p2) return 0;
  const R = 6371;
  const dLat = ((p2.lat - p1.lat) * Math.PI) / 180;
  const dLng = ((p2.lng - p1.lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((p1.lat * Math.PI) / 180) *
      Math.cos((p2.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createBooking } from '../store/bookingSlice';
import Button from '../../../shared/components/ui/Button';
import OrderDetailsModal from '../components/OrderDetailsModal';
const PaymentPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedVehicle, pickupLocation, dropoffLocation } = useSelector(
    (state) => state.booking
  );
  const { isLoading } = useSelector((state) => state.booking);

  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showOrderDetails, setShowOrderDetails] = useState(false);

const handleSeeDetails = () => {
  setShowOrderDetails(true);
};

  // Calculate total price
  const totalPrice = selectedVehicle?.finalPrice || selectedVehicle?.variant?.price || 60;

  const paymentMethods = [
    {
      id: 'ussd',
      name: 'Pay with USSD or BankTransfer',
      icon: '🏦',
    },
    {
      id: 'card',
      name: 'Pay with Bank Cards',
      icons: ['💳', '🔴', '🔵'], // Mastercard and Visa colors
    },
  ];

  const handlePaymentMethodSelect = (methodId) => {
    setSelectedPaymentMethod(methodId);
  };

  const handlePayNow = async () => {
    if (!selectedPaymentMethod) {
      alert('Please select a payment method');
      return;
    }

    setIsProcessing(true);

    try {
      // Create booking first
      const bookingData = {
        pickupLocation,
        dropoffLocation,
        vehicleType: selectedVehicle.id,
        vehicleVariant: selectedVehicle.variant,
        distance: computeDistance(pickupLocation.coordinates, dropoffLocation.coordinates),
        estimatedPrice: totalPrice,
        paymentMethod: selectedPaymentMethod,
        itemDescription: 'Package delivery',
        recipientName: 'Recipient',
        recipientPhone: '+234 803 456 7890',
        scheduledDate: new Date().toISOString(),
      };

      await dispatch(createBooking(bookingData)).unwrap();

      // Simulate payment processing
      setTimeout(() => {
        setIsProcessing(false);
        // Navigate to success page
        navigate('/booking/package-details');
      }, 2000);
    } catch (error) {
      console.error('Payment failed:', error);
      setIsProcessing(false);
      alert('Payment failed. Please try again.');
    }
  };



  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-white pb-32">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b border-gray-100 sticky top-0 z-10">
        <div className="flex items-center">
          <button onClick={handleBack} className="mr-4">
            <span className="text-2xl">←</span>
          </button>
          <h1 className="text-lg font-semibold text-gray-900">Confirm Order</h1>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Orders Summary Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Orders Summary
            </h2>
            <button
              onClick={handleSeeDetails}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700"
            >
              SEE DETAILS →
            </button>
          </div>

          {/* Total to Pay */}
          <div className="flex items-center justify-between py-4 border-b border-gray-200">
            <span className="text-base font-semibold text-gray-900">TOTAL TO PAY</span>
            <span className="text-2xl font-bold text-gray-900">${totalPrice}</span>
          </div>
        </div>

        {/* Payment Method Section */}
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-4">
            Choose a Payment Method
          </h2>

          <div className="space-y-3">
            {/* USSD/Bank Transfer */}
            <button
              onClick={() => handlePaymentMethodSelect('ussd')}
              className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center ${
                selectedPaymentMethod === 'ussd'
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full border-2 mr-4 flex items-center justify-center ${
                  selectedPaymentMethod === 'ussd'
                    ? 'border-blue-600'
                    : 'border-gray-300'
                }`}
              >
                {selectedPaymentMethod === 'ussd' && (
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                )}
              </div>

              <div className="flex-1 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900">
                  Pay with USSD or BankTransfer
                </span>
                <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                  <span className="text-lg">🏦</span>
                </div>
              </div>
            </button>

            {/* Bank Cards */}
            <button
              onClick={() => handlePaymentMethodSelect('card')}
              className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center ${
                selectedPaymentMethod === 'card'
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full border-2 mr-4 flex items-center justify-center ${
                  selectedPaymentMethod === 'card'
                    ? 'border-blue-600'
                    : 'border-gray-300'
                }`}
              >
                {selectedPaymentMethod === 'card' && (
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                )}
              </div>

              <div className="flex-1 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900">
                  Pay with Bank Cards
                </span>
                <div className="flex items-center gap-1">
                  {/* Mastercard logo placeholder */}
                  <div className="w-8 h-5 rounded bg-linear-to-r from-red-500 to-orange-500 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">M</span>
                  </div>
                  {/* Visa logo placeholder */}
                  <div className="w-8 h-5 rounded bg-linear-to-r from-blue-600 to-blue-700 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">V</span>
                  </div>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Terms and Conditions */}
        <div className="mb-6">
          <p className="text-xs text-gray-600 leading-relaxed mb-4">
            By tapping "PAY NOW" I accept the{' '}
            <span className="text-blue-600 font-semibold cursor-pointer hover:underline">
              General Terms & Conditions
            </span>{' '}
            and{' '}
            <span className="text-blue-600 font-semibold cursor-pointer hover:underline">
              Privacy and Cookie Notice
            </span>
            .
          </p>

          <p className="text-xs text-gray-600 leading-relaxed">
            Please note we will never ask you for your password, PIN, CVV or full card details over
            the phone or via email.
          </p>
        </div>

        {/* Help Section */}
        <div className="text-center">
          <p className="text-xs text-gray-600">
            Need help?{' '}
            <span className="text-blue-600 font-semibold cursor-pointer hover:underline">
              Contact us
            </span>
          </p>
        </div>
      </div>

      {/* Pay Now Button - Fixed at bottom */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-6 max-w-md mx-auto">
        <Button
          onClick={handlePayNow}
          disabled={!selectedPaymentMethod || isLoading || isProcessing}
        >
          {isProcessing ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Processing...
            </span>
          ) : (
            `PAY NOW: $${totalPrice}`
          )}
        </Button>
      </div>
      {/* Order Details Modal */}
    <OrderDetailsModal
      isOpen={showOrderDetails}
      onClose={() => setShowOrderDetails(false)}
    />
    </div>
  );
};

export default PaymentPage;