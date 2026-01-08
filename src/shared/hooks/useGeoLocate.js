import { useState } from "react";

export const useGeolocation = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getPosition = () => {
    return new Promise((resolve, reject) => {
      setLoading(true);
      if (!navigator.geolocation) {
        const err = "Geolocation is not supported by your browser";
        setError(err);
        reject(err);
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLoading(false);
          resolve({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (err) => {
          setLoading(false);
          setError(err.message);
          reject(err);
        }
      );
    });
  };

  return { getPosition, loading, error };
};
