import { MapContainer, TileLayer, Marker, Popup, useMap, WMSTileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function MapUpdater({ onMapLoad }) {
  const map = useMap();
  if (onMapLoad) onMapLoad(map);
  return null;
}

function MapView({ onMapClick, activeLayer, selectedLocation, analysisData, showFires }) {
  const getTileLayer = () => {
    switch (activeLayer) {
      case 'satellite':
        return {
          url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
          attribution: 'ESRI'
        };
      case 'terrain':
        return {
          url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
          attribution: 'OpenTopoMap'
        };
      default:
        return {
          url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
          attribution: 'OpenStreetMap'
        };
    }
  };

  const tileLayer = getTileLayer();

  const alertIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/marker-red-2x.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });

  const normalIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/marker-green-2x.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });

  const handleMapLoad = (map) => {
    window.mapInstance = map;
  };

  return (
    <MapContainer
      center={[13.0, 77.5]}
      zoom={9}
      scrollWheelZoom={true}
      style={{ height: '100vh', width: '100%' }}
      onClick={(e) => {
        onMapClick(e.latlng.lat, e.latlng.lng);
      }}
      preferCanvas={true}
    >
      <TileLayer url={tileLayer.url} attribution={tileLayer.attribution} />
      {showFires && (
        <WMSTileLayer
          url="https://gibs.earthdata.nasa.gov/wms/epsg3857/best/1.0.0/WMS"
          layers="VIIRS_SNPP_Thermal_Anomalies_375m"
          format="image/png"
          transparent={true}
          opacity={0.7}
          attribution="NASA GIBS"
        />
      )}
      <MapUpdater onMapLoad={handleMapLoad} />

      {selectedLocation && (
        <Marker
          position={[selectedLocation.lat, selectedLocation.lng]}
          icon={analysisData?.encroachment_detected ? alertIcon : normalIcon}
        >
          <Popup minWidth={250}>
            <div>
              <strong>Analysis Point</strong><br />
              Lat: {selectedLocation.lat.toFixed(4)}, Lng: {selectedLocation.lng.toFixed(4)}<br />
              <strong>Land Type:</strong> {analysisData?.land_type}<br />
              <strong>Vegetation:</strong> {analysisData?.vegetation_current}%<br />
              <strong style={{ color: analysisData?.risk_level === 'HIGH' ? '#cc0000' : analysisData?.risk_level === 'MEDIUM' ? '#ff9900' : '#00cc66' }}>
                Risk: {analysisData?.risk_level}
              </strong>
            </div>
          </Popup>
        </Marker>
      )}
    </MapContainer>
  );
}

export default MapView;