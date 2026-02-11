import React, { useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setPickupLocation, setDropoffLocation } from '../store/bookingSlice'; // Adjust path if needed
import { Map, useApiIsLoaded, useMapsLibrary } from '@vis.gl/react-google-maps';
import Button from '../../../shared/components/ui/Button';
import RoutePreview from './RoutePreview';
const LocationPickerPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isLoaded = useApiIsLoaded();
  const geocodingLib = useMapsLibrary('geocoding');
  const placesLib = useMapsLibrary('places');
  const [pickingStage, setPickingStage] = useState('pickup'); // 'pickup' or 'dropoff'
  const { pickupLocation, dropoffLocation } = useSelector((state) => state.booking);

  // States
  const [mapCenter, setMapCenter] = useState(
    pickupLocation?.coordinates?.lat ? pickupLocation.coordinates : { lat: 4.8472, lng: 6.9746 }
  );
  const [address, setAddress] = useState(pickupLocation?.address || "Locating...");
  const [isMoving, setIsMoving] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const autocompleteService = useRef(null);
  const geocoder = useRef(null);

  // Initialize Services
  useEffect(() => {
    if (!placesLib || !geocodingLib) return;
    autocompleteService.current = new placesLib.AutocompleteService();
    geocoder.current = new geocodingLib.Geocoder();
  }, [placesLib, geocodingLib]);

  // 1. Handle Map Movement (The "Bolt" Drag)
  const onCameraChange = useCallback((ev) => {
    setMapCenter(ev.detail.center);
    setIsMoving(true);
  }, []);

  const onIdle = useCallback(() => {
    setIsMoving(false);
    if (!geocoder.current) return;

    // Reverse Geocode the center point
    geocoder.current.geocode({ location: mapCenter }, (results, status) => {
      if (status === "OK" && results[0]) {
        const formattedAddress = results[0].formatted_address;
        setAddress(formattedAddress);
        setSearchQuery(formattedAddress);
      }
    });
  }, [mapCenter]);

  // 2. Handle Search Input
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.length > 2 && autocompleteService.current) {
      autocompleteService.current.getPlacePredictions(
        { input: value, componentRestrictions: { country: 'ng' } },
        (predictions) => setSuggestions(predictions || [])
      );
    } else {
      setSuggestions([]);
    }
  };

  const selectSuggestion = (suggestion) => {
    const placesService = new window.google.maps.places.PlacesService(document.createElement('div'));
    placesService.getDetails({ placeId: suggestion.place_id }, (place, status) => {
      if (status === "OK" && place.geometry) {
        const newCoords = {
          lat: place.geometry.location.lat(),
          lng: place.geometry.location.lng()
        };
        setMapCenter(newCoords); // Map pans to this location
        setAddress(place.formatted_address);
        setSearchQuery(place.formatted_address);
        setSuggestions([]);
      }
    });
  };

//   const handleConfirm = () => {
//     dispatch(setPickupLocation({
//       address: address,
//       coordinates: mapCenter
//     }));
//     navigate('/booking/vehicle-selection');
//   };

const handleConfirm = (e) => {
  // Prevent any default bubbling
  if (e && e.stopPropagation) e.stopPropagation();

  if (pickingStage === 'pickup') {
    // 1. Save Pickup to Redux
    dispatch(setPickupLocation({
      address: address,
      coordinates: mapCenter
    }));
    
    // 2. Change stage IMMEDIATELY
    setPickingStage('dropoff');
    
    // 3. Reset UI for destination selection
    setSearchQuery(""); 
    setAddress("Select destination..."); 

    // 4. IMPORTANT: Exit the function here so it doesn't run the 'dropoff' logic
    return;
  } 

  if (pickingStage === 'dropoff') {
    // 1. Save Dropoff to Redux
    dispatch(setDropoffLocation({
      address: address,
      coordinates: mapCenter
    }));

    // 2. Visual cue that we are done
    setPickingStage('summary'); 
    
    // 3. Small delay to let Redux finish before leaving the page
    setTimeout(() => {
      navigate('/booking/vehicle-selection');
    }, 300);
  }
};

  return (
    <div className="h-screen w-screen bg-white relative overflow-hidden flex flex-col">
      {/* Search Header Overlay */}
      <div className="absolute top-0 left-0 right-0 z-20 p-4 bg-linear-to-b from-white/90 to-transparent">
        <div className="max-w-md mx-auto relative">
          <div className="flex items-center bg-white shadow-xl rounded-2xl border border-gray-100 p-2">
            <button onClick={() => navigate(-1)} className="p-2 mr-2 text-gray-600">
              <span className="text-xl">←</span>
            </button>
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder={pickingStage === 'pickup' ? "Search pickup..." : "Where to?"}
              className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-medium text-gray-800"
            />
          </div>

          {/* Suggestions Dropdown */}
          {suggestions.length > 0 && (
            <div className="absolute top-14 left-0 right-0 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
              {suggestions.map((s) => (
                <button
                  key={s.place_id}
                  onClick={() => selectSuggestion(s)}
                  className="w-full text-left p-4 hover:bg-gray-50 border-b border-gray-50 last:border-0 flex items-start gap-3"
                >
                  <span className="mt-1 text-gray-400">📍</span>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{s.structured_formatting.main_text}</p>
                    <p className="text-xs text-gray-500">{s.structured_formatting.secondary_text}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Map Content */}
      <div className="flex-1 relative">
        <Map
          center={mapCenter}
          onCameraChanged={onCameraChange}
          onIdle={onIdle}
          defaultZoom={15}
          gestureHandling={'greedy'}
          disableDefaultUI={true}
          mapId="a0874421649c5d74f879eb0e"
        >
            {pickupLocation?.coordinates && dropoffLocation?.coordinates && (
          <RoutePreview 
  pickup={pickupLocation.coordinates} 
  dropoff={dropoffLocation.coordinates}
  onRouteFound={(data) => {
    console.log("Trip Distance:", data.distanceText);
    // You can dispatch this to Redux here if you want to store it
  }}
/>
        )}
        </Map>

        {/* Center Pin (Bolt Style) */}
        { (pickingStage === 'pickup' || pickingStage === 'dropoff') && (<div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className={`flex flex-col items-center transition-transform duration-200  ${isMoving ? '-translate-y-4 scale-110' : 'translate-y-0'}`}>
             <div className="bg-blue-500 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold shadow-xl mb-1 uppercase tracking-tighter whitespace-nowrap">
                {isMoving ? "Pick point..." : (pickingStage === 'pickup' ? "Set Pickup" : "Set Destination")}
             </div>
             {/* The Pin Needle */}
             <div className="w-1 h-6 bg-black shadow-lg"></div>
             <div className="w-2.5 h-2.5 bg-black rounded-full shadow-lg"></div>
             {/* Pin Shadow on Ground */}
             {!isMoving && <div className="w-1.5 h-1 bg-black/20 rounded-full blur-[1px] mt-1"></div>}
          </div>
        </div>)}
      </div>

      {/* Bottom Confirmation Area */}
      <div className="bg-white p-6 pb-10 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.05)] z-20">
        <div className="max-w-md mx-auto">
          <div className="mb-4">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{pickingStage === 'pickup' ? "Pickup Address" : "Destination Address"}</p>
            <p className="text-sm font-semibold text-gray-900 line-clamp-2">{address}</p>
          </div>
          <Button onClick={handleConfirm} className="w-full py-4 h-14 text-lg font-bold">
           { pickingStage ==  'pickup' ? "Confirm PickUp" : "Confirm Destination"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LocationPickerPage;