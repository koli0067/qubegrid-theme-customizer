'use client';

import React, { useMemo } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { ThemeConfig } from '@/types/theme';
import { FieldWrapper } from '@/components/ui/FormControls';
import {
  DynamicFormRenderer,
  DynamicFieldConfig,
} from '@/components/ui/DynamicFormRenderer';

type FooterValues = Pick<ThemeConfig['footer'], 'description' | 'copyrightText'>;

export function FooterTab() {
  const { theme, updateSection } = useTheme();
  const { description, socialLinks, copyrightText } = theme.footer;

  const fields = useMemo<DynamicFieldConfig<FooterValues>[]>(
    () => [
      {
        key: 'description',
        label: 'Footer Description',
        type: 'textarea',
        colSpan: 2,
      },
      {
        key: 'copyrightText',
        label: 'Copyright Text',
        type: 'text',
        colSpan: 2,
      },
    ],
    []
  );

  const handleFieldChange = <K extends keyof FooterValues>(
    key: K,
    value: FooterValues[K]
  ) => {
    updateSection('footer', { [key]: value } as Partial<ThemeConfig['footer']>);
  };

  const handleSocialUrlChange = (id: string, newUrl: string) => {
    const updated = socialLinks.map((link) =>
      link.id === id ? { ...link, url: newUrl } : link
    );
    updateSection('footer', { socialLinks: updated });
  };

  return (
    <div className="space-y-5">
      <DynamicFormRenderer<FooterValues>
        fields={fields}
        values={{ description, copyrightText }}
        onFieldChange={handleFieldChange}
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
    </div>
  );
}