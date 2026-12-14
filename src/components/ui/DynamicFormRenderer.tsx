'use client';

import React from 'react';
import {
  TextInput,
  TextArea,
  ToggleSwitch,
  ColorPicker,
  FieldWrapper,
} from './FormControls';
import { LocalImageInput } from './LocalImageInput';

export interface SelectOption {
  label: string;
  value: string;
}

export type DynamicFieldType =
  | 'text'
  | 'textarea'
  | 'color'
  | 'select'
  | 'toggle'
  | 'image';

export interface DynamicFieldConfig<T extends Record<string, any>> {
  key: keyof T & string;
  label: string;
  type: DynamicFieldType;
  placeholder?: string;
  description?: string;
  rows?: number;
  options?: SelectOption[];
  maxSizeMB?: number;
  colSpan?: 1 | 2;
  visibleWhen?: (values: T) => boolean;
}

interface DynamicFormRendererProps<T extends Record<string, any>> {
  fields: DynamicFieldConfig<T>[];
  values: T;
  onFieldChange: <K extends keyof T>(key: K, value: T[K]) => void;
}

export function DynamicFormRenderer<T extends Record<string, any>>({
  fields,
  values,
  onFieldChange,
}: DynamicFormRendererProps<T>) {
  const visibleFields = fields.filter((field) =>
    field.visibleWhen ? field.visibleWhen(values) : true
  );

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {visibleFields.map((field) => {
        const currentValue = values[field.key];
        const spanClass = field.colSpan === 1 ? 'sm:col-span-1' : 'sm:col-span-2';

        let control: React.ReactNode = null;

        switch (field.type) {
          case 'text':
            control = (
              <TextInput
                label={field.label}
                description={field.description}
                placeholder={field.placeholder}
                value={typeof currentValue === 'string' ? currentValue : ''}
                onChange={(e) =>
                  onFieldChange(field.key, e.target.value as T[keyof T])
                }
              />
            );
            break;

          case 'textarea':
            control = (
              <TextArea
                label={field.label}
                description={field.description}
                placeholder={field.placeholder}
                rows={field.rows}
                value={typeof currentValue === 'string' ? currentValue : ''}
                onChange={(e) =>
                  onFieldChange(field.key, e.target.value as T[keyof T])
                }
              />
            );
            break;

          case 'color':
            control = (
              <ColorPicker
                label={field.label}
                value={typeof currentValue === 'string' ? currentValue : '#000000'}
                onChange={(color) =>
                  onFieldChange(field.key, color as T[keyof T])
                }
              />
            );
            break;

          case 'select':
            control = (
              <FieldWrapper label={field.label} description={field.description}>
                <select
                  value={typeof currentValue === 'string' ? currentValue : ''}
                  onChange={(e) =>
                    onFieldChange(field.key, e.target.value as T[keyof T])
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-2xs focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                >
                  {(field.options || []).map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </FieldWrapper>
            );
            break;

          case 'toggle':
            control = (
              <ToggleSwitch
                label={field.label}
                description={field.description}
                checked={Boolean(currentValue)}
                onChange={(checked) =>
                  onFieldChange(field.key, checked as T[keyof T])
                }
              />
            );
            break;

          case 'image':
            control = (
              <LocalImageInput
                label={field.label}
                description={field.description}
                placeholder={field.placeholder}
                maxSizeMB={field.maxSizeMB}
                value={typeof currentValue === 'string' ? currentValue : ''}
                onChange={(nextUrl) =>
                  onFieldChange(field.key, nextUrl as T[keyof T])
                }
              />
            );
            break;
        }

        return (
          <div key={field.key} className={spanClass}>
            {control}
          </div>
        );
      })}
    </div>
  );
}