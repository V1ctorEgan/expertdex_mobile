import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Button from '../../../shared/components/ui/Button';

const PackageDetailsPage = () => {
  const navigate = useNavigate();
  const { currentBooking } = useSelector((state) => state.booking);
  const { user } = useSelector((state) => state.auth);

  // Mock data - replace with actual booking data
  const bookingDetails = {
    trackingId: currentBooking?.id || 'TRK-9F2A7C-512',
    driver: {
      name: 'Jeff Doe',
      phone: '+234 803 456 7890',
      avatar: 'https://i.pravatar.cc/150?img=12',
    },
    vehicle: {
      type: 'Small Pickup',
      model: 'UBEGD - MKD',
    },
    sender: {
      name: user?.firstName && user?.lastName 
        ? `${user.firstName} ${user.lastName}` 
        : 'Thomas Ekemini',
      address: 'Eneka flyerover',
      phone: '08114850281',
    },
  };

  const handleCallDriver = () => {
    // Initiate phone call to driver
    if (bookingDetails.driver.phone) {
      window.location.href = `tel:${bookingDetails.driver.phone}`;
    }
  };

  const handleTrack = () => {
    // Navigate to tracking page
    console.log("currebt booking id: ",currentBooking?.id)
    navigate(`/booking/track/${currentBooking?.id || 'mock-id'}`);
  };

  const handleAddRecipientInfo = () => {
    // Navigate to recipient information page
    navigate('/booking/recipient-info');
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b border-gray-100 sticky top-0 z-10">
        <div className="flex items-center">
          <button onClick={handleBack} className="mr-4">
            <span className="text-2xl">←</span>
          </button>
          <h1 className="text-lg font-semibold text-gray-900">Package details</h1>
        </div>
      </div>

      {/* Details Card */}
      <div className="px-6 py-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          {/* Tracking ID */}
          <div className="mb-6">
            <p className="text-sm font-semibold text-gray-900 mb-1">
              Tracking ID: {bookingDetails.trackingId}
            </p>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-6"></div>

          {/* Driver Info */}
          <div className="mb-4">
            <p className="text-sm text-gray-900 mb-1">
              <span className="font-semibold">Driver:</span> {bookingDetails.driver.name}
            </p>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-6"></div>

          {/* Vehicle Info */}
          <div className="mb-4">
            <p className="text-sm text-gray-900 mb-1">
              <span className="font-semibold">Vehicle:</span> {bookingDetails.vehicle.type}
            </p>
          </div>

          <div className="mb-4">
            <p className="text-sm text-gray-900 mb-1">
              <span className="font-semibold">Vehicle model</span> | {bookingDetails.vehicle.model}
            </p>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-6"></div>

          {/* Sender Info */}
          <div className="mb-4">
            <p className="text-sm text-gray-900 mb-1">
              <span className="font-semibold">Sender:</span> {bookingDetails.sender.name}
            </p>
          </div>

          <div className="mb-4">
            <p className="text-sm text-gray-900 mb-1">
              <span className="font-semibold">Address:</span> {bookingDetails.sender.address}
            </p>
          </div>

          <div className="mb-0">
            <p className="text-sm text-gray-900">
              {bookingDetails.sender.phone}
            </p>
          </div>
        </div>

        {/* Add Recipient Info Button (Optional) */}
        <button
          onClick={handleAddRecipientInfo}
          className="w-full mt-4 p-4 bg-blue-50 rounded-xl border border-blue-200 hover:bg-blue-100 transition-colors"
        >
          <p className="text-sm font-semibold text-blue-600">
            + Add Recipient Information
          </p>
        </button>
      </div>

      {/* Action Buttons - Fixed at bottom */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-6 max-w-md mx-auto">
        <div className="grid grid-cols-2 gap-3">
          <Button onClick={handleCallDriver} variant="primary">
            Call driver
          </Button>
          <Button onClick={handleTrack} variant="outline">
            Track
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PackageDetailsPage;