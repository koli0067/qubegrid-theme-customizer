'use client';

import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { TextInput, ToggleSwitch, FieldWrapper } from '@/components/ui/FormControls';
import { LocalImageInput } from '@/components/ui/LocalImageInput';

export function HeaderTab() {
  const { theme, updateSection } = useTheme();
  const { logoUrl, menuItems, showAnnouncementBar, announcementText } = theme.header;

  const [newLabel, setNewLabel] = useState('');
  const [newUrl, setNewUrl] = useState('');

  const handleAddMenuItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim()) return;

    const updatedItems = [
      ...menuItems,
      {
        id: `nav-${Date.now()}`,
        label: newLabel.trim(),
        url: newUrl.trim() || '#',
      },
    ];

    updateSection('header', { menuItems: updatedItems });
    setNewLabel('');
    setNewUrl('');
  };

  const handleRemoveMenuItem = (id: string) => {
    const filtered = menuItems.filter((item) => item.id !== id);
    updateSection('header', { menuItems: filtered });
  };

  const handleUpdateMenuItem = (id: string, field: 'label' | 'url', value: string) => {
    const updated = menuItems.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    );
    updateSection('header', { menuItems: updated });
  };

  return (
    <div className="space-y-5">
      <LocalImageInput
        label="Logo Image"
        placeholder="https://example.com/logo.png"
        description="Upload a local image or paste a URL. Leave empty to show store name."
        value={logoUrl}
        onChange={(nextUrl) => updateSection('header', { logoUrl: nextUrl })}
        maxSizeMB={1}
      />

      <ToggleSwitch
        label="Announcement Bar"
        description="Show promotional banner above header"
        checked={showAnnouncementBar}
        onChange={(checked) => updateSection('header', { showAnnouncementBar: checked })}
      />

      {showAnnouncementBar && (
        <TextInput
          label="Announcement Text"
          value={announcementText}
          onChange={(e) => updateSection('header', { announcementText: e.target.value })}
        />
      )}

      <FieldWrapper label="Navigation Menu Items">
        <div className="space-y-2">
          {menuItems.map((item) => (
            <div key={item.id} className="flex items-center gap-2">
              <input
                type="text"
                value={item.label}
                onChange={(e) => handleUpdateMenuItem(item.id, 'label', e.target.value)}
                placeholder="Label"
                className="w-1/2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
              />
              <input
                type="text"
                value={item.url}
                onChange={(e) => handleUpdateMenuItem(item.id, 'url', e.target.value)}
                placeholder="URL"
                className="w-1/2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-600 focus:border-blue-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => handleRemoveMenuItem(item.id)}
                title="Remove item"
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <form onSubmit={handleAddMenuItem} className="mt-3 flex items-center gap-2 pt-2 border-t border-slate-100">
          <input
            type="text"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            placeholder="New link label"
            className="w-2/5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs focus:border-blue-500 focus:bg-white focus:outline-none"
          />
          <input
            type="text"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            placeholder="#section"
            className="w-2/5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs focus:border-blue-500 focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-slate-800"
          >
            <Plus className="h-3.5 w-3.5" /> Add
          </button>
        </form>
      </FieldWrapper>
    </div>
  );
}