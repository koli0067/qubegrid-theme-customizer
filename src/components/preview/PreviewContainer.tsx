'use client';

import React from 'react';
import { Monitor, Smartphone } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { StoreHeader } from './StoreHeader';
import { StoreHero } from './StoreHero';
import { StoreProducts } from './StoreProducts';
import { StoreFooter } from './StoreFooter';

const FONT_CLASS_MAP: Record<string, string> = {
  Inter: 'font-sans',
  Poppins: 'font-sans tracking-wide',
  Roboto: 'font-sans',
  'Playfair Display': 'font-serif',
};

export function PreviewContainer() {
  const { theme, previewMode, setPreviewMode } = useTheme();

  const cssVariables = {
    '--theme-primary': theme.general.primaryColor,
    '--theme-secondary': theme.general.secondaryColor,
  } as React.CSSProperties;

  const fontClass = FONT_CLASS_MAP[theme.general.font] || 'font-sans';

  return (
    <section className="flex flex-1 flex-col bg-slate-100/90 overflow-hidden">
      {/* Preview Toolbar */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-xs font-semibold text-slate-700">Live Storefront Preview</span>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setPreviewMode('desktop')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition ${
              previewMode === 'desktop'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" />
            <span>Desktop</span>
          </button>

          <button
            type="button"
            onClick={() => setPreviewMode('mobile')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition ${
              previewMode === 'mobile'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
            <span>Mobile</span>
          </button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 flex justify-center items-start">
        <div
          style={cssVariables}
          className={`flex min-h-full flex-col bg-white shadow-lg transition-all duration-300 ${fontClass} ${
            previewMode === 'mobile'
              ? 'w-[375px] rounded-[28px] border-[8px] border-slate-800 overflow-hidden'
              : 'w-full rounded-xl border border-slate-200 overflow-hidden'
          }`}
        >
          <StoreHeader />
          <main className="flex-1">
            <StoreHero />
            <StoreProducts />
          </main>
          <StoreFooter />
        </div>
      </div>
    </section>
  );
}