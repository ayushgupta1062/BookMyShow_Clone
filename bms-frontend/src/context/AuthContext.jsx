import { createContext, useContext, useState } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const token = localStorage.getItem('bms_token');
      const savedUser = JSON.parse(localStorage.getItem('bms_user'));
      if (!token || !savedUser) return null;
      const { exp } = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
      if (exp * 1000 <= Date.now()) return null;
      return { ...savedUser, id: savedUser.id ?? savedUser.userId };
    } catch {
      return null;
    }
  });

  const login = async (credentials) => {
    const res = await authAPI.login(credentials);
    const { token, ...userData } = res.data;
    localStorage.setItem('bms_token', token);
    localStorage.setItem('bms_user', JSON.stringify(userData));
    setUser(userData);
    return userData;
  };

  const signup = async (data) => {
    const res = await authAPI.signup(data);
    const { token, ...userData } = res.data;
    localStorage.setItem('bms_token', token);
    localStorage.setItem('bms_user', JSON.stringify(userData));
    setUser(userData);
    return userData;
  };

  const logout = () => {
    localStorage.removeItem('bms_token');
    localStorage.removeItem('bms_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAdmin: user?.role === 'ROLE_ADMIN' }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
