import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MapView from './MapView';
import SidebarPanel from './SidebarPanel';
import { analyzeLocation } from '../../services/analysisService';
import { BarChart3, Flame } from 'lucide-react';

function Dashboard({ sidebarOpen }) {
  const navigate = useNavigate();
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [analysisData, setAnalysisData] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeLayer, setActiveLayer] = useState('street');
  const [selectedYear, setSelectedYear] = useState(2025);
  const [showFires, setShowFires] = useState(false);
  const [showAlerts, setShowAlerts] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);

  useEffect(() => {
    if (searchQuery.length <= 2) return;

    const fetchLocation = async () => {
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&limit=5`
        );
        const data = await response.json();
        setSearchResults(data);
        setShowSearchResults(true);
      } catch (error) {
        console.error('Search error:', error);
      }
    };
    const timeoutId = setTimeout(fetchLocation, 500);
    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const runAnalysis = async (lat, lng) => {
    setIsAnalyzing(true);
    setAnalysisData(null);
    try {
      const analysis = await analyzeLocation(lat, lng);
      setAnalysisData(analysis);
    } catch (err) {
      console.error('Analysis failed:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleLocationSearch = (item) => {
    const lat = parseFloat(item.lat);
    const lon = parseFloat(item.lon);

    setSelectedLocation({ lat, lng: lon });
    setSearchQuery(item.display_name);
    setShowSearchResults(false);

    window.mapInstance?.flyTo([lat, lon], 14);
    runAnalysis(lat, lon);
  };

  const handleMapClick = (lat, lng) => {
    setSelectedLocation({ lat, lng });
    runAnalysis(lat, lng);
  };

  return (
    <>
      <SidebarPanel
        isOpen={sidebarOpen}
        selectedLocation={selectedLocation}
        analysisData={analysisData}
        isAnalyzing={isAnalyzing}
        selectedYear={selectedYear}
        onYearChange={setSelectedYear}
        showAlerts={showAlerts}
        onToggleAlerts={() => setShowAlerts(!showAlerts)}
      />

      <div style={{ flex: 1, position: 'relative', background: '#0a1628', minHeight: '100vh' }}>
        {/* Search Bar */}
        <div style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 1000, width: '350px' }}>
          <div className="card" style={{ padding: '0', minWidth: '350px' }}>
            <div style={{ display: 'flex', padding: '12px', gap: '10px' }}>
              <span style={{ fontSize: '20px' }}>🔍</span>
              <input
                type="text"
                placeholder="Search places, cities, or addresses..."
                value={searchQuery}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchQuery(val);
                  if (val.length <= 2) {
                    setShowSearchResults(false);
                    setSearchResults([]);
                  }
                }}
                style={{ flex: 1, background: 'transparent', border: 'none', color: '#e8e8e8', fontSize: '14px', outline: 'none' }}
              />
            </div>
            {showSearchResults && searchResults.length > 0 && (
              <div style={{ maxHeight: '300px', overflowY: 'auto', borderTop: '1px solid #2a4a6a' }}>
                {searchResults.map((result, index) => (
                  <div
                    key={index}
                    onClick={() => handleLocationSearch(result)}
                    style={{ padding: '12px 16px', cursor: 'pointer', borderBottom: '1px solid #1a3a5a', color: '#e8e8e8', fontSize: '13px' }}
                    className="hover-item"
                  >
                    <strong style={{ color: '#00aa44' }}>{result.name || result.display_name.split(',')[0]}</strong>
                    <p style={{ margin: '4px 0 0', color: '#a0a0a0', fontSize: '11px' }}>{result.display_name}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Map */}
        <MapView onMapClick={handleMapClick} activeLayer={activeLayer} selectedLocation={selectedLocation} analysisData={analysisData} showFires={showFires} />

        {/* Top-right Controls */}
        <div style={{ position: 'absolute', top: '20px', right: '20px', zIndex: 1000, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {/* Layer Switcher */}
          <div className="card" style={{ padding: '12px', minWidth: '140px' }}>
            <p style={{ color: '#a0a0a0', fontSize: '12px', marginBottom: '8px', fontWeight: '500' }}>MAP LAYER</p>
            <button onClick={() => setActiveLayer('satellite')} style={{ width: '100%', padding: '10px', marginBottom: '6px', border: activeLayer === 'satellite' ? '2px solid #00aa44' : '2px solid transparent', background: activeLayer === 'satellite' ? 'rgba(0,170,68,0.2)' : 'rgba(255,255,255,0.05)', color: '#e8e8e8', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}>🛰️ Satellite</button>
            <button onClick={() => setActiveLayer('street')} style={{ width: '100%', padding: '10px', marginBottom: '6px', border: activeLayer === 'street' ? '2px solid #0066cc' : '2px solid transparent', background: activeLayer === 'street' ? 'rgba(0,102,204,0.2)' : 'rgba(255,255,255,0.05)', color: '#e8e8e8', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}>🗺️ Street</button>
            <button onClick={() => setActiveLayer('terrain')} style={{ width: '100%', padding: '10px', border: activeLayer === 'terrain' ? '2px solid #ff9900' : '2px solid transparent', background: activeLayer === 'terrain' ? 'rgba(255,153,0,0.2)' : 'rgba(255,255,255,0.05)', color: '#e8e8e8', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}>🏔️ Terrain</button>
          </div>
          {/* Fire Layer Toggle */}
          <div className="card" style={{ padding: '8px' }}>
            <button
              onClick={() => setShowFires(!showFires)}
              style={{
                width: '100%',
                padding: '10px',
                border: showFires ? '2px solid #ff4400' : '2px solid transparent',
                background: showFires ? 'rgba(255,68,0,0.2)' : 'rgba(255,255,255,0.05)',
                color: showFires ? '#ff4400' : '#e8e8e8',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '13px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px'
              }}
            >
              <Flame size={16} /> FIRES {showFires ? 'ON' : 'OFF'}
            </button>
          </div>
          {/* Analytics Button */}
          <div className="card" style={{ padding: '8px' }}>
            <button
              onClick={() => navigate('/analytics')}
              style={{
                width: '100%',
                padding: '10px',
                border: '2px solid transparent',
                background: 'rgba(0,102,204,0.2)',
                color: '#66ccff',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '13px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px'
              }}
            >
              <BarChart3 size={16} /> ANALYTICS
            </button>
          </div>
        </div>

        {/* Legend */}
        <div style={{ position: 'absolute', bottom: '20px', right: '20px', zIndex: 1000 }}>
          <div className="card" style={{ padding: '14px', minWidth: '180px' }}>
            <p style={{ color: '#a0a0a0', fontSize: '11px', marginBottom: '10px', fontWeight: '600', textTransform: 'uppercase' }}>Risk Level</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <div style={{ width: '16px', height: '16px', background: '#00cc66', borderRadius: '4px' }} />
              <span style={{ fontSize: '12px' }}>Low Risk</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <div style={{ width: '16px', height: '16px', background: '#ff9900', borderRadius: '4px' }} />
              <span style={{ fontSize: '12px' }}>Medium Risk</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '16px', height: '16px', background: '#cc0000', borderRadius: '4px' }} />
              <span style={{ fontSize: '12px' }}>High Risk</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;