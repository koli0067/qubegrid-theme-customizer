'use client';

import React from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface ToastBannerProps {
  message: string | null;
  onClose: () => void;
}

export function ToastBanner({ message, onClose }: ToastBannerProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-5 bottom-5 z-50 flex max-w-sm items-center gap-3 rounded-xl border border-slate-200/90 bg-white/95 px-4 py-3 text-slate-800 shadow-xl backdrop-blur-md transition-all duration-300 ease-out"
    >
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
        <CheckCircle2 className="h-4 w-4" />
      </div>

      <div className="flex-1 text-xs font-medium leading-snug text-slate-700">
        {message}
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close notification"
        className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}