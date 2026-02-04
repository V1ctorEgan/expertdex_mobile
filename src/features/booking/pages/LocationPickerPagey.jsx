import React, { useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setPickupLocation } from '../store/bookingSlice'; // Adjust path if needed
import { Map, useApiIsLoaded, useMapsLibrary } from '@vis.gl/react-google-maps';
import Button from '../../../shared/components/ui/Button';

const LocationPickerPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isLoaded = useApiIsLoaded();
  const geocodingLib = useMapsLibrary('geocoding');
  const placesLib = useMapsLibrary('places');

  const { pickupLocation } = useSelector((state) => state.booking);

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

  const handleConfirm = () => {
    dispatch(setPickupLocation({
      address: address,
      coordinates: mapCenter
    }));
    navigate('/booking/vehicle-selection');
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
              placeholder="Search pickup location..."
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
        />

        {/* Center Pin (Bolt Style) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className={`flex flex-col items-center transition-transform duration-200 ${isMoving ? '-translate-y-4 scale-110' : 'translate-y-0'}`}>
             <div className="bg-black text-white px-3 py-1.5 rounded-lg text-[10px] font-bold shadow-xl mb-1 uppercase tracking-tighter whitespace-nowrap">
                {isMoving ? "Pick point..." : "Set Pickup"}
             </div>
             {/* The Pin Needle */}
             <div className="w-1 h-6 bg-black shadow-lg"></div>
             <div className="w-2.5 h-2.5 bg-black rounded-full shadow-lg"></div>
             {/* Pin Shadow on Ground */}
             {!isMoving && <div className="w-1.5 h-1 bg-black/20 rounded-full blur-[1px] mt-1"></div>}
          </div>
        </div>
      </div>

      {/* Bottom Confirmation Area */}
      <div className="bg-white p-6 pb-10 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.05)] z-20">
        <div className="max-w-md mx-auto">
          <div className="mb-4">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Pickup Address</p>
            <p className="text-sm font-semibold text-gray-900 line-clamp-2">{address}</p>
          </div>
          <Button onClick={handleConfirm} className="w-full py-4 h-14 text-lg font-bold">
            Confirm Pickup
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LocationPickerPage;