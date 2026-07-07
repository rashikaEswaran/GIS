export async function fetchElevation(lat, lng) {
  const url = `https://api.opentopodata.org/v1/aster30m?locations=${lat},${lng}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Elevation API: ${res.status}`);
  const data = await res.json();
  return parseElevation(data);
}

function parseElevation(data) {
  if (!data.results || data.results.length === 0) {
    return null;
  }
  const result = data.results[0];
  return {
    elevation_m: result.elevation,
    resolution: data.dataset
  };
}
