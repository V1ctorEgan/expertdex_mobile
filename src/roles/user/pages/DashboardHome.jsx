import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AppLogo } from "../../../components/common/AppLogo.jsx";
import { MainDashboardLayout } from "../../../dashboard/layouts/MainDashboardLayout.jsx";
import { HomeHero } from "../../../dashboard/home/HomeHero.jsx";
import { HomeSearchSection } from "../../../dashboard/home/HomeSearchSection.jsx";
import { LocationAccessOverlay } from "../../../dashboard/home/LocationAccessOverlay.jsx";
import { WhereToOverlay } from "../../../dashboard/home/WhereToOverlay.jsx";

export function DashboardHome() {
  const navigate = useNavigate();
  const [showLocationOverlay, setShowLocationOverlay] = useState(false);
  const [showWhereToOverlay, setShowWhereToOverlay] = useState(false);

  useEffect(() => {
    // Show location overlay on first load
    const hasSeenLocation = localStorage.getItem("hasSeenLocationOverlay");
    if (!hasSeenLocation) {
      setShowLocationOverlay(true);
    }
  }, []);

  const handleLocationAllow = () => {
    setShowLocationOverlay(false);
    localStorage.setItem("hasSeenLocationOverlay", "true");
    setShowWhereToOverlay(true);
  };

  const handleRequestTransport = () => {
    setShowWhereToOverlay(false);
    navigate("/route-selection");
  };

  const handleSearchClick = () => {
    setShowWhereToOverlay(true);
  };

  return (
    <MainDashboardLayout>
      <div className="min-h-screen bg-white">
        {/* Header */}
        <div className="flex items-center justify-between p-4">
          <AppLogo size="sm" showText={false} />
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gray-100 border border-gray-200 shadow-sm" />
        </div>

        {/* Hero Section */}
        {/* <HomeHero /> */}

        

        {/* Search Section */}
        <HomeSearchSection onSearchClick={handleSearchClick} />

   
      </div>

      {/* Overlays */}
      <LocationAccessOverlay
        isOpen={showLocationOverlay}
        onClose={() => setShowLocationOverlay(false)}
        onAllow={handleLocationAllow}
      />
      <WhereToOverlay
        isOpen={showWhereToOverlay}
        onClose={() => setShowWhereToOverlay(false)}
        onRequestTransport={handleRequestTransport}
      />
    </MainDashboardLayout>
  );
}
