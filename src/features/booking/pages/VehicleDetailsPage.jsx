import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedVehicle } from '../store/bookingSlice';
import Button from '../../../shared/components/ui/Button';
import { Map, useApiIsLoaded,AdvancedMarker } from '@vis.gl/react-google-maps';

const VehicleDetailsPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isLoaded = useApiIsLoaded();
  const { selectedVehicle, pickupLocation, dropoffLocation } = useSelector(
    (state) => state.booking
  );

  const [activeTab, setActiveTab] = useState('recommended');
  const [selectedVariant, setSelectedVariant] = useState(null);
  console.log("Pickup Coordinates:", pickupLocation?.coordinates);

const mapCenter = useMemo(() => {
  const coords = pickupLocation?.coordinates;
  // If lat/lng is 0 or missing, default to Port Harcourt
  if (!coords || (coords.lat === 0 && coords.lng === 0)) {
    return { lat: 4.8472, lng: 6.9746 }; 
  }
  return { lat: Number(coords.lat), lng: Number(coords.lng) };
}, [pickupLocation]);

  // Vehicle variants - moved outside to avoid recreating on every render
  const vehicleVariants = React.useMemo(() => [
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
  ], [selectedVehicle]);

  // Redirect if no vehicle selected
  useEffect(() => {
    if (!selectedVehicle) {
      navigate('/booking/vehicle-selection');
    }
  }, [selectedVehicle, navigate]);

  // Set recommended variant
  useEffect(() => {
    if (vehicleVariants.length > 0) {
      const recommended = vehicleVariants.find((v) => v.recommended);
      if (recommended && !selectedVariant) {
        setSelectedVariant(recommended);
      }
    }
  }, [vehicleVariants, selectedVariant]);

  // Initialize map - FIXED DEPENDENCY ARRAY

  const handleSelectVehicle = () => {
    if (selectedVariant) {
      dispatch(
        setSelectedVehicle({
          ...selectedVehicle,
          variant: selectedVariant,
          finalPrice: selectedVariant.price,
        })
      );
      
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
    <div className="min-h-screen bg-white flex flex-col overflow-x-hidden w-screen">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b border-gray-100 shrink-0">
        <div className="flex items-center">
          <button onClick={handleBack} className="mr-4">
            <span className="text-2xl">←</span>
          </button>
          <h1 className="text-lg font-semibold text-gray-900">
            {selectedVehicle.name}
          </h1>
        </div>
      </div>

      {/* Map Section */}
      <div className="relative w-full h-64 bg-gray-100">

       <Map
  style={{ width: '100%', height: '100%' }}
  defaultZoom={13}
  center={mapCenter}
  // 'greedy' is correct for 1-finger, but ensure no other overlays block it
  gestureHandling={'greedy'} 
  disableDefaultUI={true}
  mapId="a0874421649c5d74f879eb0e"
>
  {/* Move the Marker INSIDE the Map component tags */}
  <AdvancedMarker position={mapCenter}>
    <div className="flex flex-col items-center">
      <div className="bg-blue-600 text-white p-2 rounded-lg shadow-lg text-xs font-bold whitespace-nowrap mb-1">
        Pickup Point
      </div>
      <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-md"></div>
    </div>
  </AdvancedMarker>
</Map>

        {/* Maintain your Loading State UI */}
        {!isLoaded && (
          <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-linear-to-br from-blue-100 to-green-100 z-10">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-sm text-gray-600 font-medium">Loading map...</p>
            </div>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="flex gap-4 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-gray-900 text-blue-100'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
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
      <div className="flex-1 overflow-y-auto overflow-x-hidden px-6 py-4 pb-32 scrollbar-hide">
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

      {/* Select Vehicle Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-6 z-50">
  <div className="max-w-md mx-auto"> {/* Centers button on larger mobile screens */}
    <Button
      onClick={handleSelectVehicle}
      disabled={!selectedVariant}
      className="w-full py-4 rounded-xl font-bold bg-blue-600 text-white"
    >
      Select Vehicle
    </Button>
  </div>
</div>

      {/* <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style> */}
      <style dangerouslySetInnerHTML={{ __html: `
  /* Hide scrollbar for Chrome, Safari and Opera */
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }

  /* Hide scrollbar for IE, Edge and Firefox */
  .scrollbar-hide {
    -ms-overflow-style: none;  /* IE and Edge */
    scrollbar-width: none;  /* Firefox */
    
    /* Smooth scrolling for iOS devices */
    -webkit-overflow-scrolling: touch;
  }
`}} />
    </div>
  );
};

export default VehicleDetailsPage;