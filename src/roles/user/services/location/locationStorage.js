const KEYS = {
  coords: "findhaul:user-coords",
  pickup: "findhaul:pickup-location",
  dropoff: "findhaul:dropoff-location",
  dropoffCoords: "findhaul:dropoff-coords",
  recent: "recentLocations",
  hasSeen: "hasSeenLocationOverlay",
};

export function saveCoords(coords) {
  localStorage.setItem(KEYS.coords, JSON.stringify(coords));
}

export function getCoords() {
  try {
    return JSON.parse(localStorage.getItem(KEYS.coords));
  } catch {
    return null;
  }
}

export function savePickup(address) {
  localStorage.setItem(KEYS.pickup, address);
}

export function getPickup() {
  return localStorage.getItem(KEYS.pickup) || "";
}

export function saveDropoff(address) {
  localStorage.setItem(KEYS.dropoff, address);
}

export function getDropoff() {
  return localStorage.getItem(KEYS.dropoff) || "";
}

export function saveDropoffCoords(coords) {
  localStorage.setItem(KEYS.dropoffCoords, JSON.stringify(coords));
}

export function getDropoffCoords() {
  try {
    return JSON.parse(localStorage.getItem(KEYS.dropoffCoords));
  } catch {
    return null;
  }
}

export function saveRecent(list = []) {
  localStorage.setItem(KEYS.recent, JSON.stringify(list));
}

export function getRecent() {
  try {
    return JSON.parse(localStorage.getItem(KEYS.recent)) || [];
  } catch {
    return [];
  }
}

export function setHasSeenLocationOverlay() {
  localStorage.setItem(KEYS.hasSeen, "true");
}

export function getHasSeenLocationOverlay() {
  return !!localStorage.getItem(KEYS.hasSeen);
}
