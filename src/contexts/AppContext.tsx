import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { AppSettings, User } from '@/types';
import { storageService } from '@/services/storage.service';

interface AppContextType {
  settings: AppSettings;
  updateSettings: (updates: Partial<AppSettings>) => void;
  isVaultUnlocked: boolean;
  unlockVault: () => void;
  lockVault: () => void;
  currentUser: User | null;
  login: (user: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AppSettings>(() => storageService.getSettings());
  const [isVaultUnlocked, setIsVaultUnlocked] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(() => storageService.getCurrentUser());

  useEffect(() => {
    storageService.saveSettings(settings);
  }, [settings]);

  const updateSettings = (updates: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
  };

  const unlockVault = () => {
    setIsVaultUnlocked(true);
  };

  const lockVault = () => {
    setIsVaultUnlocked(false);
  };

  const login = (user: User) => {
    setCurrentUser(user);
    storageService.setCurrentUser(user);
  };

  const logout = () => {
    setCurrentUser(null);
    storageService.setCurrentUser(null);
    lockVault();
  };

  return (
    <AppContext.Provider
      value={{
        settings,
        updateSettings,
        isVaultUnlocked,
        unlockVault,
        lockVault,
        currentUser,
        login,
        logout,
        isAuthenticated: currentUser !== null,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
