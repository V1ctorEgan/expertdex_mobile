// TestMap.jsx
import { useState, useEffect } from "react";
import { GoogleMap, Marker, DirectionsRenderer } from "@react-google-maps/api";

const testPickup = { lat: 4.8156, lng: 7.0498 };
const testDropoff = { lat: 4.8400, lng: 7.0200 };

export function TestMap() {
  const [pickup, setPickup] = useState(testPickup);
  const [dropoff, setDropoff] = useState(testDropoff);
  const [directions, setDirections] = useState(null);
  const [status, setStatus] = useState("⏳ Waiting...");
  const [routeInfo, setRouteInfo] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!pickup || !dropoff) return;

    setStatus("⏳ Fetching route...");
    setError(null);

    const service = new window.google.maps.DirectionsService();
    service.route(
      {
        origin: pickup,
        destination: dropoff,
        travelMode: window.google.maps.TravelMode.DRIVING,
      },
      (result, routeStatus) => {
        console.log("Directions status:", routeStatus);
        console.log("Directions result:", result);

        if (routeStatus === "OK") {
          setDirections(result);
          setStatus("✅ Route loaded!");
          setRouteInfo({
            distance: result.routes[0].legs[0].distance.text,
            duration: result.routes[0].legs[0].duration.text,
          });
        } else {
          setDirections(null);
          setRouteInfo(null);

          // Show exact error
          const errorMessages = {
            NOT_FOUND: "❌ NOT_FOUND — One of the locations could not be found",
            ZERO_RESULTS: "❌ ZERO_RESULTS — No route found between these points",
            MAX_WAYPOINTS_EXCEEDED: "❌ Too many waypoints",
            INVALID_REQUEST: "❌ INVALID_REQUEST — Bad request format",
            REQUEST_DENIED: "❌ REQUEST_DENIED — Directions API not enabled or billing issue",
            OVER_DAILY_LIMIT: "❌ OVER_DAILY_LIMIT — API quota exceeded",
            OVER_QUERY_LIMIT: "❌ OVER_QUERY_LIMIT — Too many requests",
            UNKNOWN_ERROR: "❌ UNKNOWN_ERROR — Server error, try again",
          };

          const msg = errorMessages[routeStatus] || `❌ Unknown status: ${routeStatus}`;
          setStatus(msg);
          setError(routeStatus);
        }
      }
    );
  }, [pickup, dropoff]);

  return (
    <div className="relative w-full h-screen">
      {/* Status Panel */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 bg-white rounded-2xl shadow-lg px-6 py-4 text-sm flex flex-col items-center gap-2 min-w-[320px]">
        
        {/* Status */}
        <div className={`font-semibold ${error ? "text-red-500" : "text-slate-700"}`}>
          {status}
        </div>

        {/* Route info */}
        {routeInfo && (
          <div className="flex gap-4 text-blue-600 font-bold text-base">
            <span>📍 {routeInfo.distance}</span>
            <span>⏱ {routeInfo.duration}</span>
          </div>
        )}

        {/* Error fix hint */}
        {error === "REQUEST_DENIED" && (
          <div className="text-xs text-red-400 text-center mt-1">
            👉 Go to Google Cloud Console → Enable <strong>Directions API</strong>
          </div>
        )}
        {error === "NOT_FOUND" && (
          <div className="text-xs text-red-400 text-center mt-1">
            👉 Coordinates are in the ocean or an unmapped area
          </div>
        )}

        {/* Drag instructions */}
        <div className="flex gap-4 text-xs text-slate-400 border-t pt-2 w-full justify-center">
          <span>🟢 Drag green = pickup</span>
          <span>🔴 Drag red = dropoff</span>
        </div>
      </div>

      <GoogleMap
        mapContainerStyle={{ width: "100%", height: "100%" }}
        center={testPickup}
        zoom={13}
      >
        {/* Draggable pickup */}
        <Marker
          position={pickup}
          draggable={true}
          onDragEnd={(e) =>
            setPickup({ lat: e.latLng.lat(), lng: e.latLng.lng() })
          }
          icon={{ url: "http://maps.google.com/mapfiles/ms/icons/green-dot.png" }}
          title="Pickup — drag me"
        />

        {/* Draggable dropoff */}
        <Marker
          position={dropoff}
          draggable={true}
          onDragEnd={(e) =>
            setDropoff({ lat: e.latLng.lat(), lng: e.latLng.lng() })
          }
          icon={{ url: "http://maps.google.com/mapfiles/ms/icons/red-dot.png" }}
          title="Dropoff — drag me"
        />

        {directions && (
          <DirectionsRenderer
            directions={directions}
            options={{
              suppressMarkers: true,
              polylineOptions: {
                strokeColor: "#4285F4",
                strokeWeight: 5,
                strokeOpacity: 0.9,
              },
            }}
          />
        )}
      </GoogleMap>
    </div>
  );
}