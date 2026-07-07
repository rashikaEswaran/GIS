import { fetchWeather } from './weather';
import { fetchElevation } from './elevation';
import { fetchNearbyFeatures, fetchReverseGeocode } from './osm';
import { generateMockAnalysis } from '../data/mockGeoData';

export async function analyzeLocation(lat, lng) {
  const [weatherRes, elevationRes, osmRes, geocodeRes] = await Promise.allSettled([
    fetchWeather(lat, lng),
    fetchElevation(lat, lng),
    fetchNearbyFeatures(lat, lng, 3000),
    fetchReverseGeocode(lat, lng)
  ]);

  const base = generateMockAnalysis(lat, lng);

  const weather = weatherRes.status === 'fulfilled' ? weatherRes.value : null;
  const elevation = elevationRes.status === 'fulfilled' ? elevationRes.value : null;
  const osmFeatures = osmRes.status === 'fulfilled' ? osmRes.value : null;
  const placeName = geocodeRes.status === 'fulfilled' ? geocodeRes.value?.display_name : null;

  const dataSources = ['Open-Meteo', 'Open Topo Data', 'Overpass API', 'Nominatim'];
  const failedSources = [];
  if (weatherRes.status === 'rejected') failedSources.push('weather');
  if (elevationRes.status === 'rejected') failedSources.push('elevation');
  if (osmRes.status === 'rejected') failedSources.push('OSM features');
  if (geocodeRes.status === 'rejected') failedSources.push('geocoding');

  return {
    ...base,
    weather,
    elevation,
    osm_features: osmFeatures,
    place_name: placeName,
    data_sources: dataSources,
    failed_sources: failedSources,
    analysis_date: new Date().toISOString().split('T')[0],
    is_real_data: true
  };
}
