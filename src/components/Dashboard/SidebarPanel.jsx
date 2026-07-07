import { useState, useEffect } from 'react';
import { MapPin, TreePine, TrendingDown, AlertTriangle, Activity, Thermometer, Cloud, Wind, Mountain, Building2, Loader2, Bell, BellOff, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { YEARS, alertsData } from '../../data/mockGeoData';

function SidebarPanel({ isOpen, selectedLocation, analysisData, isAnalyzing, selectedYear, onYearChange, showAlerts, onToggleAlerts }) {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setCurrentTime(Date.now()), 60000);
    return () => clearInterval(id);
  }, []);
  if (!isOpen) {
    return (
      <div style={{
        width: '0',
        overflow: 'hidden',
        transition: 'width 0.3s ease'
      }} />
    );
  }

  return (
    <div style={{
      width: '380px',
      minWidth: '380px',
      background: 'linear-gradient(180deg, #0f3460 0%, #16213e 100%)',
      borderRight: '1px solid #2a4a6a',
      overflow: 'auto',
      display: isOpen ? 'block' : 'none',
      flexShrink: 0
    }}>
      <div style={{ padding: '20px' }}>
        {selectedLocation ? (
          <>
            {/* Location Header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '20px',
              paddingBottom: '15px',
              borderBottom: '1px solid #2a4a6a'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: 'linear-gradient(135deg, #0066cc 0%, #00aa44 100%)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <MapPin size={20} color="white" />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h2 style={{
                  color: '#e8e8e8',
                  fontSize: '18px',
                  fontWeight: '600',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}>
                  Location Analysis
                </h2>
                <p style={{
                  color: '#a0a0a0',
                  fontSize: '11px',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}>
                  {analysisData?.place_name || `${selectedLocation.lat.toFixed(4)}°N, ${selectedLocation.lng.toFixed(4)}°E`}
                </p>
              </div>
            </div>

            {/* Header Actions */}
            <div style={{
              display: 'flex',
              gap: '8px',
              marginBottom: '16px'
            }}>
              <button
                onClick={() => navigate('/analytics')}
                className="btn"
                style={{
                  flex: 1,
                  background: 'rgba(0,102,204,0.2)',
                  color: '#66ccff',
                  padding: '8px',
                  fontSize: '12px',
                  border: '1px solid #0066cc'
                }}
              >
                📊 Analytics
              </button>
              <button
                onClick={onToggleAlerts}
                className="btn"
                style={{
                  flex: 1,
                  background: showAlerts ? 'rgba(255,68,0,0.15)' : 'rgba(255,255,255,0.05)',
                  color: showAlerts ? '#ff4400' : '#a0a0a0',
                  padding: '8px',
                  fontSize: '12px',
                  border: showAlerts ? '1px solid #ff4400' : '1px solid transparent'
                }}
              >
                {showAlerts ? <Bell size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> : <BellOff size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} />}
                {showAlerts ? `${alertsData.filter(a => a.status === 'active').length} Alerts` : 'Alerts Off'}
              </button>
            </div>

            {/* Year Slider */}
            <div className="card" style={{
              marginBottom: '16px',
              padding: '14px',
              background: 'rgba(255,255,255,0.03)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#a0a0a0', fontSize: '12px', fontWeight: '500' }}>TIMELINE</span>
                <span style={{ color: '#00aa44', fontSize: '14px', fontWeight: '700' }}>{selectedYear}</span>
              </div>
              <input
                type="range"
                min={YEARS[0]}
                max={YEARS[YEARS.length - 1]}
                value={selectedYear}
                onChange={(e) => onYearChange(parseInt(e.target.value))}
                style={{
                  width: '100%',
                  height: '6px',
                  appearance: 'none',
                  background: 'linear-gradient(90deg, #ff9900 0%, #cc0000 100%)',
                  borderRadius: '3px',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
                {YEARS.map(y => (
                  <span
                    key={y}
                    onClick={() => onYearChange(y)}
                    style={{
                      fontSize: '11px',
                      color: selectedYear === y ? '#00aa44' : '#666',
                      cursor: 'pointer',
                      fontWeight: selectedYear === y ? '700' : '400'
                    }}
                  >
                    {y}
                  </span>
                ))}
              </div>
            </div>

            {isAnalyzing && !analysisData && (
              <div className="card" style={{
                textAlign: 'center',
                padding: '32px',
                background: 'rgba(255,255,255,0.03)'
              }}>
                <Loader2 size={32} color="#0066cc" style={{ animation: 'spin 1s linear infinite', marginBottom: '12px' }} />
                <p style={{ color: '#a0a0a0', fontSize: '13px' }}>
                  Fetching real-time data...
                </p>
                <p style={{ color: '#666', fontSize: '11px', marginTop: '4px' }}>
                  Weather · Elevation · OSM Features
                </p>
              </div>
            )}

            {analysisData && (
              <>
                {/* Land Type Card */}
                <div className="card" style={{
                  marginBottom: '16px',
                  background: 'rgba(255,255,255,0.03)'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '12px'
                  }}>
                    <TreePine size={20} color="#00aa44" />
                    <h3 style={{
                      color: '#e8e8e8',
                      fontSize: '14px',
                      fontWeight: '600'
                    }}>
                      Land Classification
                    </h3>
                  </div>
                  <div style={{
                    background: 'rgba(0, 170, 68, 0.2)',
                    padding: '12px',
                    borderRadius: '8px',
                    textAlign: 'center'
                  }}>
                    <span style={{
                      color: '#00aa44',
                      fontSize: '24px',
                      fontWeight: '700'
                    }}>
                      {analysisData.land_type || 'N/A'}
                    </span>
                  </div>
                </div>

                {/* Weather Card — Real data from Open-Meteo */}
                {analysisData.weather && (
                  <div className="card" style={{
                    marginBottom: '16px',
                    background: 'rgba(255,255,255,0.03)'
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      marginBottom: '12px'
                    }}>
                      <Cloud size={20} color="#0066cc" />
                      <h3 style={{
                        color: '#e8e8e8',
                        fontSize: '14px',
                        fontWeight: '600'
                      }}>
                        Weather Conditions
                      </h3>
                      <span style={{ marginLeft: 'auto', fontSize: '11px', color: '#666' }}>
                        Real-time
                      </span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                      <div style={{ background: 'rgba(0,102,204,0.1)', padding: '10px', borderRadius: '8px', textAlign: 'center' }}>
                        <Thermometer size={14} color="#ff9900" style={{ marginBottom: '4px' }} />
                        <p style={{ color: '#ff9900', fontSize: '18px', fontWeight: '700' }}>
                          {analysisData.weather.temperature}°
                        </p>
                        <p style={{ color: '#a0a0a0', fontSize: '10px' }}>Temperature</p>
                      </div>
                      <div style={{ background: 'rgba(0,102,204,0.1)', padding: '10px', borderRadius: '8px', textAlign: 'center' }}>
                        <Wind size={14} color="#66ccff" style={{ marginBottom: '4px' }} />
                        <p style={{ color: '#66ccff', fontSize: '18px', fontWeight: '700' }}>
                          {analysisData.weather.wind_speed}
                        </p>
                        <p style={{ color: '#a0a0a0', fontSize: '10px' }}>Wind km/h</p>
                      </div>
                      <div style={{ background: 'rgba(0,102,204,0.1)', padding: '10px', borderRadius: '8px', textAlign: 'center' }}>
                        <span style={{ fontSize: '16px', fontWeight: '700', color: '#66ccff' }}>
                          {analysisData.weather.humidity}%
                        </span>
                        <p style={{ color: '#a0a0a0', fontSize: '10px', marginTop: '2px' }}>Humidity</p>
                      </div>
                      <div style={{ background: 'rgba(0,102,204,0.1)', padding: '10px', borderRadius: '8px', textAlign: 'center' }}>
                        <span style={{ fontSize: '16px', fontWeight: '700', color: '#66ccff' }}>
                          {analysisData.weather.precipitation ?? 0} mm
                        </span>
                        <p style={{ color: '#a0a0a0', fontSize: '10px', marginTop: '2px' }}>Precipitation</p>
                      </div>
                    </div>
                    <p style={{
                      color: '#a0a0a0',
                      fontSize: '12px',
                      marginTop: '8px',
                      textAlign: 'center'
                    }}>
                      {analysisData.weather.condition}
                    </p>
                  </div>
                )}

                {/* Elevation Card — Real data from Open Topo Data */}
                {analysisData.elevation && (
                  <div className="card" style={{
                    marginBottom: '16px',
                    background: 'rgba(255,255,255,0.03)'
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      marginBottom: '12px'
                    }}>
                      <Mountain size={20} color="#ff9900" />
                      <h3 style={{
                        color: '#e8e8e8',
                        fontSize: '14px',
                        fontWeight: '600'
                      }}>
                        Elevation
                      </h3>
                    </div>
                    <div style={{
                      background: 'rgba(255, 153, 0, 0.15)',
                      padding: '12px',
                      borderRadius: '8px',
                      textAlign: 'center'
                    }}>
                      <span style={{
                        color: '#ff9900',
                        fontSize: '28px',
                        fontWeight: '700'
                      }}>
                        {analysisData.elevation.elevation_m > 0 ? '+' : ''}{analysisData.elevation.elevation_m.toFixed(1)} m
                      </span>
                    </div>
                  </div>
                )}

                {/* OSM Nearby Features — Real data from Overpass API */}
                {analysisData.osm_features && (
                  <div className="card" style={{
                    marginBottom: '16px',
                    background: 'rgba(255,255,255,0.03)'
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      marginBottom: '12px'
                    }}>
                      <Building2 size={20} color="#00aa44" />
                      <h3 style={{
                        color: '#e8e8e8',
                        fontSize: '14px',
                        fontWeight: '600'
                      }}>
                        Nearby Features
                      </h3>
                      <span style={{ marginLeft: 'auto', fontSize: '11px', color: '#666' }}>
                        OpenStreetMap
                      </span>
                    </div>
                    {analysisData.osm_features.roads.length > 0 && (
                      <div style={{ marginBottom: '8px' }}>
                        <p style={{ color: '#a0a0a0', fontSize: '11px', marginBottom: '4px', fontWeight: '500' }}>ROADS</p>
                        {analysisData.osm_features.roads.slice(0, 5).map((r, i) => (
                          <div key={i} style={{
                            padding: '4px 8px',
                            background: 'rgba(255,255,255,0.05)',
                            borderRadius: '4px',
                            marginBottom: '3px',
                            fontSize: '12px',
                            color: '#e8e8e8'
                          }}>
                            🛣️ {r}
                          </div>
                        ))}
                      </div>
                    )}
                    {analysisData.osm_features.buildings.length > 0 && (
                      <div style={{ marginBottom: '8px' }}>
                        <p style={{ color: '#a0a0a0', fontSize: '11px', marginBottom: '4px', fontWeight: '500' }}>BUILDINGS</p>
                        <p style={{ color: '#e8e8e8', fontSize: '12px' }}>
                          {analysisData.osm_features.buildings.slice(0, 5).join(', ')}
                        </p>
                      </div>
                    )}
                    {analysisData.osm_features.water_bodies.length > 0 && (
                      <div>
                        <p style={{ color: '#a0a0a0', fontSize: '11px', marginBottom: '4px', fontWeight: '500' }}>WATER BODIES</p>
                        <p style={{ color: '#e8e8e8', fontSize: '12px' }}>
                          {analysisData.osm_features.water_bodies.slice(0, 5).join(', ')}
                        </p>
                      </div>
                    )}
                    {analysisData.osm_features.roads.length === 0 && analysisData.osm_features.buildings.length === 0 && (
                      <p style={{ color: '#666', fontSize: '12px', textAlign: 'center' }}>
                        No features found in this area
                      </p>
                    )}
                  </div>
                )}

                {/* Vegetation Analysis */}
                <div className="card" style={{
                  marginBottom: '16px',
                  background: 'rgba(255,255,255,0.03)'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '15px'
                  }}>
                    <Activity size={20} color="#0066cc" />
                    <h3 style={{
                      color: '#e8e8e8',
                      fontSize: '14px',
                      fontWeight: '600'
                    }}>
                      Vegetation Analysis
                    </h3>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <div style={{
                      background: 'rgba(0, 102, 204, 0.15)',
                      padding: '12px',
                      borderRadius: '8px',
                      textAlign: 'center'
                    }}>
                      <p style={{ color: '#a0a0a0', fontSize: '11px', marginBottom: '4px' }}>
                        CURRENT
                      </p>
                      <p style={{
                        color: '#0066cc',
                        fontSize: '22px',
                        fontWeight: '700'
                      }}>
                        {analysisData.vegetation_current}%
                      </p>
                    </div>
                    <div style={{
                      background: 'rgba(255, 153, 0, 0.15)',
                      padding: '12px',
                      borderRadius: '8px',
                      textAlign: 'center'
                    }}>
                      <p style={{ color: '#a0a0a0', fontSize: '11px', marginBottom: '4px' }}>
                        GREEN COVER
                      </p>
                      <p style={{
                        color: '#ff9900',
                        fontSize: '22px',
                        fontWeight: '700'
                      }}>
                        {analysisData.green_cover_percentage}%
                      </p>
                    </div>
                  </div>

                  {/* Change Indicator */}
                  <div style={{
                    marginTop: '15px',
                    padding: '12px',
                    background: analysisData.vegetation_change < 0 ? 'rgba(204, 0, 0, 0.1)' : 'rgba(0, 204, 102, 0.1)',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <TrendingDown size={18} color={analysisData.vegetation_change < 0 ? '#cc0000' : '#00cc66'} />
                    <div>
                      <p style={{
                        color: '#e8e8e8',
                        fontSize: '13px',
                        fontWeight: '500'
                      }}>
                        {analysisData.vegetation_change < 0 ? '-' : '+'}{Math.abs(analysisData.vegetation_change)}%
                      </p>
                      <p style={{
                        color: '#a0a0a0',
                        fontSize: '11px'
                      }}>
                        Change from baseline
                      </p>
                    </div>
                  </div>
                </div>

                {/* Risk Assessment */}
                <div className="card" style={{
                  marginBottom: '16px',
                  background: 'rgba(255,255,255,0.03)'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '15px'
                  }}>
                    <AlertTriangle size={20} color={
                      analysisData.risk_level === 'HIGH' ? '#cc0000' :
                      analysisData.risk_level === 'MEDIUM' ? '#ff9900' : '#00cc66'
                    } />
                    <h3 style={{
                      color: '#e8e8e8',
                      fontSize: '14px',
                      fontWeight: '600'
                    }}>
                      Risk Assessment
                    </h3>
                  </div>

                  <div style={{
                    padding: '16px',
                    background: analysisData.risk_level === 'HIGH' ? 'rgba(204, 0, 0, 0.15)' :
                               analysisData.risk_level === 'MEDIUM' ? 'rgba(255, 153, 0, 0.15)' : 'rgba(0, 204, 102, 0.15)',
                    borderRadius: '8px',
                    border: `2px solid ${
                      analysisData.risk_level === 'HIGH' ? '#cc0000' :
                      analysisData.risk_level === 'MEDIUM' ? '#ff9900' : '#00cc66'
                    }`,
                    textAlign: 'center'
                  }}>
                    <p style={{
                      color: analysisData.risk_level === 'HIGH' ? '#ff6b6b' :
                             analysisData.risk_level === 'MEDIUM' ? '#ffaa00' : '#00ee77',
                      fontSize: '28px',
                      fontWeight: '800',
                      marginBottom: '8px'
                    }}>
                      {analysisData.risk_level}
                    </p>
                    {analysisData.encroachment_detected && (
                      <div style={{
                        background: 'rgba(204, 0, 0, 0.3)',
                        padding: '10px',
                        borderRadius: '6px'
                      }}>
                        <p style={{
                          color: '#ff6b6b',
                          fontSize: '12px',
                          fontWeight: '600'
                        }}>
                          ⚠️ POSSIBLE FOREST ENCROACHMENT DETECTED
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Description */}
                {analysisData.description && (
                  <div className="card" style={{
                    marginBottom: '16px',
                    background: 'rgba(255,255,255,0.03)'
                  }}>
                    <p style={{
                      color: '#a0a0a0',
                      fontSize: '12px',
                      marginBottom: '6px'
                    }}>
                      DESCRIPTION
                    </p>
                    <p style={{
                      color: '#e8e8e8',
                      fontSize: '14px',
                      lineHeight: '1.5'
                    }}>
                      {analysisData.description}
                    </p>
                  </div>
                )}

                {/* Alerts Panel */}
                {showAlerts && (
                  <div className="card" style={{
                    marginBottom: '16px',
                    background: 'rgba(255,255,255,0.03)'
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      marginBottom: '12px'
                    }}>
                      <Bell size={18} color="#ff4400" />
                      <h3 style={{
                        color: '#e8e8e8',
                        fontSize: '14px',
                        fontWeight: '600'
                      }}>
                        Active Alerts
                      </h3>
                      <span style={{
                        marginLeft: 'auto',
                        background: '#cc0000',
                        color: 'white',
                        padding: '2px 8px',
                        borderRadius: '10px',
                        fontSize: '11px',
                        fontWeight: '700'
                      }}>
                        {alertsData.filter(a => a.status === 'active').length}
                      </span>
                    </div>
                    <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                      {alertsData.filter(a => a.status === 'active').slice(0, 5).map(alert => {
                        const timeAgo = Math.floor((currentTime - new Date(alert.timestamp).getTime()) / 60000);
                        return (
                          <div key={alert.id} style={{
                            padding: '10px',
                            marginBottom: '6px',
                            background: alert.severity === 'HIGH' ? 'rgba(204,0,0,0.1)' :
                                       alert.severity === 'MEDIUM' ? 'rgba(255,153,0,0.1)' : 'rgba(0,204,102,0.1)',
                            borderLeft: `3px solid ${
                              alert.severity === 'HIGH' ? '#cc0000' :
                              alert.severity === 'MEDIUM' ? '#ff9900' : '#00cc66'
                            }`,
                            borderRadius: '4px'
                          }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
                              <span style={{
                                color: '#e8e8e8',
                                fontSize: '12px',
                                fontWeight: '600'
                              }}>
                                {alert.title}
                              </span>
                              <span style={{
                                color: '#666',
                                fontSize: '10px'
                              }}>
                                {timeAgo < 60 ? `${timeAgo}m ago` : `${Math.floor(timeAgo / 60)}h ago`}
                              </span>
                            </div>
                            <p style={{
                              color: '#a0a0a0',
                              fontSize: '11px',
                              lineHeight: '1.4'
                            }}>
                              {alert.description}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                    <button
                      onClick={() => navigate('/analytics')}
                      className="btn"
                      style={{
                        width: '100%',
                        marginTop: '8px',
                        background: 'rgba(0,102,204,0.15)',
                        color: '#66ccff',
                        padding: '8px',
                        fontSize: '12px',
                        border: '1px solid transparent'
                      }}
                    >
                      View All Alerts <ChevronRight size={14} style={{ verticalAlign: 'middle' }} />
                    </button>
                  </div>
                )}

                {/* Data Sources Footer */}
                <div style={{
                  marginTop: '20px',
                  paddingTop: '15px',
                  borderTop: '1px solid #2a4a6a'
                }}>
                  <p style={{
                    color: '#666',
                    fontSize: '11px',
                    textAlign: 'center'
                  }}>
                    Analysis Date: {analysisData.analysis_date || 'N/A'}
                  </p>
                  <p style={{
                    color: '#555',
                    fontSize: '10px',
                    textAlign: 'center',
                    marginTop: '4px'
                  }}>
                    {analysisData.data_sources?.join(' · ') || 'Mock data'}
                  </p>
                  {analysisData.failed_sources?.length > 0 && (
                    <p style={{
                      color: '#cc0000',
                      fontSize: '10px',
                      textAlign: 'center',
                      marginTop: '4px'
                    }}>
                      Offline: {analysisData.failed_sources.join(', ')}
                    </p>
                  )}
                </div>
              </>
            )}
          </>
        ) : (
          /* Empty State */
          <div style={{
            textAlign: 'center',
            padding: '40px 20px',
            color: '#a0a0a0'
          }}>
            <MapPin size={48} color="#2a4a6a" style={{ marginBottom: '16px' }} />
            <p style={{ fontSize: '16px', marginBottom: '8px' }}>
              No Location Selected
            </p>
            <p style={{ fontSize: '13px', lineHeight: '1.6' }}>
              Click anywhere on the map to analyze land type, weather, elevation, and environmental conditions in real time.
            </p>
          </div>
        )}
      </div>
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default SidebarPanel;
