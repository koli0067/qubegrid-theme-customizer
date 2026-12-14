'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export function StoreHero() {
  const { theme, showToast } = useTheme();
  const { enabled, heading, subheading, backgroundImageUrl, buttonText, buttonUrl } = theme.hero;
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [backgroundImageUrl]);

  if (!enabled) return null;

  const handleHeroCta = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
    showToast(`Clicked "${buttonText}" (${buttonUrl || '#'})`);
  };

  return (
    <section className="relative overflow-hidden bg-slate-900 text-white">
      {backgroundImageUrl && !imageError && (
        <img
          src={backgroundImageUrl}
          alt={heading}
          onError={() => setImageError(true)}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/50 to-transparent" />

      <div className="relative mx-auto flex min-h-[380px] max-w-6xl flex-col justify-center px-6 py-14 sm:px-10">
        <div className="max-w-xl space-y-4">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            {heading}
          </h1>
          <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
            {subheading}
          </p>
          {buttonText && (
            <div className="pt-2">
              <a
                href={buttonUrl || '#'}
                onClick={handleHeroCta}
                style={{ backgroundColor: 'var(--theme-primary)' }}
                className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
              >
                <span>{buttonText}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}