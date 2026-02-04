import React, { useEffect, useState } from 'react';
import { useMapsLibrary, useMap } from '@vis.gl/react-google-maps';

const RoutePreview = ({ pickup, dropoff, onRouteFound }) => {
  const map = useMap();
  const routesLibrary = useMapsLibrary('routes');
  const [directionsRenderer, setDirectionsRenderer] = useState(null);
  const [directionsService, setDirectionsService] = useState(null);

  useEffect(() => {
    if (!routesLibrary || !map) return;
    setDirectionsService(new routesLibrary.DirectionsService());
    setDirectionsRenderer(new routesLibrary.DirectionsRenderer({ 
        map,
        suppressMarkers: true,
        polylineOptions: {
            strokeColor: '#2563eb', // Blue-600
            strokeWeight: 5,
        }
    }));
  }, [routesLibrary, map]);

  useEffect(() => {
    if (!directionsService || !directionsRenderer || !pickup || !dropoff) return;

    directionsService.route({
      origin: pickup,
      destination: dropoff,
      travelMode: window.google.maps.TravelMode.DRIVING
    }).then((response) => {
      directionsRenderer.setDirections(response);
      
      const leg = response.routes[0].legs[0];
      
      // SAFETY CHECK: This prevents the crash you saw in the console
      if (typeof onRouteFound === 'function') {
        onRouteFound({
          distanceText: leg.distance.text,
          distanceValue: leg.distance.value,
          durationText: leg.duration.text
        });
      }
    }).catch(err => console.error("Directions error:", err));
  }, [directionsService, directionsRenderer, pickup, dropoff, onRouteFound]);

  return null;
};

export default RoutePreview;