import React, { createContext, useContext, useState, ReactNode } from 'react';
import { currentTechnician } from '../data/technicians';
import { UserProfile } from '../types/user';

interface AuthContextType {
  isAuthenticated: boolean;
  user: UserProfile | null;
  rememberEmail: boolean;
  savedEmail: string;
  login: (email: string, pass: string, remember?: boolean) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (updated: Partial<UserProfile>) => void;
  acceptInvitation: (inviteCode: string, email: string) => Promise<boolean>;
  setPassword: (password: string) => Promise<boolean>;
  resetPassword: (email: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [user, setUser] = useState<UserProfile | null>(currentTechnician);
  const [rememberEmail, setRememberEmail] = useState<boolean>(true);
  const [savedEmail, setSavedEmail] = useState<string>('alex@groundops.demo');

  const login = async (
    email: string,
    pass: string,
    remember: boolean = true
  ): Promise<{ success: boolean; error?: string }> => {
    // Simulated network latency
    await new Promise<void>(resolve => setTimeout(() => resolve(), 800));

    const cleanEmail = email.trim().toLowerCase();
    if (cleanEmail === 'alex@groundops.demo' && pass === 'Demo@1234') {
      setIsAuthenticated(true);
      setUser(currentTechnician);
      setRememberEmail(remember);
      if (remember) {
        setSavedEmail(cleanEmail);
      }
      return { success: true };
    } else {
      return {
        success: false,
        error: 'Invalid credentials. Please use alex@groundops.demo / Demo@1234',
      };
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const updateProfile = (updated: Partial<UserProfile>) => {
    if (user) {
      setUser({ ...user, ...updated });
    }
  };

  const acceptInvitation = async (_inviteCode: string, _email: string): Promise<boolean> => {
    await new Promise<void>(resolve => setTimeout(() => resolve(), 600));
    return true;
  };

  const setPassword = async (_password: string): Promise<boolean> => {
    await new Promise<void>(resolve => setTimeout(() => resolve(), 600));
    setIsAuthenticated(true);
    setUser(currentTechnician);
    return true;
  };

  const resetPassword = async (_email: string): Promise<boolean> => {
    await new Promise<void>(resolve => setTimeout(() => resolve(), 600));
    return true;
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        rememberEmail,
        savedEmail,
        login,
        logout,
        updateProfile,
        acceptInvitation,
        setPassword,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
