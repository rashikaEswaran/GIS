import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, ArrowRight, Info, Target, Shield } from 'lucide-react';

function InstructionsPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px'
    }}>
      <div className="card" style={{
        maxWidth: '700px',
        width: '100%'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '24px'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            background: 'linear-gradient(135deg, #0066cc 0%, #00aa44 100%)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Shield size={32} color="white" />
          </div>
          <div>
            <h1 style={{
              color: '#e8e8e8',
              fontSize: '26px',
              marginBottom: '4px'
            }}>
              GeoWatch AI Command Center
            </h1>
            <p style={{
              color: '#a0a0a0',
              fontSize: '14px'
            }}>
              Welcome, {user?.username}
            </p>
          </div>
        </div>

        <div style={{
          background: 'rgba(0, 102, 204, 0.1)',
          border: '1px solid #0066cc',
          borderRadius: '12px',
          padding: '20px',
          marginBottom: '24px'
        }}>
          <h2 style={{
            color: '#0066cc',
            fontSize: '18px',
            marginBottom: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <Info size={20} />
            System Overview
          </h2>
          <p style={{
            color: '#e8e8e8',
            lineHeight: '1.7',
            fontSize: '15px'
          }}>
            GeoWatch AI is a <strong>satellite-based land monitoring platform</strong> that provides
            real-time geospatial intelligence for environmental monitoring and forest conservation.
            The system analyzes satellite imagery to detect land-use changes and potential
            forest encroachment activities.
          </p>
        </div>

        <div style={{
          background: 'rgba(0, 170, 68, 0.1)',
          border: '1px solid #00aa44',
          borderRadius: '12px',
          padding: '20px',
          marginBottom: '24px'
        }}>
          <h2 style={{
            color: '#00aa44',
            fontSize: '18px',
            marginBottom: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <Target size={20} />
            Purpose
          </h2>
          <ul style={{
            color: '#e8e8e8',
            paddingLeft: '20px',
            lineHeight: '1.8'
          }}>
            <li>Detect forest loss and land-use changes over time</li>
            <li>Monitor vegetation density and green cover percentage</li>
            <li>Identify possible forest encroachment using AI rules</li>
            <li>Provide actionable intelligence for conservation efforts</li>
          </ul>
        </div>

        <div style={{
          background: 'rgba(255, 153, 0, 0.1)',
          border: '1px solid #ff9900',
          borderRadius: '12px',
          padding: '20px',
          marginBottom: '32px'
        }}>
          <h2 style={{
            color: '#ff9900',
            fontSize: '18px',
            marginBottom: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <BookOpen size={20} />
            How to Use
          </h2>
          <ol style={{
            color: '#e8e8e8',
            paddingLeft: '20px',
            lineHeight: '1.8'
          }}>
            <li style={{ marginBottom: '8px' }}>Click anywhere on the interactive satellite map</li>
            <li style={{ marginBottom: '8px' }}>View detailed land type analysis and environmental data</li>
            <li style={{ marginBottom: '8px' }}>Check vegetation density and historical changes</li>
            <li style={{ marginBottom: '8px' }}>Receive alerts for potential encroachment zones</li>
          </ol>
        </div>

        <button
          onClick={() => navigate('/dashboard')}
          className="btn btn-success"
          style={{
            width: '100%',
            fontSize: '16px',
            padding: '16px'
          }}
        >
          START MONITORING
          <ArrowRight size={18} style={{ marginLeft: '8px', verticalAlign: 'middle' }} />
        </button>

        <p style={{
          marginTop: '20px',
          color: '#a0a0a0',
          fontSize: '12px',
          textAlign: 'center'
        }}>
          Data sources: Sentinel-2, Landsat, OpenStreetMap, Global Forest Watch
        </p>
      </div>
    </div>
  );
}

export default InstructionsPage;