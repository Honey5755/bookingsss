import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_KEY = 'user';
const EMAIL_KEY = 'userEmail';

interface User {
  id: string;
  email: string;
  name?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  isLoading: boolean;
  login: (email: string, password: string, rememberMe: boolean) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);

  // Hydrate auth state from device storage on mount
  React.useEffect(() => {
    (async () => {
      try {
        const storedUser = await AsyncStorage.getItem(USER_KEY);
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error('Failed to load stored user:', error);
        await AsyncStorage.removeItem(USER_KEY);
      } finally {
        setIsInitializing(false);
      }
    })();
  }, []);

  const login = useCallback(
    async (email: string, password: string, rememberMe: boolean) => {
      setIsLoading(true);
      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // In production, validate credentials against backend
        const newUser: User = {
          id: Date.now().toString(),
          email,
          name: email.split('@')[0],
        };

        setUser(newUser);
        await AsyncStorage.setItem(USER_KEY, JSON.stringify(newUser));

        if (rememberMe) {
          await AsyncStorage.setItem(EMAIL_KEY, email);
        }
      } catch (error) {
        throw new Error('Login failed. Please try again.');
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const signup = useCallback(
    async (email: string, password: string, name: string) => {
      setIsLoading(true);
      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // In production, send to backend API
        const newUser: User = {
          id: Date.now().toString(),
          email,
          name,
        };

        setUser(newUser);
        await AsyncStorage.setItem(USER_KEY, JSON.stringify(newUser));
      } catch (error) {
        throw new Error('Signup failed. Please try again.');
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const logout = useCallback(async () => {
    setUser(null);
    await AsyncStorage.multiRemove([USER_KEY, EMAIL_KEY]);
  }, []);

  const resetPassword = useCallback(
    async (email: string) => {
      setIsLoading(true);
      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // In production, send password reset email via backend
        console.log('Password reset email sent to:', email);
      } catch (error) {
        throw new Error('Failed to send reset email. Please try again.');
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isInitializing,
    isLoading,
    login,
    signup,
    logout,
    resetPassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
