import React from 'react';
import { useSelector } from 'react-redux';

const OrderDetailsModal = ({ isOpen, onClose }) => {
  const { selectedVehicle, pickupLocation, dropoffLocation } = useSelector(
    (state) => state.booking
  );

  if (!isOpen) return null;

  const totalPrice = selectedVehicle?.finalPrice || selectedVehicle?.variant?.price || 60;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end sm:items-center justify-center">
      <div className="bg-white rounded-t-3xl sm:rounded-2xl w-full max-w-md max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Order Details</h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center">
            <span className="text-2xl text-gray-400">✕</span>
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-6">
          {/* Vehicle Info */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Vehicle</h3>
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <span className="text-4xl">{selectedVehicle?.icon}</span>
              <div className="flex-1">
                <p className="font-semibold text-gray-900">
                  {selectedVehicle?.variant?.name || selectedVehicle?.name}
                </p>
                <p className="text-xs text-gray-500">
                  {selectedVehicle?.variant?.description || selectedVehicle?.description}
                </p>
              </div>
            </div>
          </div>

          {/* Route Info */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Route</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                  <span className="text-green-600 text-sm">📍</span>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Pickup</p>
                  <p className="text-sm font-medium text-gray-900">
                    {pickupLocation?.address || 'Not set'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                  <span className="text-red-600 text-sm">📍</span>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Dropoff</p>
                  <p className="text-sm font-medium text-gray-900">
                    {dropoffLocation?.address || 'Not set'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Price Breakdown</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-gray-600">Base fare</span>
                <span className="text-sm font-medium text-gray-900">$40</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-gray-600">Distance (10km)</span>
                <span className="text-sm font-medium text-gray-900">$20</span>
              </div>
              <div className="flex items-center justify-between py-2 border-t border-gray-200 pt-3">
                <span className="text-base font-semibold text-gray-900">Total</span>
                <span className="text-xl font-bold text-gray-900">${totalPrice}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsModal;