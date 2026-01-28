// let mapInstance = null;
// let markersArray = [];

// /**
//  * Initialize Google Map
//  * @param {string} containerId - The ID of the div to render the map
//  * @param {object} options - Map configuration options
//  * @returns {object} - Google Maps instance
//  */
// export const initializeMap = (containerId, options = {}) => {
//   const defaultOptions = {
//     center: { lat: 4.8156, lng: 7.0498 }, // Port Harcourt, Nigeria
//     zoom: 13,
//     disableDefaultUI: false,
//     zoomControl: true,
//     mapTypeControl: false,
//     scaleControl: true,
//     streetViewControl: false,
//     rotateControl: false,
//     fullscreenControl: true,
//     styles: [
//       // Custom map styling (optional)
//       {
//         featureType: "poi",
//         elementType: "labels",
//         stylers: [{ visibility: "off" }],
//       },
//     ],
//   };

//   const mapOptions = { ...defaultOptions, ...options };
//   const mapContainer = document.getElementById(containerId);

//   if (!mapContainer) {
//     console.error(`Map container with id "${containerId}" not found`);
//     return null;
//   }

//   // Check if Google Maps API is loaded
//   if (typeof google === "undefined" || !google.maps) {
//     console.error("Google Maps API not loaded");
//     return null;
//   }

//   try {
//     mapInstance = new google.maps.Map(mapContainer, mapOptions);
//     return mapInstance;
//   } catch (error) {
//     console.error("Error initializing map:", error);
//     return null;
//   }
// };

// /**
//  * Add a marker to the map
//  * @param {object} map - Google Maps instance
//  * @param {object} position - { lat, lng }
//  * @param {object} options - Marker options (title, icon, etc.)
//  * @returns {object} - Marker instance
//  */
// export const addMarker = (map, position, options = {}) => {
//   if (!map || typeof google === "undefined") return null;

//   const marker = new google.maps.Marker({
//     position,
//     map,
//     ...options,
//   });

//   markersArray.push(marker);
//   return marker;
// };

// /**
//  * Add pickup and dropoff markers
//  * @param {object} map - Google Maps instance
//  * @param {object} pickup - { lat, lng, address }
//  * @param {object} dropoff - { lat, lng, address }
//  */
// export const addRouteMarkers = (map, pickup, dropoff) => {
//   if (!map) return;

//   // Clear existing markers
//   clearMarkers();

//   // Add pickup marker (green)
//   if (pickup) {
//     addMarker(map, pickup.coordinates, {
//       title: "Pickup Location",
//       label: "A",
//       icon: {
//         path: google.maps.SymbolPath.CIRCLE,
//         scale: 10,
//         fillColor: "#22c55e",
//         fillOpacity: 1,
//         strokeColor: "#ffffff",
//         strokeWeight: 2,
//       },
//     });
//   }

//   // Add dropoff marker (red)
//   if (dropoff) {
//     addMarker(map, dropoff.coordinates, {
//       title: "Dropoff Location",
//       label: "B",
//       icon: {
//         path: google.maps.SymbolPath.CIRCLE,
//         scale: 10,
//         fillColor: "#ef4444",
//         fillOpacity: 1,
//         strokeColor: "#ffffff",
//         strokeWeight: 2,
//       },
//     });
//   }

//   // Fit map to show both markers
//   if (pickup && dropoff) {
//     const bounds = new google.maps.LatLngBounds();
//     bounds.extend(pickup.coordinates);
//     bounds.extend(dropoff.coordinates);
//     map.fitBounds(bounds);
//   }
// };

// /**
//  * Draw route between two points
//  * @param {object} map - Google Maps instance
//  * @param {object} origin - { lat, lng }
//  * @param {object} destination - { lat, lng }
//  * @returns {Promise} - Route data
//  */
// export const drawRoute = async (map, origin, destination) => {
//   if (!map || typeof google === "undefined") return null;

