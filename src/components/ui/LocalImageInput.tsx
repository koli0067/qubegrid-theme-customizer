'use client';

import React, { useRef, useState } from 'react';
import { Upload, X } from 'lucide-react';
import { FieldWrapper } from './FormControls';

interface LocalImageInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  description?: string;
  maxSizeMB?: number;
}

export function LocalImageInput({
  label,
  value,
  onChange,
  placeholder = 'https://example.com/image.png',
  description,
  maxSizeMB = 2,
}: LocalImageInputProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMsg(null);

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (PNG, JPG, WebP, SVG).');
      e.target.value = '';
      return;
    }

    const maxBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxBytes) {
      setErrorMsg(`Image size must be ${maxSizeMB}MB or smaller.`);
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result);
      }
    };
    reader.onerror = () => {
      setErrorMsg('Could not read the selected image file.');
    };
    reader.readAsDataURL(file);

    e.target.value = '';
  };

  return (
    <FieldWrapper label={label} description={description}>
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={value}
            onChange={(e) => {
              setErrorMsg(null);
              onChange(e.target.value);
            }}
            placeholder={placeholder}
            className="w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-2xs transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-100 cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Upload</span>
          </button>

          {value && (
            <button
              type="button"
              onClick={() => {
                setErrorMsg(null);
                onChange('');
              }}
              title="Clear image"
              className="inline-flex shrink-0 items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        {errorMsg && (
          <p className="text-[11px] font-medium text-rose-600">{errorMsg}</p>
        )}

        {value && !errorMsg && (
          <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50/70 p-2">
            <img
              src={value}
              alt={`${label} preview`}
              className="h-10 w-14 shrink-0 rounded object-cover border border-slate-200 bg-white"
            />
            <span className="truncate text-[11px] text-slate-500">
              {value.startsWith('data:') ? 'Local image selected' : value}
            </span>
          </div>
        )}
      </div>
    </FieldWrapper>
  );
}