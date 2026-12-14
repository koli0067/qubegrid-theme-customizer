'use client';

import React, { useMemo } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { FontOption, ThemeConfig } from '@/types/theme';
import {
  DynamicFormRenderer,
  DynamicFieldConfig,
} from '@/components/ui/DynamicFormRenderer';

type GeneralValues = ThemeConfig['general'];

const FONT_OPTIONS: FontOption[] = ['Inter', 'Poppins', 'Roboto', 'Playfair Display'];

export function GeneralTab() {
  const { theme, updateSection } = useTheme();

  const fields = useMemo<DynamicFieldConfig<GeneralValues>[]>(
    () => [
      {
        key: 'storeName',
        label: 'Store Name',
        type: 'text',
        placeholder: 'Enter store name',
        colSpan: 2,
      },
      {
        key: 'primaryColor',
        label: 'Primary Color',
        type: 'color',
        colSpan: 1,
      },
      {
        key: 'secondaryColor',
        label: 'Secondary Color',
        type: 'color',
        colSpan: 1,
      },
      {
        key: 'font',
        label: 'Font Selection',
        type: 'select',
        description: 'Applies across the live storefront preview',
        options: FONT_OPTIONS.map((fontName) => ({
          label: fontName,
          value: fontName,
        })),
        colSpan: 2,
      },
    ],
    []
  );

  const handleFieldChange = <K extends keyof GeneralValues>(
    key: K,
    value: GeneralValues[K]
  ) => {
    updateSection('general', { [key]: value } as Partial<GeneralValues>);
  };

  return (
    <DynamicFormRenderer<GeneralValues>
      fields={fields}
      values={theme.general}
      onFieldChange={handleFieldChange}
    />
  );
}