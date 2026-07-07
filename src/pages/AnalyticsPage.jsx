import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, TreePine, Satellite, TrendingDown } from 'lucide-react';
import { changeDetectionData, alertsData, analyticsSummary, forestZones } from '../data/mockGeoData';

function StatCard({ icon, label, value, color, sub }) {
  return (
    <div className="card" style={{
      background: 'rgba(255,255,255,0.03)',
      padding: '20px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
        <div style={{
          width: '40px',
          height: '40px',
          background: `${color}20`,
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {icon}
        </div>
        <span style={{ color: '#a0a0a0', fontSize: '13px' }}>{label}</span>
      </div>
      <p style={{ color, fontSize: '28px', fontWeight: '800', marginBottom: sub ? '4px' : 0 }}>
        {value}
      </p>
      {sub && <p style={{ color: '#666', fontSize: '11px' }}>{sub}</p>}
    </div>
  );
}

function AnalyticsPage() {
  const navigate = useNavigate();
  const activeAlerts = alertsData.filter(a => a.status === 'active');
  const [currentTime] = useState(() => Date.now());

  const highRisk = changeDetectionData.filter(d => d.risk_level === 'HIGH').length;
  const totalForestLoss = changeDetectionData
    .filter(d => d.land_type === 'Forest')
    .reduce((sum, d) => sum + Math.max(0, d.vegetation_loss), 0);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      padding: '24px'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <button
          onClick={() => navigate('/dashboard')}
          className="btn"
          style={{
            background: 'rgba(255,255,255,0.1)',
            color: '#e8e8e8',
            padding: '10px 16px'
          }}
        >
          <ArrowLeft size={18} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
          Back to Map
        </button>
        <div>
          <h1 style={{ color: '#e8e8e8', fontSize: '24px', fontWeight: '700' }}>Analytics Dashboard</h1>
          <p style={{ color: '#a0a0a0', fontSize: '13px', marginTop: '4px' }}>
            Forest monitoring summary and trends · Last updated: {new Date(analyticsSummary.last_data_refresh).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <StatCard
          icon={<TreePine size={22} color="#00aa44" />}
          label="Total Area Monitored"
          value={`${analyticsSummary.total_area_monitored_ha} ha`}
          color="#00aa44"
          sub={`${forestZones.features.length} forest zones`}
        />
        <StatCard
          icon={<AlertTriangle size={22} color="#ff4400" />}
          label="Active Alerts"
          value={activeAlerts.length}
          color="#ff4400"
          sub={`${highRisk} high risk zones`}
        />
        <StatCard
          icon={<TrendingDown size={22} color="#cc0000" />}
          label="Total Forest Loss"
          value={`${totalForestLoss}%`}
          color="#cc0000"
          sub={`Across ${changeDetectionData.filter(d => d.land_type === 'Forest').length} forest parcels`}
        />
        <StatCard
          icon={<Satellite size={22} color="#0066cc" />}
          label="Active Satellites"
          value={analyticsSummary.satellites_active}
          color="#0066cc"
          sub="Sentinel-2 · Landsat 8 · VIIRS"
        />
      </div>

      {/* Charts Row */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '20px',
        marginBottom: '24px'
      }}>
        {/* Vegetation Trend Chart */}
        <div className="card" style={{ background: 'rgba(255,255,255,0.03)', padding: '24px' }}>
          <h2 style={{ color: '#e8e8e8', fontSize: '16px', fontWeight: '600', marginBottom: '20px' }}>
            Forest Cover Trend (2022–2025)
          </h2>
          <div style={{ display: 'flex', gap: '12px', height: '220px', alignItems: 'flex-end', paddingBottom: '24px', borderBottom: '1px solid #2a4a6a' }}>
            {changeDetectionData.filter(d => d.land_type === 'Forest').map(parcel => {
              const maxVal = 100;
              const years = [
                { label: '2022', val: parcel.vegetation_2022 },
                { label: '2023', val: parcel.vegetation_2023 },
                { label: '2024', val: parcel.vegetation_2024 },
                { label: '2025', val: parcel.vegetation_2025 }
              ];
              return (
                <div key={parcel.parcel_id} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', height: '100%', justifyContent: 'flex-end' }}>
                  {years.map(y => (
                    <div key={y.label} style={{
                      width: '100%',
                      maxWidth: '30px',
                      height: `${(y.val / maxVal) * 180}px`,
                      background: y.val < 70 ? 'rgba(204,0,0,0.7)' : y.val < 85 ? 'rgba(255,153,0,0.7)' : 'rgba(0,170,68,0.7)',
                      borderRadius: '4px 4px 0 0',
                      transition: 'height 0.3s',
                      position: 'relative',
                      marginBottom: '2px'
                    }}>
                      <span style={{
                        position: 'absolute',
                        top: '-18px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        fontSize: '9px',
                        color: '#a0a0a0',
                        whiteSpace: 'nowrap'
                      }}>
                        {y.val}%
                      </span>
                    </div>
                  ))}
                  <span style={{ color: '#a0a0a0', fontSize: '10px', textAlign: 'center', marginTop: '4px' }}>
                    {parcel.parcel_id}
                  </span>
                </div>
              );
            })}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '12px' }}>
            {[2022, 2023, 2024, 2025].map(y => (
              <span key={y} style={{ color: '#666', fontSize: '11px' }}>{y}</span>
            ))}
          </div>
        </div>

        {/* Risk Distribution */}
        <div className="card" style={{ background: 'rgba(255,255,255,0.03)', padding: '24px' }}>
          <h2 style={{ color: '#e8e8e8', fontSize: '16px', fontWeight: '600', marginBottom: '20px' }}>
            Risk Distribution
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { level: 'HIGH', count: changeDetectionData.filter(d => d.risk_level === 'HIGH').length, color: '#cc0000' },
              { level: 'MEDIUM', count: changeDetectionData.filter(d => d.risk_level === 'MEDIUM').length, color: '#ff9900' },
              { level: 'LOW', count: changeDetectionData.filter(d => d.risk_level === 'LOW').length, color: '#00cc66' }
            ].map(item => {
              const pct = (item.count / changeDetectionData.length) * 100;
              return (
                <div key={item.level}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span style={{ color: item.color, fontSize: '13px', fontWeight: '600' }}>{item.level} RISK</span>
                    <span style={{ color: '#e8e8e8', fontSize: '13px' }}>{item.count} parcels ({pct.toFixed(0)}%)</span>
                  </div>
                  <div style={{
                    height: '10px',
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: '5px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${pct}%`,
                      height: '100%',
                      background: item.color,
                      borderRadius: '5px',
                      transition: 'width 0.5s'
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: '20px', padding: '16px', background: 'rgba(0,102,204,0.1)', borderRadius: '8px' }}>
            <p style={{ color: '#66ccff', fontSize: '12px', fontWeight: '600', marginBottom: '4px' }}>
              ENCROACHMENT DETECTION RATE
            </p>
            <p style={{ color: '#e8e8e8', fontSize: '24px', fontWeight: '700' }}>
              {changeDetectionData.filter(d => d.change_detected).length}/{changeDetectionData.length}
            </p>
            <p style={{ color: '#a0a0a0', fontSize: '11px', marginTop: '4px' }}>
              Parcels with detected changes
            </p>
          </div>
        </div>
      </div>

      {/* Alerts Table */}
      <div className="card" style={{ background: 'rgba(255,255,255,0.03)', padding: '24px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <h2 style={{ color: '#e8e8e8', fontSize: '16px', fontWeight: '600' }}>
            Recent Alerts & Events
          </h2>
          <span style={{
            background: '#cc0000',
            color: 'white',
            padding: '4px 12px',
            borderRadius: '12px',
            fontSize: '12px',
            fontWeight: '700'
          }}>
            {activeAlerts.length} Active
          </span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #2a4a6a' }}>
                <th style={{ padding: '10px 12px', textAlign: 'left', color: '#a0a0a0', fontWeight: '500' }}>Alert</th>
                <th style={{ padding: '10px 12px', textAlign: 'left', color: '#a0a0a0', fontWeight: '500' }}>Type</th>
                <th style={{ padding: '10px 12px', textAlign: 'left', color: '#a0a0a0', fontWeight: '500' }}>Severity</th>
                <th style={{ padding: '10px 12px', textAlign: 'left', color: '#a0a0a0', fontWeight: '500' }}>Location</th>
                <th style={{ padding: '10px 12px', textAlign: 'left', color: '#a0a0a0', fontWeight: '500' }}>Time</th>
              </tr>
            </thead>
            <tbody>
              {[...alertsData].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).map(alert => {
                const timeAgo = Math.floor((currentTime - new Date(alert.timestamp).getTime()) / 60000);
                const typeIcon = alert.type === 'fire' ? '🔥' : alert.type === 'encroachment' ? '⚠️' : alert.type === 'deforestation' ? '🌲' : alert.type === 'mining' ? '⛏️' : '🌤️';
                return (
                  <tr key={alert.id} style={{ borderBottom: '1px solid #1a3a5a' }}>
                    <td style={{ padding: '10px 12px', color: '#e8e8e8', fontWeight: '500' }}>{typeIcon} {alert.title}</td>
                    <td style={{ padding: '10px 12px', color: '#a0a0a0', textTransform: 'capitalize' }}>{alert.type}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <span style={{
                        padding: '3px 10px',
                        borderRadius: '4px',
                        fontSize: '11px',
                        fontWeight: '700',
                        background: alert.severity === 'HIGH' ? 'rgba(204,0,0,0.2)' : alert.severity === 'MEDIUM' ? 'rgba(255,153,0,0.2)' : 'rgba(0,204,102,0.2)',
                        color: alert.severity === 'HIGH' ? '#ff6b6b' : alert.severity === 'MEDIUM' ? '#ffaa00' : '#00ee77'
                      }}>
                        {alert.severity}
                      </span>
                    </td>
                    <td style={{ padding: '10px 12px', color: '#a0a0a0', fontSize: '12px' }}>
                      {alert.location.lat.toFixed(2)}, {alert.location.lng.toFixed(2)}
                    </td>
                    <td style={{ padding: '10px 12px', color: '#666', fontSize: '12px' }}>
                      {timeAgo < 60 ? `${timeAgo}m ago` : `${Math.floor(timeAgo / 60)}h ago`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Satellite Status */}
      <div className="card" style={{ background: 'rgba(255,255,255,0.03)', padding: '20px' }}>
        <h2 style={{ color: '#e8e8e8', fontSize: '16px', fontWeight: '600', marginBottom: '12px' }}>
          Satellite Data Sources
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
          {[
            { name: 'Sentinel-2', agency: 'ESA', status: 'Active', revisit: '5 days', bands: '13 spectral' },
            { name: 'Landsat 8', agency: 'USGS', status: 'Active', revisit: '16 days', bands: '11 spectral' },
            { name: 'VIIRS (S-NPP)', agency: 'NASA', status: 'Active', revisit: '12h', bands: '5 spectral' },
            { name: 'MODIS', agency: 'NASA', status: 'Active', revisit: '1-2 days', bands: '36 spectral' }
          ].map(sat => (
            <div key={sat.name} style={{
              padding: '14px',
              background: 'rgba(255,255,255,0.03)',
              borderRadius: '8px',
              border: '1px solid rgba(0,170,68,0.3)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <Satellite size={16} color="#00aa44" />
                <span style={{ color: '#e8e8e8', fontSize: '14px', fontWeight: '600' }}>{sat.name}</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', fontSize: '12px' }}>
                <span style={{ color: '#666' }}>Agency</span>
                <span style={{ color: '#a0a0a0' }}>{sat.agency}</span>
                <span style={{ color: '#666' }}>Revisit</span>
                <span style={{ color: '#a0a0a0' }}>{sat.revisit}</span>
                <span style={{ color: '#666' }}>Bands</span>
                <span style={{ color: '#a0a0a0' }}>{sat.bands}</span>
              </div>
              <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00cc66' }} />
                <span style={{ color: '#00cc66', fontSize: '11px', fontWeight: '500' }}>{sat.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AnalyticsPage;
