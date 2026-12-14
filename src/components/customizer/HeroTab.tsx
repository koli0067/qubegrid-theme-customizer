'use client';

import React from 'react';
import { Upload } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { TextInput, TextArea, ToggleSwitch, FieldWrapper } from '@/components/ui/FormControls';

export function HeroTab() {
  const { theme, updateSection } = useTheme();
  const { enabled, heading, subheading, backgroundImageUrl, buttonText, buttonUrl } = theme.hero;

  const handleLocalImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      updateSection('hero', { backgroundImageUrl: objectUrl });
    }
  };

  return (
    <div className="space-y-5">
      <ToggleSwitch
        label="Enable Hero Section"
        description="Toggle visibility of the main hero banner"
        checked={enabled}
        onChange={(checked) => updateSection('hero', { enabled: checked })}
      />

      <TextInput
        label="Heading"
        value={heading}
        onChange={(e) => updateSection('hero', { heading: e.target.value })}
      />

      <TextArea
        label="Subheading"
        value={subheading}
        onChange={(e) => updateSection('hero', { subheading: e.target.value })}
      />

      <FieldWrapper label="Background Image URL" description="Paste image URL or upload local image">
        <div className="space-y-2">
          <input
            type="text"
            value={backgroundImageUrl}
            onChange={(e) => updateSection('hero', { backgroundImageUrl: e.target.value })}
            placeholder="https://..."
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
          />
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-blue-400 hover:bg-blue-50/40">
            <Upload className="h-3.5 w-3.5" />
            <span>Choose Local Image</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleLocalImageUpload}
              className="hidden"
            />
          </label>
        </div>
      </FieldWrapper>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextInput
          label="Button Text"
          value={buttonText}
          onChange={(e) => updateSection('hero', { buttonText: e.target.value })}
        />
        <TextInput
          label="Button URL"
          value={buttonUrl}
          onChange={(e) => updateSection('hero', { buttonUrl: e.target.value })}
        />
      </div>
    </div>
  );
}