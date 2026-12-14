'use client';

import React, { useState } from 'react';
import { GripVertical, ArrowUp, ArrowDown } from 'lucide-react';
import { StoreSectionId } from '@/types/theme';

interface SectionOrderControlProps {
  order: StoreSectionId[];
  onChange: (nextOrder: StoreSectionId[]) => void;
}

const SECTION_META: Record<StoreSectionId, { title: string; subtitle: string }> = {
  hero: {
    title: 'Hero Banner',
    subtitle: 'Full-width banner & primary call-to-action',
  },
  products: {
    title: 'Featured Products',
    subtitle: 'Product grid & quick add-to-cart cards',
  },
};

export function SectionOrderControl({ order, onChange }: SectionOrderControlProps) {
  const [draggedId, setDraggedId] = useState<StoreSectionId | null>(null);
  const [dragOverId, setDragOverId] = useState<StoreSectionId | null>(null);

  const moveItem = (fromIndex: number, toIndex: number) => {
    if (
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= order.length ||
      toIndex >= order.length ||
      fromIndex === toIndex
    ) {
      return;
    }
    const updated = [...order];
    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, moved);
    onChange(updated);
  };

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, id: StoreSectionId) => {
    setDraggedId(id);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>, targetId: StoreSectionId) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverId !== targetId) {
      setDragOverId(targetId);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, targetId: StoreSectionId) => {
    e.preventDefault();
    const sourceId = (e.dataTransfer.getData('text/plain') as StoreSectionId) || draggedId;
    setDraggedId(null);
    setDragOverId(null);

    if (!sourceId || sourceId === targetId) return;
    const fromIndex = order.indexOf(sourceId);
    const toIndex = order.indexOf(targetId);
    moveItem(fromIndex, toIndex);
  };

  const handleDragEnd = () => {
    setDraggedId(null);
    setDragOverId(null);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
          Section Order (Drag to Reorder)
        </span>
        <span className="text-[11px] text-slate-400">Main Content</span>
      </div>

      <div className="space-y-2">
        {order.map((sectionId, index) => {
          const meta = SECTION_META[sectionId];
          const isDragging = draggedId === sectionId;
          const isDragOver = dragOverId === sectionId && draggedId !== sectionId;

          return (
            <div
              key={sectionId}
              draggable
              onDragStart={(e) => handleDragStart(e, sectionId)}
              onDragOver={(e) => handleDragOver(e, sectionId)}
              onDrop={(e) => handleDrop(e, sectionId)}
              onDragEnd={handleDragEnd}
              className={`flex items-center justify-between rounded-xl border bg-white px-3 py-2.5 transition ${
                isDragging
                  ? 'opacity-50 border-blue-400 shadow-sm'
                  : isDragOver
                  ? 'border-blue-500 ring-2 ring-blue-500/20'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  title="Drag to reorder"
                  className="cursor-grab active:cursor-grabbing text-slate-400 hover:text-slate-600"
                >
                  <GripVertical className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-800 truncate">
                    {index + 1}. {meta.title}
                  </p>
                  <p className="text-[11px] text-slate-400 truncate">{meta.subtitle}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => moveItem(index, index - 1)}
                  disabled={index === 0}
                  aria-label={`Move ${meta.title} up`}
                  className="rounded-md p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveItem(index, index + 1)}
                  disabled={index === order.length - 1}
                  aria-label={`Move ${meta.title} down`}
                  className="rounded-md p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}