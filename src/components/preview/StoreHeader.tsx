'use client';

import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, User } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export function StoreHeader() {
  const { theme, previewMode, cartCount, showToast } = useTheme();
  const { storeName } = theme.general;
  const { logoUrl, menuItems, showAnnouncementBar, announcementText } = theme.header;
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    setLogoError(false);
  }, [logoUrl]);

  const isMobilePreview = previewMode === 'mobile';

  const handleLinkClick = (e: React.MouseEvent, label: string, url: string) => {
    e.preventDefault();
    if (url === '#shop') {
      document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
    }
    showToast(`Navigated to "${label}" (${url})`);
  };

  return (
    <header className="w-full border-b border-slate-200 bg-white">
      {showAnnouncementBar && (
        <div
          style={{ backgroundColor: 'var(--theme-secondary)' }}
          className="px-3 py-2 text-center text-[11px] font-medium text-white"
        >
          {announcementText || 'Special Offer Available Now'}
        </div>
      )}

      <div className="mx-auto max-w-6xl px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          {/* Logo or Store Name */}
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, storeName || 'Home', '#')}
            className="flex items-center gap-2 shrink-0 min-w-0"
          >
            {logoUrl && !logoError ? (
              <img
                src={logoUrl}
                alt={storeName}
                onError={() => setLogoError(true)}
                className="h-7 w-auto object-contain"
              />
            ) : (
              <span
                style={{ color: 'var(--theme-secondary)' }}
                className={`font-extrabold tracking-tight truncate ${
                  isMobilePreview ? 'text-sm' : 'text-lg'
                }`}
              >
                {storeName || 'STORE'}
              </span>
            )}
          </a>

          {/* Desktop Navigation */}
          {!isMobilePreview && (
            <nav className="hidden md:flex items-center gap-6">
              {menuItems.map((item) => (
                <a
                  key={item.id}
                  href={item.url || '#'}
                  onClick={(e) => handleLinkClick(e, item.label, item.url)}
                  className="text-sm font-medium text-slate-600 transition hover:text-slate-950 whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}

          {/* Action Icons */}
          <div className="flex items-center gap-2 text-slate-700 shrink-0">
            <button
              type="button"
              onClick={() => showToast('Search bar opened (Demo preview)')}
              aria-label="Search"
              className="p-1 hover:text-slate-950 cursor-pointer"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => showToast('Account modal opened (Demo preview)')}
              aria-label="Account"
              className="p-1 hover:text-slate-950 cursor-pointer"
            >
              <User className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => showToast(`You have ${cartCount} items in your cart.`)}
              aria-label="Cart"
              className="relative p-1 hover:text-slate-950 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span
                style={{ backgroundColor: 'var(--theme-primary)' }}
                className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold text-white transition-transform"
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Preview Navigation Links */}
        {isMobilePreview && menuItems.length > 0 && (
          <nav className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-slate-100 pt-2">
            {menuItems.map((item) => (
              <a
                key={item.id}
                href={item.url || '#'}
                onClick={(e) => handleLinkClick(e, item.label, item.url)}
                className="text-xs font-medium text-slate-600 transition hover:text-slate-950"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}