import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PageScaffold } from "../../../components/ui/PageScaffold.jsx";
import { Input } from "../../../components/common/Input.jsx";
import { Button } from "../../../components/common/Button.jsx";

export function RouteSelection() {
  const navigate = useNavigate();
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");

  useEffect(() => {
    const pickupStored = localStorage.getItem("findhaul:pickup-location");
    const dropoffStored = localStorage.getItem("findhaul:dropoff-location");
    if (pickupStored) setPickup(pickupStored);
    if (dropoffStored) setDropoff(dropoffStored);
  }, []);

  const handleContinue = () => {
    localStorage.setItem("pickupLocation", pickup);
    localStorage.setItem("dropoffLocation", dropoff);
    localStorage.setItem("findhaul:pickup-location", pickup);
    localStorage.setItem("findhaul:dropoff-location", dropoff);
    console.log("Route saved", { pickup, dropoff });
    navigate("/vehicle-selection");
  };

  return (
    <PageScaffold>
      <div className="p-6">
        <button onClick={() => navigate(-1)} className="mb-4 text-slate-600">Back</button>
        <h1 className="text-2xl font-bold mb-4">Your Route</h1>

        <div className="space-y-4">
          <Input label="Pickup location" value={pickup} onChange={(e) => setPickup(e.target.value)} />
          <Input label="Dropoff location" value={dropoff} onChange={(e) => setDropoff(e.target.value)} />
        </div>

        <div className="mt-6">
          <Button className="w-full" onClick={handleContinue}>Continue</Button>
        </div>
      </div>
    </PageScaffold>
  );
}

export default RouteSelection;
