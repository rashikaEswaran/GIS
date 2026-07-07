import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Dashboard from '../components/Dashboard/Dashboard';
import { LogOut, Menu } from 'lucide-react';

function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      background: '#1a1a2e'
    }}>
      {/* Header */}
      <header style={{
        background: 'linear-gradient(90deg, #0f3460 0%, #16213e 100%)',
        borderBottom: '1px solid #2a4a6a',
        padding: '12px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 1000
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="btn"
            style={{
              background: 'rgba(255,255,255,0.1)',
              color: '#e8e8e8',
              padding: '8px 12px'
            }}
          >
            <Menu size={20} />
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              background: 'linear-gradient(135deg, #0066cc 0%, #00aa44 100%)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{ fontSize: '18px', fontWeight: 'bold' }}>G</span>
            </div>
            <div>
              <h1 style={{
                color: '#e8e8e8',
                fontSize: '18px',
                fontWeight: '600'
              }}>
                GeoWatch AI
              </h1>
              <p style={{
                color: '#a0a0a0',
                fontSize: '11px'
              }}>
                Command Center
              </p>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            background: 'rgba(0, 170, 68, 0.2)',
            padding: '6px 12px',
            borderRadius: '6px',
            border: '1px solid #00aa44'
          }}>
            <span style={{ color: '#00aa44', fontSize: '12px', fontWeight: '500' }}>
              ● LIVE
            </span>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            padding: '8px 16px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span style={{ color: '#e8e8e8', fontSize: '14px' }}>
              {user?.username}
            </span>
            <button
              onClick={handleLogout}
              className="btn"
              style={{
                background: 'rgba(204, 0, 0, 0.2)',
                color: '#ff6b6b',
                padding: '6px 10px'
              }}
              title="Logout"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div style={{
        display: 'flex',
        flex: 1,
        overflow: 'hidden'
      }}>
        <Dashboard sidebarOpen={sidebarOpen} />
      </div>
    </div>
  );
}

export default DashboardPage;