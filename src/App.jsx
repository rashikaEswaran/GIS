import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import InstructionsPage from './pages/InstructionsPage';
import DashboardPage from './pages/DashboardPage';
import AnalyticsPage from './pages/AnalyticsPage';

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={
        isAuthenticated ? <Navigate to="/instructions" replace /> : <LoginPage />
      } />
      <Route path="/instructions" element={
        isAuthenticated ? <InstructionsPage /> : <Navigate to="/login" replace />
      } />
      <Route path="/dashboard" element={
        isAuthenticated ? <DashboardPage /> : <Navigate to="/login" replace />
      } />
      <Route path="/analytics" element={
        isAuthenticated ? <AnalyticsPage /> : <Navigate to="/login" replace />
      } />
      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;