import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { Input } from "../../../components/common/Input.jsx";
import { Button } from "../../../components/common/Button.jsx";
import { SurfaceCard } from "../../../components/ui/SurfaceCard.jsx";

const PARCEL_TYPES = [
  { id: "small", label: "Small Parcel (Documents, Gadgets)" },
  { id: "medium", label: "Medium Parcel (Boxes, Electronics)" },
  { id: "large", label: "Large Parcel (Furniture, Appliances)" },
  { id: "fragile", label: "Fragile (Glass, Breakables)" },
  { id: "perishable", label: "Perishable (Food, Flowers)" },
];

export function RouteSelection() {
  const navigate = useNavigate();
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [parcelType, setParcelType] = useState("");

  useEffect(() => {
    const pickupStored = localStorage.getItem("findhaul:pickup-location");
    const dropoffStored = localStorage.getItem("findhaul:dropoff-location");
    const parcelStored = localStorage.getItem("findhaul:parcel-type");
    if (pickupStored) setPickup(pickupStored);
    if (dropoffStored) setDropoff(dropoffStored);
    if (parcelStored) setParcelType(parcelStored);
  }, []);

  const handleContinue = () => {
    localStorage.setItem("pickupLocation", pickup);
    localStorage.setItem("dropoffLocation", dropoff);
    localStorage.setItem("findhaul:pickup-location", pickup);
    localStorage.setItem("findhaul:dropoff-location", dropoff);
    localStorage.setItem("findhaul:parcel-type", parcelType);
    console.log("Route saved", { pickup, dropoff, parcelType });
    navigate("/vehicle-selection");
  };

  return (
    <PageScaffold>
      <div className="">
        <button onClick={() => navigate(-1)} className="mb-4 text-[#002A98]"> ‹ Back</button>
        <h1 className="text-2xl font-bold mb-4">Your Route</h1>

        <div className="space-y-4">
          <Input label="Pickup location" value={pickup} onChange={(e) => setPickup(e.target.value)} />
          <Input label="Dropoff location" value={dropoff} onChange={(e) => setDropoff(e.target.value)} />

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
