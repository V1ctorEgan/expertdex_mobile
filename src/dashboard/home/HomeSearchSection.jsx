import { Button } from "../../components/common/Button.jsx";

export function HomeSearchSection({ onSearchClick }) {
  return (
    <div className="px-4 pb-6">
      <h1 className="mb-4 text-2xl font-bold text-gray-900">
        Deliver anywhere . Anytime
      </h1>

      <p className="mb-6 text-gray-600">
        Get your goods delivered quickly and safely with our trusted logistics network.
      </p>

      <Button onClick={onSearchClick} className="w-full">
        Find a ride
      </Button>
    </div>
  );
}
