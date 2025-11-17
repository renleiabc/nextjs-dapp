'use client';

import { createContext, useContext, useEffect, useState } from 'react';

import { ThemeContextType, ThemeMode } from '@/types';

const ThemeContext = createContext<ThemeContextType>({
  themeMode: 'dark',
  toggleTheme: () => {}
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  // const storedTheme = localStorage.getItem('creator-theme') as ThemeMode;
  const [themeMode, setThemeMode] = useState<ThemeMode>('dark');
  const [isMounted, setIsMounted] = useState(false); // 标记是否加载完成

  useEffect(() => {
    const storedTheme = localStorage.getItem('creator-theme') as ThemeMode;
    console.log('🚀 ~ useEffect ~ storedTheme:', storedTheme);
    if (storedTheme) setThemeMode(storedTheme);
    setIsMounted(true);
  }, []);
  const toggleTheme = () => {
    const newTheme = themeMode === 'light' ? 'dark' : 'light';
    console.log('🚀 ~ toggleTheme ~ themeMode:', themeMode);
    setThemeMode(newTheme);
    localStorage.setItem('creator-theme', newTheme);
  };
  if (!isMounted) {
    return null;
  }
  return <ThemeContext.Provider value={{ themeMode, toggleTheme }}>{children}</ThemeContext.Provider>;
};
export const useTheme = () => useContext(ThemeContext);
