'use client';

import React from 'react';
import { Undo2, Redo2, RotateCcw, Layers } from 'lucide-react';
import { ThemeProvider, useTheme } from '@/context/ThemeContext';
import { CustomizerPanel } from '@/components/customizer/CustomizerPanel';
import { PreviewContainer } from '@/components/preview/PreviewContainer';

function CustomizerWorkspace() {
  const { undo, redo, canUndo, canRedo, resetTheme } = useTheme();

  const handleReset = () => {
    const confirmed = window.confirm(
      'Are you sure you want to reset all theme customizations to default?'
    );
    if (confirmed) {
      resetTheme();
    }
  };

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-slate-50 text-slate-900">
      {/* Top Bar */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
            <Layers className="h-4 w-4" />
          </div>
          <div>
            <span className="text-sm font-bold tracking-tight text-slate-900">QubeGrid</span>
            <span className="ml-2 hidden text-xs text-slate-500 sm:inline">
              Theme Customization Interface
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={undo}
            disabled={!canUndo}
            title="Undo"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Undo2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Undo</span>
          </button>

          <button
            type="button"
            onClick={redo}
            disabled={!canRedo}
            title="Redo"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Redo2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Redo</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50/60 px-2.5 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-100/70"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="flex flex-1 flex-col overflow-y-auto lg:flex-row lg:overflow-hidden">
        <CustomizerPanel />
        <PreviewContainer />
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <ThemeProvider>
      <CustomizerWorkspace />
    </ThemeProvider>
  );
}