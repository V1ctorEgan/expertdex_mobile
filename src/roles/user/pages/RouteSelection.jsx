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
      <div className="">
        <button onClick={() => navigate(-1)} className="mb-4 text-[#002A98]"> ‹ Back</button>
        <h1 className="text-2xl font-bold mb-4">Your Route</h1>

        <div className="space-y-4">

          {/* i want to have autocomplete and then this will be the place to send the pickup , lat and long to the backend and then the backend will return the km , prices of the vehicle categories and then the user will select the vehicle category and then proceed to the next step which is the vehicle selection page where they will see the available vehicles in that category and then they will select the vehicle and then proceed to the next step which is the payment page where they will see the price breakdown and then they will proceed to the payment method selection page where they will select their payment method and then proceed to the payment confirmation page where they will see the payment details and then they will confirm the payment and then they will see the order confirmation page where they will see the order details and then they will wait for the driver to arrive at the pickup location and then they will start their ride and then they will end their ride at the dropoff location and then they will see the ride summary page where they will see the ride details and then they will rate their driver and then they will complete their ride. */}
          <Input label="Pickup location" value={pickup} onChange={(e) => setPickup(e.target.value)} />
          <Input label="Dropoff location" value={dropoff} onChange={(e) => setDropoff(e.target.value)} />
        </div>

        <div className="mt-6">
          {/* and there should be a make sure this is the exact or confirm the pickup and dropoff locations before proceeding to the next step  */}
          <Button className="w-full" onClick={handleContinue}>Continue</Button>
        </div>
      </div>
    </PageScaffold>
  );
}

export default RouteSelection;
