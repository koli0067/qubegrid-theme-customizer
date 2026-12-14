'use client';

import React, { useEffect } from 'react';
import { Settings, PanelTop, Image as ImageIcon, ShoppingBag, PanelBottom } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { ActiveTab } from '@/types/theme';
import { GeneralTab } from './GeneralTab';
import { HeaderTab } from './HeaderTab';
import { HeroTab } from './HeroTab';
import { ProductsTab } from './ProductsTab';
import { FooterTab } from './FooterTab';
import { SectionOrderControl } from '../SectionOrderControl';


const TABS: { id: ActiveTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'general', label: 'General', icon: Settings },
  { id: 'header', label: 'Header', icon: PanelTop },
  { id: 'hero', label: 'Hero', icon: ImageIcon },
  { id: 'products', label: 'Products', icon: ShoppingBag },
  { id: 'footer', label: 'Footer', icon: PanelBottom },
];

export function CustomizerPanel() {
  const {
    theme,
    activeTab,
    setActiveTab,
    reorderSections,
    undo,
    redo,
    canUndo,
    canRedo,
  } = useTheme();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTypingField =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if (isTypingField) return;

      const isMod = e.ctrlKey || e.metaKey;
      if (!isMod) return;

      if (e.key.toLowerCase() === 'z' && !e.shiftKey) {
        if (canUndo) {
          e.preventDefault();
          undo();
        }
      } else if (
        (e.key.toLowerCase() === 'z' && e.shiftKey) ||
        e.key.toLowerCase() === 'y'
      ) {
        if (canRedo) {
          e.preventDefault();
          redo();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [canUndo, canRedo, undo, redo]);

  return (
    <aside className="flex h-full w-full flex-col border-r border-slate-200 bg-white lg:w-[390px] xl:w-[420px] shrink-0">
      {/* 5 Tabs Navigation */}
      <div className="grid grid-cols-5 border-b border-slate-200 bg-slate-50/80">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center gap-1 border-b-2 py-3 text-[11px] font-medium transition ${
                isActive
                  ? 'border-blue-600 bg-white text-blue-600'
                  : 'border-transparent text-slate-500 hover:bg-slate-100/70 hover:text-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tab Body */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        <div>
          <div className="mb-4 pb-2 border-b border-slate-100">
            <h2 className="text-sm font-bold text-slate-800 capitalize">
              {activeTab === 'products' ? 'Featured Products' : `${activeTab} Settings`}
            </h2>
            <p className="text-xs text-slate-500">
              Changes reflect immediately in the live preview.
            </p>
          </div>

          {activeTab === 'general' && <GeneralTab />}
          {activeTab === 'header' && <HeaderTab />}
          {activeTab === 'hero' && <HeroTab />}
          {activeTab === 'products' && <ProductsTab />}
          {activeTab === 'footer' && <FooterTab />}
        </div>

        <div className="border-t border-slate-200 pt-5">
          <SectionOrderControl
            order={theme.sectionOrder}
            onChange={reorderSections}
          />
        </div>
      </div>
    </aside>
  );
}