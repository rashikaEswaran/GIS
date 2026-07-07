// Mock geospatial dataset for GeoWatch AI
// Simulates real GeoJSON structure from Sentinel/Landsat data

export const forestZones = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {
        parcel_id: 'FZ-001',
        name: 'Northern Forest Reserve',
        area_hectares: 1250,
        forest_type: 'Tropical Deciduous',
        protection_level: 'High',
        last_survey: '2025-03-15'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [78.45, 12.85],
          [78.52, 12.85],
          [78.55, 12.90],
          [78.52, 12.95],
          [78.45, 12.92],
          [78.45, 12.85]
        ]]
      }
    },
    {
      type: 'Feature',
      properties: {
        parcel_id: 'FZ-002',
        name: 'Eastern Wildlife Sanctuary',
        area_hectares: 890,
        forest_type: 'Evergreen',
        protection_level: 'Critical',
        last_survey: '2025-04-20'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [78.58, 12.78],
          [78.65, 12.78],
          [78.68, 12.82],
          [78.63, 12.88],
          [78.58, 12.85],
          [78.58, 12.78]
        ]]
      }
    },
    {
      type: 'Feature',
      properties: {
        parcel_id: 'FZ-003',
        name: 'Southern Conservation Area',
        area_hectares: 654,
        forest_type: 'Semi-Evergreen',
        protection_level: 'Medium',
        last_survey: '2025-02-10'
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [78.38, 12.70],
          [78.45, 12.70],
          [78.48, 12.75],
          [78.42, 12.80],
          [78.38, 12.76],
          [78.38, 12.70]
        ]]
      }
    }
  ]
};

export const changeDetectionData = [
  {
    parcel_id: 'FZ-001',
    location: { lat: 12.88, lng: 78.49 },
    land_type: 'Forest',
    vegetation_2022: 94,
    vegetation_2023: 91,
    vegetation_2024: 87,
    vegetation_2025: 82,
    change_detected: true,
    vegetation_loss: 12,
    risk_level: 'MEDIUM'
  },
  {
    parcel_id: 'FZ-002',
    location: { lat: 12.82, lng: 78.62 },
    land_type: 'Forest',
    vegetation_2022: 97,
    vegetation_2023: 95,
    vegetation_2024: 78,
    vegetation_2025: 65,
    change_detected: true,
    vegetation_loss: 32,
    risk_level: 'HIGH'
  },
  {
    parcel_id: 'FZ-003',
    location: { lat: 12.74, lng: 78.43 },
    land_type: 'Forest',
    vegetation_2022: 89,
    vegetation_2023: 88,
    vegetation_2024: 87,
    vegetation_2025: 85,
    change_detected: false,
    vegetation_loss: 4,
    risk_level: 'LOW'
  },
  {
    parcel_id: 'UR-001',
    location: { lat: 12.92, lng: 78.55 },
    land_type: 'Urban',
    vegetation_2022: 25,
    vegetation_2023: 22,
    vegetation_2024: 18,
    vegetation_2025: 15,
    change_detected: true,
    vegetation_loss: 10,
    risk_level: 'LOW'
  },
  {
    parcel_id: 'AG-001',
    location: { lat: 12.72, lng: 78.40 },
    land_type: 'Agriculture',
    vegetation_2022: 45,
    vegetation_2023: 48,
    vegetation_2024: 52,
    vegetation_2025: 55,
    change_detected: true,
    vegetation_loss: -10,
    risk_level: 'LOW'
  },
  {
    parcel_id: 'EN-001',
    location: { lat: 12.86, lng: 78.51 },
    land_type: 'Forest',
    vegetation_2022: 92,
    vegetation_2025: 71,
    new_structures: true,
    change_detected: true,
    vegetation_loss: 21,
    risk_level: 'HIGH'
  }
];

export const waterBodies = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { name: 'Lake Serenity', type: 'Lake' },
      geometry: {
        type: 'Point',
        coordinates: [78.47, 12.76]
      }
    },
    {
      type: 'Feature',
      properties: { name: 'River Valley', type: 'River' },
      geometry: {
        type: 'LineString',
        coordinates: [[78.50, 12.90], [78.52, 12.85], [78.54, 12.80]]
      }
    }
  ]
};

export const YEARS = [2022, 2023, 2024, 2025];

export function getVegetationForYear(parcelId, year) {
  const parcel = changeDetectionData.find(p => p.parcel_id === parcelId);
  if (!parcel) return null;
  const key = `vegetation_${year}`;
  return parcel[key] ?? null;
}

