import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  id: string;
  email: string;
  name?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, rememberMe?: boolean) => Promise<void>;
  signup: (email: string, password: string, name?: string) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // load user from storage
    (async () => {
      try {
        const json = await AsyncStorage.getItem('@user');
        if (json) {
          setUser(JSON.parse(json));
        }
      } catch (e) {
        console.warn('Failed to load user from storage', e);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const persistUser = async (u: User | null) => {
    try {
      if (u) {
        await AsyncStorage.setItem('@user', JSON.stringify(u));
      } else {
        await AsyncStorage.removeItem('@user');
      }
    } catch (e) {
      console.warn('Failed to persist user', e);
    }
  };

  const login = async (email: string, password: string, rememberMe = false) => {
    setIsLoading(true);
    try {
      // Simulate API delay
      await new Promise((res) => setTimeout(res, 1200));

      // NOTE: Replace this with real API call and error handling
      const newUser: User = { id: Date.now().toString(), email, name: email.split('@')[0] };
      setUser(newUser);
      if (rememberMe) await persistUser(newUser);
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (email: string, password: string, name?: string) => {
    setIsLoading(true);
    try {
      await new Promise((res) => setTimeout(res, 1300));
      const newUser: User = { id: Date.now().toString(), email, name: name || email.split('@')[0] };
      setUser(newUser);
      await persistUser(newUser);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await AsyncStorage.removeItem('@user');
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const resetPassword = async (email: string) => {
    setIsLoading(true);
    try {
      // Simulate sending reset email
      await new Promise((res) => setTimeout(res, 1000));
      return;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, isLoading, login, signup, logout, resetPassword }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
