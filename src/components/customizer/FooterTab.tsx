'use client';

import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { TextInput, TextArea, FieldWrapper } from '@/components/ui/FormControls';

export function FooterTab() {
  const { theme, updateSection } = useTheme();
  const { description, socialLinks, copyrightText } = theme.footer;

  const handleSocialUrlChange = (id: string, newUrl: string) => {
    const updated = socialLinks.map((link) =>
      link.id === id ? { ...link, url: newUrl } : link
    );
    updateSection('footer', { socialLinks: updated });
  };

  return (
    <div className="space-y-5">
      <TextArea
        label="Footer Description"
        value={description}
        onChange={(e) => updateSection('footer', { description: e.target.value })}
      />

      <FieldWrapper label="Social Media Links">
        <div className="space-y-2.5">
          {socialLinks.map((link) => (
            <div key={link.id}>
              <span className="mb-1 block text-xs font-medium capitalize text-slate-600">
                {link.platform}
              </span>
              <input
                type="url"
                value={link.url}
                onChange={(e) => handleSocialUrlChange(link.id, e.target.value)}
                placeholder={`https://${link.platform}.com/yourstore`}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
              />
            </div>
          ))}
        </div>
      </FieldWrapper>

      <TextInput
        label="Copyright Text"
        value={copyrightText}
        onChange={(e) => updateSection('footer', { copyrightText: e.target.value })}
      />
    </div>
  );
}