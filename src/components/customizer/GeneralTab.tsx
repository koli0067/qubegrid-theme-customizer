'use client';

import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { FontOption } from '@/types/theme';
import { TextInput, ColorPicker, FieldWrapper } from '@/components/ui/FormControls';

const FONT_OPTIONS: FontOption[] = ['Inter', 'Poppins', 'Roboto', 'Playfair Display'];

export function GeneralTab() {
  const { theme, updateSection } = useTheme();
  const { storeName, primaryColor, secondaryColor, font } = theme.general;

  return (
    <div className="space-y-5">
      <TextInput
        label="Store Name"
        placeholder="Enter store name"
        value={storeName}
        onChange={(e) => updateSection('general', { storeName: e.target.value })}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ColorPicker
          label="Primary Color"
          value={primaryColor}
          onChange={(color) => updateSection('general', { primaryColor: color })}
        />
        <ColorPicker
          label="Secondary Color"
          value={secondaryColor}
          onChange={(color) => updateSection('general', { secondaryColor: color })}
        />
      </div>

      <FieldWrapper label="Font Selection" description="Applies across the live storefront preview">
        <select
          value={font}
          onChange={(e) => updateSection('general', { font: e.target.value as FontOption })}
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-2xs focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
        >
          {FONT_OPTIONS.map((fontName) => (
            <option key={fontName} value={fontName}>
              {fontName}
            </option>
          ))}
        </select>
      </FieldWrapper>
    </div>
  );
}