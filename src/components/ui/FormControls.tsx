'use client';

import React from 'react';

interface FieldWrapperProps {
  label: string;
  description?: string;
  children: React.ReactNode;
}

export function FieldWrapper({ label, description, children }: FieldWrapperProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
        {label}
      </label>
      {children}
      {description && <p className="text-[11px] text-slate-400">{description}</p>}
    </div>
  );
}

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  description?: string;
}

export function TextInput({ label, description, className = '', ...props }: TextInputProps) {
  return (
    <FieldWrapper label={label} description={description}>
      <input
        {...props}
        className={`w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-2xs transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none ${className}`}
      />
    </FieldWrapper>
  );
}

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  description?: string;
}

export function TextArea({ label, description, className = '', ...props }: TextAreaProps) {
  return (
    <FieldWrapper label={label} description={description}>
      <textarea
        {...props}
        rows={props.rows || 3}
        className={`w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-2xs transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none ${className}`}
      />
    </FieldWrapper>
  );
}

interface ToggleSwitchProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function ToggleSwitch({ label, description, checked, onChange }: ToggleSwitchProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-3">
      <div className="pr-3">
        <span className="block text-sm font-medium text-slate-800">{label}</span>
        {description && <span className="block text-xs text-slate-500">{description}</span>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
          checked ? 'bg-blue-600' : 'bg-slate-300'
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition duration-200 ease-in-out ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
}

interface ColorPickerProps {
  label: string;
  value: string;
  onChange: (color: string) => void;
}

const HEX_6_REGEX = /^#[0-9A-Fa-f]{6}$/;

export function ColorPicker({ label, value, onChange }: ColorPickerProps) {
  const safePickerValue = HEX_6_REGEX.test(value) ? value : '#000000';

  return (
    <FieldWrapper label={label}>
      <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white p-2">
        <input
          type="color"
          value={safePickerValue}
          onChange={(e) => onChange(e.target.value)}
          className="h-8 w-10 cursor-pointer rounded border-0 bg-transparent p-0"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          maxLength={7}
          className="w-full font-mono text-xs font-medium text-slate-700 uppercase focus:outline-none"
        />
      </div>
    </FieldWrapper>
  );
}