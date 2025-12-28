import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedVehicle } from '../store/bookingSlice';
import { mockVehicleTypes } from '../../../core/api/mockData';

const VehicleSelectionPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { selectedVehicle } = useSelector((state) => state.booking);
  
  // Get pickup location if passed from previous page
  const preSelectedLocation = location.state?.pickupLocation;

  const handleVehicleSelect = (vehicle) => {
    dispatch(setSelectedVehicle(vehicle));
    // Navigate to vehicle details page
    navigate('/booking/vehicle-details');
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-white w-screen">
      {/* Header */}
      <div className="bg-white px-8 py-4 border-b border-gray-100">
        <div className="flex items-center mb-4">
          <div onClick={handleBack} className="mr-4">
            <span className="text-2xl">←</span>
          </div>
          <p className="text-lg font-semibold text-gray-900">
            Deliver anywhere, Anytime
          </p>
        </div>
      </div>

      {/* Vehicle List */}
      <div className="px-6 py-6">
        <div className="space-y-3  w-full">
          {mockVehicleTypes.map((vehicle) => (
            <div
              key={vehicle.id}
              onClick={() => handleVehicleSelect(vehicle)}
              className={`w-full bg-[#F5F5F5] rounded-2xl p-4 flex items-center transition-all hover:bg-gray-200 ${
                selectedVehicle?.id === vehicle.id ? 'ring-2 ring-blue-600' : ''
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mr-4">
                <span className="text-2xl">{vehicle.icon}</span>
              </div>
              <div className="flex-1 text-left">
                <p className="text-base font-semibold text-gray-900">
                  {vehicle.name}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {vehicle.description}
                </p>
              </div>
              <div className="ml-2">
                <span className="text-xl text-gray-400">›</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VehicleSelectionPage;