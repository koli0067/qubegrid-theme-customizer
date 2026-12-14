'use client';

import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { TextInput, TextArea, ToggleSwitch } from '@/components/ui/FormControls';
import { LocalImageInput } from '@/components/ui/LocalImageInput';

export function HeroTab() {
  const { theme, updateSection } = useTheme();
  const { enabled, heading, subheading, backgroundImageUrl, buttonText, buttonUrl } = theme.hero;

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

      <LocalImageInput
        label="Background Image"
        placeholder="https://..."
        description="Upload from device or paste an image URL"
        value={backgroundImageUrl}
        onChange={(nextUrl) => updateSection('hero', { backgroundImageUrl: nextUrl })}
        maxSizeMB={2}
      />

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