//   const directionsService = new google.maps.DirectionsService();
//   const directionsRenderer = new google.maps.DirectionsRenderer({
//     map,
//     suppressMarkers: true, // We'll add our own markers
//     polylineOptions: {
//       strokeColor: "#3b82f6",
//       strokeWeight: 5,
//       strokeOpacity: 0.8,
//     },
//   });

//   try {
//     const result = await directionsService.route({
//       origin,
//       destination,
//       travelMode: google.maps.TravelMode.DRIVING,
//     });

//     directionsRenderer.setDirections(result);

//     // Return route information
//     const route = result.routes[0];
//     const leg = route.legs[0];

//     return {
//       distance: leg.distance.text,
//       duration: leg.duration.text,
//       distanceValue: leg.distance.value, // in meters
//       durationValue: leg.duration.value, // in seconds
//     };
//   } catch (error) {
//     console.error("Error calculating route:", error);
//     return null;
//   }
// };

// /**
//  * Clear all markers from the map
//  */
// export const clearMarkers = () => {
//   markersArray.forEach((marker) => marker.setMap(null));
//   markersArray = [];
// };

// /**
//  * Get current user location
//  * @returns {Promise} - { lat, lng }
//  */
// export const getCurrentLocation = () => {
//   return new Promise((resolve, reject) => {
//     if (!navigator.geolocation) {
//       reject(new Error("Geolocation not supported"));
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         resolve({
//           lat: position.coords.latitude,
//           lng: position.coords.longitude,
//         });
//       },
//       (error) => {
//         reject(error);
//       },
//       {
//         enableHighAccuracy: true,
//         timeout: 5000,
//         maximumAge: 0,
//       },
//     );
//   });
// };

// /**
//  * Calculate distance between two points
//  * @param {object} point1 - { lat, lng }
//  * @param {object} point2 - { lat, lng }
//  * @returns {number} - Distance in kilometers
//  */
// export const calculateDistance = (point1, point2) => {
//   const R = 6371; // Earth's radius in km
//   const dLat = ((point2.lat - point1.lat) * Math.PI) / 180;
//   const dLng = ((point2.lng - point1.lng) * Math.PI) / 180;

//   const a =
//     Math.sin(dLat / 2) * Math.sin(dLat / 2) +
//     Math.cos((point1.lat * Math.PI) / 180) *
//       Math.cos((point2.lat * Math.PI) / 180) *
//       Math.sin(dLng / 2) *
//       Math.sin(dLng / 2);

//   const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
//   const distance = R * c;

//   return distance;
// };

// /**
//  * Geocode an address to coordinates
//  * @param {string} address - Address to geocode
//  * @returns {Promise} - { lat, lng }
//  */
// export const geocodeAddress = async (address) => {
//   if (typeof google === "undefined") {
//     throw new Error("Google Maps API not loaded");
//   }

//   const geocoder = new google.maps.Geocoder();

//   try {
//     const result = await geocoder.geocode({ address });
//     if (result.results && result.results.length > 0) {
//       const location = result.results[0].geometry.location;
//       return {
//         lat: location.lat(),
//         lng: location.lng(),
//       };
//     }
//     throw new Error("No results found");
//   } catch (error) {
//     console.error("Geocoding error:", error);
//     throw error;
//   }
// };

// /**
//  * Reverse geocode coordinates to address
//  * @param {object} location - { lat, lng }
//  * @returns {Promise} - Address string
//  */
// export const reverseGeocode = async (location) => {
//   if (typeof google === "undefined") {
//     throw new Error("Google Maps API not loaded");
//   }

//   const geocoder = new google.maps.Geocoder();

//   try {
//     const result = await geocoder.geocode({ location });
//     if (result.results && result.results.length > 0) {
//       return result.results[0].formatted_address;
//     }
//     throw new Error("No results found");
//   } catch (error) {
//     console.error("Reverse geocoding error:", error);
//     throw error;
//   }
// };

// export default {
//   initializeMap,
//   addMarker,
//   addRouteMarkers,
//   drawRoute,
//   clearMarkers,
//   getCurrentLocation,
//   calculateDistance,
//   geocodeAddress,
//   reverseGeocode,
// };
