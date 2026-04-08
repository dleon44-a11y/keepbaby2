import React, { createContext, useContext, useEffect, useState } from 'react';
import { ThemeType, AppSettings } from '../types';
import { getSettings, saveSettings } from '../data/db';

interface ThemeContextType {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
  timezone: string;
  setTimezone: (tz: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeType>('minimalist');
  const [timezone, setTimezoneState] = useState<string>(Intl.DateTimeFormat().resolvedOptions().timeZone);

  useEffect(() => {
    const loadSettings = async () => {
      const settings = await getSettings();
      if (settings) {
        setThemeState(settings.theme);
        setTimezoneState(settings.timezone);
      }
    };
    loadSettings();
  }, []);

  const setTheme = async (newTheme: ThemeType) => {
    setThemeState(newTheme);
    await saveSettings({ theme: newTheme, timezone });
  };

  const setTimezone = async (newTz: string) => {
    setTimezoneState(newTz);
    await saveSettings({ theme, timezone: newTz });
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, timezone, setTimezone }}>
      <div className={`theme-${theme} min-h-screen bg-background text-foreground`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
};
