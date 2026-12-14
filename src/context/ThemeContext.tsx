'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { ThemeConfig, PreviewMode, ActiveTab } from '@/types/theme';
import { DEFAULT_THEME_CONFIG } from '@/data/mockData';

interface ThemeContextType {
  theme: ThemeConfig;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  previewMode: PreviewMode;
  setPreviewMode: (mode: PreviewMode) => void;
  updateSection: <K extends keyof ThemeConfig>(
    section: K,
    data: Partial<ThemeConfig[K]>
  ) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  resetTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const STORAGE_KEY = 'qubegrid_theme_config_v1';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [history, setHistory] = useState<ThemeConfig[]>([DEFAULT_THEME_CONFIG]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<ActiveTab>('general');
  const [previewMode, setPreviewMode] = useState<PreviewMode>('desktop');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved config from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ThemeConfig;
        setHistory([parsed]);
        setCurrentIndex(0);
      }
    } catch (error) {
      console.error('Failed to load theme from localStorage:', error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const theme = history[currentIndex];

  // Save to localStorage whenever theme changes
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
      } catch (error) {
        console.error('Failed to save theme to localStorage:', error);
      }
    }
  }, [theme, isLoaded]);

  // Update specific section and push to history for Undo/Redo
  const updateSection = useCallback(
    <K extends keyof ThemeConfig>(section: K, data: Partial<ThemeConfig[K]>) => {
      setHistory((prevHistory) => {
        const currentTheme = prevHistory[currentIndex];
        const updatedTheme: ThemeConfig = {
          ...currentTheme,
          [section]: {
            ...currentTheme[section],
            ...data,
          },
        };
        const slicedHistory = prevHistory.slice(0, currentIndex + 1);
        return [...slicedHistory, updatedTheme];
      });
      setCurrentIndex((prev) => prev + 1);
    },
    [currentIndex]
  );

  const undo = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  const redo = useCallback(() => {
    setCurrentIndex((prev) => (prev < history.length - 1 ? prev + 1 : prev));
  }, [history.length]);

  const resetTheme = useCallback(() => {
    setHistory([DEFAULT_THEME_CONFIG]);
    setCurrentIndex(0);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        activeTab,
        setActiveTab,
        previewMode,
        setPreviewMode,
        updateSection,
        undo,
        redo,
        canUndo: currentIndex > 0,
        canRedo: currentIndex < history.length - 1,
        resetTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}