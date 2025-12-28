import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedVehicle, calculatePrice } from '../store/bookingSlice';
import { mockVehicleTypes } from '../../../core/api/mockData';
import Button from '../../../shared/components/ui/Button';

const VehicleDetailsPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedVehicle, pickupLocation, dropoffLocation } = useSelector(
    (state) => state.booking
  );

  const [activeTab, setActiveTab] = useState('recommended');
  const [selectedVariant, setSelectedVariant] = useState(null);

  // Mock vehicle variants with different sizes
  const vehicleVariants = [
    {
      id: `${selectedVehicle?.id}-mini`,
      name: `Mini ${selectedVehicle?.name || 'Van'}`,
      description: '1-2 kg, quick and nimble',
      price: 40,
      icon: selectedVehicle?.icon || '🚐',
    },
    {
      id: `${selectedVehicle?.id}-standard`,
      name: `Standard ${selectedVehicle?.name || 'Van'}`,
      description: '5-10 kg, best for everyday',
      price: 80,
      icon: selectedVehicle?.icon || '🚐',
      recommended: true,
    },
    {
      id: `${selectedVehicle?.id}-cargo`,
      name: `Cargo ${selectedVehicle?.name || 'Van'}`,
      description: '15-25 kg, for larger goods',
      price: 80,
      icon: selectedVehicle?.icon || '🚐',
    },
    {
      id: `${selectedVehicle?.id}-long-cargo`,
      name: `Long Cargo ${selectedVehicle?.name || 'Van'}`,
      description: '25-40 kg, extra large space',
      price: 100,
      icon: selectedVehicle?.icon || '🚐',
    },
  ];

  useEffect(() => {
    // Auto-select recommended variant
    const recommended = vehicleVariants.find((v) => v.recommended);
    if (recommended) {
      setSelectedVariant(recommended);
    }
  }, []);

  useEffect(() => {
    // Redirect if no vehicle selected
    if (!selectedVehicle) {
      navigate('/booking/vehicle-selection');
    }
  }, [selectedVehicle, navigate]);

  const handleSelectVehicle = () => {
    if (selectedVariant) {
      // Update selected vehicle with variant details
      dispatch(
        setSelectedVehicle({
          ...selectedVehicle,
          variant: selectedVariant,
          finalPrice: selectedVariant.price,
        })
      );
      
      // Navigate to route selection
      navigate('/booking/vehicle-confirmation');
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  if (!selectedVehicle) {
    return null;
  }

  const tabs = [
    { id: 'recommended', label: 'Recommended' },
    { id: 'faster', label: 'Faster' },
    { id: 'cheaper', label: 'Cheaper' },
  ];

  return (
    <div className="min-h-screen bg-white w-screen flex flex-col">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b border-gray-100">
        <div className="flex items-center">
          <button onClick={handleBack} className="mr-4">
            <span className="text-2xl">←</span>
          </button>
          <h1 className="text-lg font-semibold text-gray-900">
            {selectedVehicle.name}
          </h1>
        </div>
      </div>

      {/* Map Section - Placeholder */}
      <div className="relative w-full h-64 bg-gray-100">
        {/* Map placeholder - you can integrate Google Maps or Mapbox here */}
        <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-blue-100 to-green-100">
          <div className="text-center">
            <span className="text-6xl mb-2 block">🗺️</span>
            <p className="text-sm text-gray-600">Map View</p>
            <p className="text-xs text-gray-500 mt-1">
              Pickup → Dropoff Route
            </p>
          </div>
        </div>

        {/* Location Markers on Map */}
        <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg px-3 py-2">
          <p className="text-xs text-gray-600">📍 Pickup</p>
        </div>
        <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg px-3 py-2">
          <p className="text-xs text-gray-600">📍 Dropoff</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="flex flex-nowrap scrollbar-hide overflow-x-auto gap-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors  ${
                activeTab === tab.id
                  ? 'bg-white text-black border-white'
                  : 'bg-[#F5F4F8] text-gray-700 hover:bg-gray-200'
              }`}
            >
              {tab.id === 'recommended' && <span>⭐</span>}
              {tab.id === 'faster' && <span>⚡</span>}
              {tab.id === 'cheaper' && <span>💰</span>}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Vehicle Variants List */}
      <div className="flex-1 overflow-y-auto px-6 py-4 pb-32">
        <div className="space-y-3">
          {vehicleVariants.map((variant) => (
            <button
              key={variant.id}
              onClick={() => setSelectedVariant(variant)}
              className={`w-full bg-white rounded-2xl p-4 flex items-center border-2 transition-all ${
                selectedVariant?.id === variant.id
                  ? 'border-blue-600 shadow-md'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mr-4">
                <span className="text-2xl">{variant.icon}</span>
              </div>
              <div className="flex-1 text-left">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-semibold text-gray-900">
                    {variant.name}
                  </p>
                  {variant.recommended && (
                    <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-0.5 rounded-full">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500">{variant.description}</p>
              </div>
              <div className="ml-4 text-right">
                <p className="text-lg font-bold text-gray-900">${variant.price}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Select Vehicle Button - Fixed at bottom */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-6 max-w-md mx-auto">
        <Button
          onClick={handleSelectVehicle}
          disabled={!selectedVariant}
          className='text-center'
        >
          Select Vehicle
        </Button>
      </div>
    </div>
  );
};

export default VehicleDetailsPage;