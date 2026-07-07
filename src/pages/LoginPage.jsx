import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield, User } from 'lucide-react';

function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, loginAsGuest } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (login(username, password)) {
      navigate('/instructions');
    } else {
      setError('Please enter username and password');
    }
  };

  const handleGuestLogin = () => {
    loginAsGuest();
    navigate('/instructions');
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      padding: '20px'
    }}>
      <div className="card" style={{
        maxWidth: '450px',
        width: '100%',
        textAlign: 'center'
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          background: 'linear-gradient(135deg, #0066cc 0%, #00aa44 100%)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 24px'
        }}>
          <Shield size={40} color="white" />
        </div>

        <h1 style={{
          color: '#e8e8e8',
          marginBottom: '8px',
          fontSize: '28px'
        }}>
          GeoWatch AI
        </h1>
        <p style={{
          color: '#a0a0a0',
          marginBottom: '32px',
          fontSize: '14px'
        }}>
          Satellite GIS Monitoring System
        </p>

        {error && (
          <div className="alert alert-warning" style={{
            marginBottom: '20px'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '20px', textAlign: 'left' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#a0a0a0',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              Username
            </label>
            <input
              type="text"
              className="input"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div style={{ marginBottom: '24px', textAlign: 'left' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              color: '#a0a0a0',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              Password
            </label>
            <input
              type="password"
              className="input"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{
            width: '100%',
            marginBottom: '16px'
          }}>
            Sign In
          </button>
        </form>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: '20px'
        }}>
          <div style={{
            flex: 1,
            height: '1px',
            background: '#2a4a6a'
          }} />
          <span style={{
            color: '#a0a0a0',
            padding: '0 16px',
            fontSize: '12px'
          }}>
            OR
          </span>
          <div style={{
            flex: 1,
            height: '1px',
            background: '#2a4a6a'
          }} />
        </div>

        <button onClick={handleGuestLogin} className="btn" style={{
          width: '100%',
          background: 'rgba(0, 170, 68, 0.2)',
          color: '#00aa44',
          border: '1px solid #00aa44'
        }}>
          <User size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
          Continue as Guest
        </button>

        <p style={{
          marginTop: '24px',
          color: '#a0a0a0',
          fontSize: '12px'
        }}>
          Authorized personnel only. All activities are monitored and logged.
        </p>
      </div>
    </div>
  );
}

export default LoginPage;