export const alertsData = [
  {
    id: 'ALT-001',
    type: 'encroachment',
    severity: 'HIGH',
    location: { lat: 12.86, lng: 78.51 },
    title: 'Forest Encroachment Detected',
    description: 'New construction detected in Eastern Wildlife Sanctuary buffer zone',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    status: 'active'
  },
  {
    id: 'ALT-002',
    type: 'fire',
    severity: 'HIGH',
    location: { lat: 12.91, lng: 78.58 },
    title: 'Fire Hotspot Detected',
    description: 'VIIRS thermal anomaly detected near Northern Forest Reserve',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    status: 'active'
  },
  {
    id: 'ALT-003',
    type: 'deforestation',
    severity: 'MEDIUM',
    location: { lat: 12.82, lng: 78.62 },
    title: 'Rapid Deforestation Alert',
    description: '32% vegetation loss detected in Eastern Wildlife Sanctuary over 3 years',
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    status: 'active'
  },
  {
    id: 'ALT-004',
    type: 'mining',
    severity: 'MEDIUM',
    location: { lat: 12.76, lng: 78.45 },
    title: 'Suspected Illegal Mining',
    description: 'Unregistered excavation activity near Southern Conservation Area',
    timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
    status: 'active'
  },
  {
    id: 'ALT-005',
    type: 'weather',
    severity: 'LOW',
    location: { lat: 12.88, lng: 78.49 },
    title: 'Extreme Weather Warning',
    description: 'Heavy rainfall expected in Northern Forest Reserve region',
    timestamp: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
    status: 'active'
  }
];

export const analyticsSummary = {
  total_area_monitored_ha: 2794,
  active_alerts: alertsData.filter(a => a.status === 'active').length,
  total_encroachments: 12,
  avg_vegetation_loss: 14.7,
  high_risk_zones: 2,
  satellites_active: 3,
  last_data_refresh: new Date().toISOString()
};

export const infrastructureData = {
  roads: [
    { name: 'NH-44', type: 'Highway', coordinates: [[78.40, 12.85], [78.60, 12.85]] },
    { name: 'Forest Road A', type: 'Local', coordinates: [[78.48, 12.80], [78.55, 12.90]] }
  ],
  settlements: [
    { name: 'Village Alpha', population: 1200, coordinates: [78.56, 12.93] },
    { name: 'Town Center', population: 5400, coordinates: [78.43, 12.72] }
  ]
};

// Generate mock analysis for any clicked coordinate
export const generateMockAnalysis = (lat, lng) => {
  // Simple zone-based classification
  const isNearForest = (
    (lng > 78.45 && lng < 78.55 && lat > 12.80 && lat < 12.95) ||
    (lng > 78.58 && lng < 78.68 && lat > 12.75 && lat < 12.90)
  );

  const isUrban = (
    lng > 78.52 && lng < 78.60 && lat > 12.88 && lat < 12.96
  );

  const isWater = (
    (lng > 78.45 && lng < 78.50 && lat > 12.72 && lat < 12.80)
  );

  let landType = 'Agriculture';
  let vegetation = 55;
  let riskLevel = 'LOW';
  let description = 'Agricultural land with moderate vegetation';

  if (isNearForest) {
    landType = 'Forest';
    vegetation = Math.floor(Math.random() * 30) + 65;
    description = 'Dense forest cover with rich biodiversity';
    if (vegetation < 80) {
      riskLevel = 'MEDIUM';
      description = 'Forest area showing signs of degradation';
    }
  } else if (isUrban) {
    landType = 'Urban';
    vegetation = Math.floor(Math.random() * 20) + 10;
    description = 'Developed area with limited green spaces';
    riskLevel = 'LOW';
  } else if (isWater) {
    landType = 'Water';
    vegetation = 5;
    description = 'Water body - lake or reservoir';
    riskLevel = 'LOW';
  }

  const pastVegetation = vegetation + Math.floor(Math.random() * 15) - 5;
  const change = vegetation - pastVegetation;

  return {
    location: { lat, lng },
    land_type: landType,
    vegetation_current: vegetation,
    vegetation_past: pastVegetation,
    vegetation_change: change,
    green_cover_percentage: landType === 'Forest' ? vegetation : Math.floor(vegetation * 0.7),
    risk_level: riskLevel,
    description,
    nearby_features: [],
    encroachment_detected: riskLevel === 'HIGH' || (landType === 'Forest' && change < -15),
    analysis_date: new Date().toISOString().split('T')[0]
  };
};