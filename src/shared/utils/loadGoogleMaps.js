// // Load Google Maps dynamically
// export const loadGoogleMaps = () => {
//   return new Promise((resolve, reject) => {
//     // Check if already loaded
//     if (window.google && window.google.maps) {
//       resolve(window.google.maps);
//       return;
//     }

//     // Create script element
//     const script = document.createElement("script");
//     const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;

//     script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places&loading=async`;
//     script.async = true;
//     script.defer = true;

//     script.onload = () => {
//       if (window.google && window.google.maps) {
//         resolve(window.google.maps);
//       } else {
//         reject(new Error("Google Maps failed to load"));
//       }
//     };

//     script.onerror = () => {
//       reject(new Error("Failed to load Google Maps script"));
//     };

//     document.head.appendChild(script);
//   });
// };

// export default loadGoogleMaps;
