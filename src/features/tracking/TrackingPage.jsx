import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Map, AdvancedMarker } from '@vis.gl/react-google-maps';
import Button from '../../shared/components/ui/Button';

const TrackingPage = () => {
  const navigate = useNavigate();
  const { pickupLocation } = useSelector((state) => state.booking) || {};
  
  // Hardcoded fallback coordinates to ensure the map has something to show
  const center = (pickupLocation?.coordinates?.lat && pickupLocation?.coordinates?.lng) 
    ? pickupLocation.coordinates 
    : { lat: 4.8156, lng: 7.0498 };

  return (
    /* Change 1: Ensure the outer container is definitely h-screen and w-screen */
    <div className="h-screen w-screen bg-gray-50 relative overflow-hidden">
      
      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)}
        className="absolute top-12 left-6 z-30 w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center border border-gray-100 active:scale-90 transition-transform"
      >
        <span className="text-xl font-bold text-gray-800">←</span>
      </button>

      {/* Change 2: Wrap the Map in a div with explicit dimensions */}
      <div className="absolute inset-0 z-0" style={{ height: '100vh', width: '100vw' }}>
        <Map
          style={{ width: '100%', height: '100%' }}
          defaultZoom={15}
          center={center}
          mapId="YOUR_MAP_ID" // Must match your Google Cloud Console Map ID
          disableDefaultUI={true}
          gestureHandling={'greedy'}
        >
          <AdvancedMarker position={center}>
             <div className="text-4xl filter drop-shadow-md">🚚</div>
          </AdvancedMarker>
        </Map>
      </div>

      {/* UI Overlay - The "2 Hrs" badge */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
        <div className="bg-white/90 backdrop-blur-sm px-6 py-2 rounded-full mb-4 shadow-md">
          <p className="font-bold text-gray-900 text-sm tracking-tight">Parcel will arrive in</p>
        </div>
        
        {/* Blue Circle Badge */}
        <div className="w-40 h-40 rounded-full bg-blue-600 border-12 border-blue-400/30 flex flex-col items-center justify-center shadow-[0_20px_50px_rgba(37,99,235,0.3)]">
          <span className="text-5xl font-black text-white">2</span>
          <span className="text-xs font-bold text-blue-100 uppercase tracking-widest">Hrs</span>
        </div>
      </div>

      {/* Action Button */}
      <div className="absolute bottom-10 left-0 right-0 px-8 z-20">
        <div className="max-w-md mx-auto">
          <Button 
            onClick={() => window.location.href = 'tel:+2348034567890'}
            className="w-full py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg shadow-2xl active:scale-[0.97] transition-all"
          >
            Call driver
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TrackingPage;