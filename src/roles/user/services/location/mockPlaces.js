const MOCK_PLACES = [
  { id: 1, name: "Market Square", address: "Choba, Rivers State", lat: 4.8156, lng: 7.0498 },
  { id: 2, name: "GRA Mall", address: "Port Harcourt", lat: 4.814, lng: 7.049 },
  { id: 3, name: "University Gate", address: "Choba", lat: 4.812, lng: 7.050 },
  { id: 4, name: "Elemen Market", address: "Eneka", lat: 4.830, lng: 7.040 },
  { id: 5, name: "City Port", address: "Market Road", lat: 4.820, lng: 7.030 },
  { id: 6, name: "Riverside Park", address: "GRA", lat: 4.825, lng: 7.060 },
];

export function filterPlaces(query) {
  if (!query || !query.trim()) return MOCK_PLACES.slice(0, 5);
  const q = query.toLowerCase();
  return MOCK_PLACES.filter((p) => p.name.toLowerCase().includes(q) || p.address.toLowerCase().includes(q)).slice(0, 5);
}

export default MOCK_PLACES;
