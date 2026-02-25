import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { User } from '../models/User';
import * as authService from '../services/authService';
import * as storageService from '../services/storageService';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface AuthContextValue extends AuthState {
  /** Log in with email and password */
  login: (email: string, password: string) => Promise<void>;
  /** Register a new account */
  register: (name: string, email: string, password: string) => Promise<void>;
  /** Log out and clear session */
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Rehydrate session from AsyncStorage on app launch
  useEffect(() => {
    const rehydrate = async () => {
      try {
        const session = await storageService.getSession();
        if (session) {
          setUser(session.user);
          setToken(session.token);
        }
      } catch {
        // If rehydration fails, just start fresh
      } finally {
        setIsLoading(false);
      }
    };
    rehydrate();
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const result = await authService.login(email, password);
    setUser(result.user);
    setToken(result.token);
    await storageService.saveSession({ token: result.token, user: result.user });
  }, []);

  const register = useCallback(async (name: string, email: string, password: string) => {
    const result = await authService.register(name, email, password);
    setUser(result.user);
    setToken(result.token);
    await storageService.saveSession({ token: result.token, user: result.user });
  }, []);

  const logout = useCallback(async () => {
    setUser(null);
    setToken(null);
    await storageService.clearSession();
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: !!token,
      isLoading,
      login,
      register,
      logout,
    }),
    [user, token, isLoading, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/** Hook to access auth state and actions. Must be used inside AuthProvider. */
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
