import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  adminUsername: string | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminUsername, setAdminUsername] = useState<string | null>(null);

  // التحقق من حالة المصادقة عند تحميل الصفحة
  useEffect(() => {
    const stored = localStorage.getItem('isAdminLoggedIn');
    const username = localStorage.getItem('adminUsername');
    if (stored === 'true') {
      setIsAuthenticated(true);
      setAdminUsername(username);
    }
  }, []);

  const login = useCallback((username: string, password: string) => {
    const expectedUsername = import.meta.env.VITE_ADMIN_USERNAME || 'admin';
    const expectedPassword = import.meta.env.VITE_ADMIN_PASSWORD || 'admin123';

    if (username === expectedUsername && password === expectedPassword) {
      localStorage.setItem('isAdminLoggedIn', 'true');
      localStorage.setItem('adminUsername', username);
      setIsAuthenticated(true);
      setAdminUsername(username);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('isAdminLoggedIn');
    localStorage.removeItem('adminUsername');
    setIsAuthenticated(false);
    setAdminUsername(null);
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, adminUsername, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
