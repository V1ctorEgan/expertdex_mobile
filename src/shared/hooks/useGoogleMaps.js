// import { useState, useEffect } from "react";
// import loadGoogleMaps from "../utils/loadGoogleMaps";
// export const useGoogleMaps = () => {
//   const [isLoaded, setIsLoaded] = useState(false);
//   const [loadError, setLoadError] = useState(null);

//   useEffect(() => {
//     // Check if already loaded
//     if (window.google && window.google.maps) {
//       setIsLoaded(true);
//       return;
//     }

//     // Load Google Maps
//     loadGoogleMaps()
//       .then(() => {
//         setIsLoaded(true);
//       })
//       .catch((error) => {
//         console.error("Failed to load Google Maps:", error);
//         setLoadError(error);
//       });
//   }, []);

//   return { isLoaded, loadError };
// };

// export default useGoogleMaps;
