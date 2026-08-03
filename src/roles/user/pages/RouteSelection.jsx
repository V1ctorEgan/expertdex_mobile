import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { Input } from "../../../components/common/Input.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";
import { PlaceAutocompleteField } from "../components/home/PlaceAutocompleteField.jsx";
import { useGoogleMaps } from "../../../hooks/useGoogleMaps.js";
import { useGooglePlacesAutocomplete } from "../hooks/location/useGooglePlacesAutocomplete.js";
import {
  savePickup,
  saveDropoff,
  saveCoords,
  saveDropoffCoords,
} from "../services/location/locationStorage.js";

const PARCEL_TYPES = [
  { id: "small", label: "Small Parcel (Documents, Gadgets)" },
  { id: "medium", label: "Medium Parcel (Boxes, Electronics)" },
  { id: "large", label: "Large Parcel (Furniture, Appliances)" },
  { id: "fragile", label: "Fragile (Glass, Breakables)" },
  { id: "perishable", label: "Perishable (Food, Flowers)" },
];

export function RouteSelection() {
  const navigate = useNavigate();
  const { isLoaded } = useGoogleMaps();

  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [parcelType, setParcelType] = useState("");
  const [pickupCoords, setPickupCoords] = useState(null);
  const [dropoffCoords, setDropoffCoords] = useState(null);
  const [activeField, setActiveField] = useState("pickup");
  const [isResolving, setIsResolving] = useState(false);

  const {
    setQuery: setSearchQuery,
    suggestions,
    isSearching,
    resolvePlace,
    isReady: placesReady,
  } = useGooglePlacesAutocomplete({ enabled: isLoaded, minChars: 2 });


  useEffect(() => {
    const pickupStored = localStorage.getItem("findhaul:pickup-location");
    const dropoffStored = localStorage.getItem("findhaul:dropoff-location");
    const parcelStored = localStorage.getItem("findhaul:parcel-type");
    const pickupCoordsStored = localStorage.getItem("findhaul:user-coords");
    const dropoffCoordsStored = localStorage.getItem("findhaul:dropoff-coords");

    if (pickupStored) setPickup(pickupStored);
    if (dropoffStored) setDropoff(dropoffStored);
    if (parcelStored) setParcelType(parcelStored);
    try {
      if (pickupCoordsStored) setPickupCoords(JSON.parse(pickupCoordsStored));
      if (dropoffCoordsStored) setDropoffCoords(JSON.parse(dropoffCoordsStored));
    } catch {
      /* ignore */
    }
  }, []);
  
  const handleFieldChange = (field, value) => {
    if (field === "pickup") {
      setPickup(value);
      savePickup(value);
    } else {
      setDropoff(value);
      saveDropoff(value);
    }
    if (field === activeField) setSearchQuery(value);
  };
  const handleFocus = (field) => {
    setActiveField(field);
    setSearchQuery(field === "pickup" ? pickup : dropoff);
  };
  const handleSelectPlace = async (item) => {
    setIsResolving(true);
    try {
      let coords = item.coords || null;
      let label = item.address || item.name;
      if (item.placeId) {
        const details = await resolvePlace(item);
        if (details) {
          coords = details.coords;
          label = details.address;
        }
      }
      if (activeField === "pickup") {
        setPickup(label);
        savePickup(label);
        if (coords) {
          setPickupCoords(coords);
          saveCoords(coords);
        }
      } else {
        setDropoff(label);
        saveDropoff(label);
        if (coords) {
          setDropoffCoords(coords);
          saveDropoffCoords(coords);
        }
      }
    } catch (error) {
      console.error("Error resolving place:", error);
    } finally {
      setIsResolving(false);
    }
  };
  const handleContinue = () => {
    localStorage.setItem("pickupLocation", pickup);
    localStorage.setItem("dropoffLocation", dropoff);
    localStorage.setItem("findhaul:pickup-location", pickup);
    localStorage.setItem("findhaul:dropoff-location", dropoff);
    localStorage.setItem("findhaul:parcel-type", parcelType);
    console.log("Route saved", { pickup, dropoff, parcelType });
    if (pickupCoords) saveCoords(pickupCoords);
    if (dropoffCoords) saveDropoffCoords(dropoffCoords);
    console.log("Route saved", { pickup, dropoff, pickupCoords, dropoffCoords, parcelType });
    navigate("/vehicle-selection");
  };

  const activeQuery = activeField === "pickup" ? pickup : dropoff;
  const showSuggestions = placesReady && activeQuery.trim().length >= 2;

  return (
    <PageScaffold>
      <div className="">
        <button onClick={() => navigate(-1)} className="mb-4 text-[#002A98]"> ‹ Back</button>
        <h1 className="text-2xl font-bold mb-4">Your Route</h1>

        <div className="space-y-4">
          {/* <Input label="Pickup location" value={pickup} onChange={(e) => setPickup(e.target.value)} /> */}
          {/* <Input label="Dropoff location" value={dropoff} onChange={(e) => setDropoff(e.target.value)} /> */}
          <PlaceAutocompleteField
            inputId="route-pickup"
            label="Pickup location"
            value={pickup}
            placeholder="Pickup location"
            isActive={activeField === "pickup"}
            onFocus={() => handleFocus("pickup")}
            onChange={(value) => handleFieldChange("pickup", value)}
          />

<PlaceAutocompleteField
            inputId="route-dropoff"
            label="Dropoff location"
            value={dropoff}
            placeholder="Dropoff location"
            isActive={activeField === "dropoff"}
            onFocus={() => handleFocus("dropoff")}
            onChange={(value) => handleFieldChange("dropoff", value)}
          />

{showSuggestions && (
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-sm">
              <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-[0.35em] text-[#6B7280]">
                {isSearching ? "Searching places…" : "Suggestions"}
              </p>
              <div className="space-y-1">
                {isResolving && (
                  <p className="px-3 py-2 text-sm text-[#6B7280]">Loading place details…</p>
                )}
                {!isResolving && suggestions.length === 0 && (
                  <p className="px-3 py-2 text-sm text-[#6B7280]">No places found.</p>
                )}
                {!isResolving &&
                  suggestions.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectPlace(item)}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-[#F7F8FA]"
                    >
                      <div className="min-w-0 pr-3">
                        <div className="truncate text-sm font-semibold text-[#111827]">
                          {item.name}
                        </div>
                        {item.address && (
                          <div className="mt-0.5 truncate text-xs text-[#6B7280]">
                            {item.address}
                          </div>
                        )}
                      </div>
                      <span className="flex-shrink-0 text-xs font-semibold text-[#002A98]">
                      Select
                      </span>
                    </button>
                  ))}
              </div>
            </div>
          )}

          <SurfaceCard>
            <label className="text-sm font-semibold text-slate-900 block mb-3">What type of parcel are you sending?</label>
            <div className="space-y-2">
              {PARCEL_TYPES.map((type) => (
                <label key={type.id} className="flex items-center gap-3 p-3 rounded-2xl border border-slate-200 hover:border-[#002A98] transition cursor-pointer">
                  <input
                    type="radio"
                    name="parcelType"
                    value={type.id}
                    checked={parcelType === type.id}
                    onChange={(e) => setParcelType(e.target.value)}
                    className="h-5 w-5 rounded-full border-slate-300 text-[#002A98] focus:ring-[#002A98]"
                  />
                  <span className="text-sm text-slate-700">{type.label}</span>
                </label>
              ))}
            </div>
          </SurfaceCard>
        </div>

        <div className="mt-6">
          <Button className="w-full" onClick={handleContinue} disabled={!pickup || !dropoff || !parcelType}>
            Continue
          </Button>
        </div>
      </div>
    </PageScaffold>
  );
}

export default RouteSelection;
