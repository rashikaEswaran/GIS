import { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = (username, password) => {
    // Mock authentication - accepts any non-empty credentials
    if (username && password) {
      const userData = { username, isAuthenticated: true };
      setUser(userData);
      setIsAuthenticated(true);
      localStorage.setItem('geowatch_user', JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const loginAsGuest = () => {
    const guestUser = { username: 'Guest User', isAuthenticated: true, isGuest: true };
    setUser(guestUser);
    setIsAuthenticated(true);
    localStorage.setItem('geowatch_user', JSON.stringify(guestUser));
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('geowatch_user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, loginAsGuest, logout }}>
      {children}
    </AuthContext.Provider>
  );
};