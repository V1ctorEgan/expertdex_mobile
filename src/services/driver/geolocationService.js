/**
 * Driver Geolocation Service
 * - getCurrentPosition: Get current driver position once
 * - watchPosition: Continuously track driver position
 */

export function getCurrentPosition(options = {}) {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      return reject(new Error("Geolocation is not supported in this environment."));
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        console.log({ latitude, longitude, accuracy, timestamp: pos.timestamp });
        resolve({
          latitude,
          longitude,
          accuracy,
          timestamp: pos.timestamp,
        });
      },
      (err) => {
        console.error("Geolocation error:", err);
        reject(err);
      },
      options
    );
  });
}

export function watchPosition(onSuccess, onError, options = {}) {
  if (!navigator.geolocation) {
    const err = new Error("Geolocation is not supported in this environment.");
    onError?.(err);
    return null;
  }

  const watchId = navigator.geolocation.watchPosition(
    (pos) => {
      const { latitude, longitude, accuracy } = pos.coords;
      console.log({ latitude, longitude, accuracy, timestamp: pos.timestamp });
      onSuccess?.({
        latitude,
        longitude,
        accuracy,
        timestamp: pos.timestamp,
      });
    },
    (err) => {
      console.error("Geolocation watch error:", err);
      onError?.(err);
    },
    {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0,
      ...options,
    }
  );

  return watchId;
}

export function clearWatch(watchId) {
  if (watchId !== null && watchId !== undefined) {
    navigator.geolocation.clearWatch(watchId);
  }
}
