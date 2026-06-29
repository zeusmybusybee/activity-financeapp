import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../utils/api';

type UserRole = 'ADMIN' | 'CLIENT';

type User = {
  id: string;
  email: string;
  role: UserRole;
};

type AuthState = {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<User>;
  logout: () => void;
};

const AuthContext = createContext<AuthState | undefined>(undefined);

function getStoredAuth() {
  const token = localStorage.getItem('financeapp_token');
  const userJson = localStorage.getItem('financeapp_user');
  if (!token || !userJson) return { token: null, user: null };
  try {
    const user = JSON.parse(userJson) as User;
    return { token, user };
  } catch {
    return { token: null, user: null };
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const stored = getStoredAuth();
    setToken(stored.token);
    setUser(stored.user);
  }, []);

  useEffect(() => {
    if (token && user) {
      localStorage.setItem('financeapp_token', token);
      localStorage.setItem('financeapp_user', JSON.stringify(user));
      api.setToken(token);
    } else {
      localStorage.removeItem('financeapp_token');
      localStorage.removeItem('financeapp_user');
      api.clearToken();
    }
  }, [token, user]);

  const login = async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    setToken(response.data.token);
    setUser(response.data.user);
    return response.data.user as User;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  const value = useMemo(
    () => ({ user, token, login, logout }),
    [user, token],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
