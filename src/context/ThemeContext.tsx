'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { ThemeConfig, PreviewMode, ActiveTab, StoreSectionId } from '@/types/theme';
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
  reorderSections: (nextOrder: StoreSectionId[]) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  resetTheme: () => void;
  cartCount: number;
  addToCart: (productName: string) => void;
  toastMessage: string | null;
  showToast: (message: string) => void;
  clearToast: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const STORAGE_KEY = 'qubegrid_theme_config_v1';

const VALID_SECTIONS: StoreSectionId[] = ['hero', 'products'];

function normalizeThemeConfig(raw: Partial<ThemeConfig> | null | undefined): ThemeConfig {
  const incomingOrder = Array.isArray(raw?.sectionOrder) ? raw.sectionOrder : [];
  const filteredValid = incomingOrder.filter((id): id is StoreSectionId =>
    VALID_SECTIONS.includes(id as StoreSectionId)
  );
  const missingSections = VALID_SECTIONS.filter((id) => !filteredValid.includes(id));
  const sectionOrder = [...filteredValid, ...missingSections];

  return {
    general: {
      ...DEFAULT_THEME_CONFIG.general,
      ...(raw?.general ?? {}),
    },
    header: {
      ...DEFAULT_THEME_CONFIG.header,
      ...(raw?.header ?? {}),
    },
    hero: {
      ...DEFAULT_THEME_CONFIG.hero,
      ...(raw?.hero ?? {}),
    },
    featuredProducts: {
      ...DEFAULT_THEME_CONFIG.featuredProducts,
      ...(raw?.featuredProducts ?? {}),
    },
    footer: {
      ...DEFAULT_THEME_CONFIG.footer,
      ...(raw?.footer ?? {}),
    },
    sectionOrder,
  };
}

interface HistoryState {
  entries: ThemeConfig[];
  index: number;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [historyState, setHistoryState] = useState<HistoryState>({
    entries: [DEFAULT_THEME_CONFIG],
    index: 0,
  });
  const [activeTab, setActiveTab] = useState<ActiveTab>('general');
  const [previewMode, setPreviewMode] = useState<PreviewMode>('desktop');
  const [isLoaded, setIsLoaded] = useState(false);

  const [cartCount, setCartCount] = useState<number>(2);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<ThemeConfig>;
        setHistoryState({
          entries: [normalizeThemeConfig(parsed)],
          index: 0,
        });
      }
    } catch (error) {
      console.error('Failed to load theme from localStorage:', error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const theme = historyState.entries[historyState.index] ?? DEFAULT_THEME_CONFIG;

  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
    } catch (error) {
      console.error('Failed to save theme to localStorage:', error);
    }
  }, [theme, isLoaded]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => {
      setToastMessage(null);
    }, 2500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  const clearToast = useCallback(() => {
    setToastMessage(null);
  }, []);

  const addToCart = useCallback((productName: string) => {
    setCartCount((prev) => prev + 1);
    setToastMessage(`"${productName}" added to cart!`);
  }, []);

  const updateSection = useCallback(
    <K extends keyof ThemeConfig>(section: K, data: Partial<ThemeConfig[K]>) => {
      setHistoryState((prev) => {
        const currentTheme = prev.entries[prev.index] ?? DEFAULT_THEME_CONFIG;
        const currentSectionValue = currentTheme[section];
        const updatedTheme: ThemeConfig = {
          ...currentTheme,
          [section]:
            typeof currentSectionValue === 'object' && currentSectionValue !== null && !Array.isArray(currentSectionValue)
              ? { ...currentSectionValue, ...data }
              : data,
        };
        const nextEntries = [...prev.entries.slice(0, prev.index + 1), updatedTheme];
        return {
          entries: nextEntries,
          index: nextEntries.length - 1,
        };
      });
    },
    []
  );

  const reorderSections = useCallback((nextOrder: StoreSectionId[]) => {
    setHistoryState((prev) => {
      const currentTheme = prev.entries[prev.index] ?? DEFAULT_THEME_CONFIG;
      const updatedTheme: ThemeConfig = {
        ...currentTheme,
        sectionOrder: nextOrder,
      };
      const nextEntries = [...prev.entries.slice(0, prev.index + 1), updatedTheme];
      return {
        entries: nextEntries,
        index: nextEntries.length - 1,
      };
    });
  }, []);

  const undo = useCallback(() => {
    setHistoryState((prev) =>
      prev.index > 0 ? { ...prev, index: prev.index - 1 } : prev
    );
  }, []);

  const redo = useCallback(() => {
    setHistoryState((prev) =>
      prev.index < prev.entries.length - 1 ? { ...prev, index: prev.index + 1 } : prev
    );
  }, []);

  const resetTheme = useCallback(() => {
    setHistoryState({
      entries: [DEFAULT_THEME_CONFIG],
      index: 0,
    });
    setCartCount(2);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear theme from localStorage:', error);
    }
    setToastMessage('Theme reset to default settings.');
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
        reorderSections,
        undo,
        redo,
        canUndo: historyState.index > 0,
        canRedo: historyState.index < historyState.entries.length - 1,
        resetTheme,
        cartCount,
        addToCart,
        toastMessage,
        showToast,
        clearToast,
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