'use client';

import React from 'react';
import { Globe, Share2, MessageCircle, Video } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

const SOCIAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  facebook: Globe,
  instagram: Share2,
  twitter: MessageCircle,
  youtube: Video,
};

function getSafeHref(url?: string): string {
  if (!url) return '#';
  const trimmed = url.trim();
  if (
    trimmed.startsWith('#') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://')
  ) {
    return trimmed;
  }
  return '#';
}

export function StoreFooter() {
  const { theme } = useTheme();
  const { storeName } = theme.general;
  const { description, socialLinks, copyrightText } = theme.footer;

  return (
    <footer
      style={{ backgroundColor: 'var(--theme-secondary)' }}
      className="mt-auto text-slate-200"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-start">
          <div className="max-w-sm space-y-2">
            <h3 className="text-lg font-bold tracking-tight text-white">
              {storeName || 'STORE'}
            </h3>
            <p className="text-xs leading-relaxed text-slate-300">
              {description}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = SOCIAL_ICONS[social.platform] || Globe;
              const safeHref = getSafeHref(social.url);
              return (
                <a
                  key={social.id}
                  href={safeHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.platform}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-slate-400 sm:text-left">
          {copyrightText}
        </div>
      </div>
    </footer>
  );
}