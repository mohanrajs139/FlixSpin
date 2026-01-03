import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api, getErrorMessage, setAuthToken } from '../api/api.js';

const AuthContext = createContext(null);

const TOKEN_KEY = 'flixspin:token';

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => {
    if (typeof window === 'undefined') return '';
    return window.localStorage.getItem(TOKEN_KEY) || '';
  });
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const clearSession = useCallback(() => {
    setUser(null);
    setToken('');
    setAuthToken('');
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(TOKEN_KEY);
    }
  }, []);

  const logout = useCallback(() => {
    setError('');
    clearSession();
  }, [clearSession]);

  const loadMe = useCallback(async () => {
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    setAuthToken(token);
    setLoading(true);
    setError('');

    try {
      const res = await api.get('/auth/me');
      setUser(res.data?.user || null);
    } catch (e) {
      setError(getErrorMessage(e));
      clearSession();
    } finally {
      setLoading(false);
    }
  }, [clearSession, token]);

  useEffect(() => {
    loadMe();
  }, [loadMe]);

  const login = useCallback(async ({ email, password }) => {
    setError('');

    try {
      const res = await api.post('/auth/login', { email, password });
      const nextToken = res.data?.token || '';
      const nextUser = res.data?.user || null;

      if (!nextToken) throw new Error('Missing token from server');

      setToken(nextToken);
      setUser(nextUser);
      setAuthToken(nextToken);

      if (typeof window !== 'undefined') {
        window.localStorage.setItem(TOKEN_KEY, nextToken);
      }

      return { token: nextToken, user: nextUser };
    } catch (e) {
      setError(getErrorMessage(e));
      throw e;
    }
  }, []);

  const register = useCallback(async ({ name, email, password }) => {
    setError('');

    try {
      const res = await api.post('/auth/register', { name, email, password });
      const nextToken = res.data?.token || '';
      const nextUser = res.data?.user || null;

      if (!nextToken) throw new Error('Missing token from server');

      setToken(nextToken);
      setUser(nextUser);
      setAuthToken(nextToken);

      if (typeof window !== 'undefined') {
        window.localStorage.setItem(TOKEN_KEY, nextToken);
      }

      return { token: nextToken, user: nextUser };
    } catch (e) {
      setError(getErrorMessage(e));
      throw e;
    }
  }, []);

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      error,
      setError,
      login,
      register,
      logout
    }),
    [error, loading, login, logout, register, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
