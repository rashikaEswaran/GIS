export async function fetchNearbyFeatures(lat, lng, radius = 2000) {
  const query = `[out:json][timeout:10];
  (
    node["building"](around:${radius},${lat},${lng});
    way["building"](around:${radius},${lat},${lng});
    node["highway"](around:${radius},${lat},${lng});
    way["highway"](around:${radius},${lat},${lng});
    node["natural"="water"](around:${radius},${lat},${lng});
    way["natural"="water"](around:${radius},${lat},${lng});
    node["landuse"="forest"](around:${radius},${lat},${lng});
    way["landuse"="forest"](around:${radius},${lat},${lng});
    node["amenity"](around:${radius},${lat},${lng});
    way["amenity"](around:${radius},${lat},${lng});
  );
  out body;`;

  const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Overpass API: ${res.status}`);
  const data = await res.json();
  return parseFeatures(data.elements);
}

function parseFeatures(elements) {
  const roads = new Set();
  const buildings = [];
  const water = [];
  const forests = [];
  const amenities = [];

  for (const el of elements) {
    const tags = el.tags || {};
    if (tags.highway) {
      roads.add(tags.name || tags.highway);
    }
    if (tags.building) {
      buildings.push(tags.name || tags.building);
    }
    if (tags.natural === 'water') {
      water.push(tags.name || 'Water body');
    }
    if (tags.landuse === 'forest') {
      forests.push(tags.name || 'Forest area');
    }
    if (tags.amenity) {
      amenities.push(tags.name || tags.amenity);
    }
  }

  return {
    roads: [...roads].slice(0, 10),
    buildings: buildings.slice(0, 10),
    water_bodies: water.slice(0, 5),
    forest_areas: forests.slice(0, 5),
    amenities: amenities.slice(0, 10),
    total: elements.length
  };
}

export async function fetchReverseGeocode(lat, lng) {
  const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=14`;
  const res = await fetch(url);
  if (!res.ok) return null;
  return res.json();
}
