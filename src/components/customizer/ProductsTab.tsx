'use client';

import React, { useState, useEffect } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { MOCK_PRODUCTS } from '@/data/mockData';
import { TextInput, ToggleSwitch, FieldWrapper } from '@/components/ui/FormControls';

function ProductThumb({ src, alt }: { src: string; alt: string }) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-slate-100 text-[10px] font-medium text-slate-400">
        N/A
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      className="h-9 w-9 shrink-0 rounded object-cover bg-slate-100"
    />
  );
}

export function ProductsTab() {
  const { theme, updateSection } = useTheme();
  const { enabled, sectionHeading, productsToShow, selectedProductIds } = theme.featuredProducts;

  const toggleProductSelection = (productId: string) => {
    const exists = selectedProductIds.includes(productId);
    const updatedIds = exists
      ? selectedProductIds.filter((id) => id !== productId)
      : [...selectedProductIds, productId];

    updateSection('featuredProducts', { selectedProductIds: updatedIds });
  };

  return (
    <div className="space-y-5">
      <ToggleSwitch
        label="Enable Featured Products"
        description="Show or hide the product grid section"
        checked={enabled}
        onChange={(checked) => updateSection('featuredProducts', { enabled: checked })}
      />

      <TextInput
        label="Section Heading"
        value={sectionHeading}
        onChange={(e) => updateSection('featuredProducts', { sectionHeading: e.target.value })}
      />

      <FieldWrapper
        label={`Number of Products to Display (${productsToShow})`}
        description="Maximum number of selected products shown in the grid"
      >
        <input
          type="range"
          min={1}
          max={8}
          value={productsToShow}
          onChange={(e) =>
            updateSection('featuredProducts', { productsToShow: Number(e.target.value) })
          }
          className="w-full accent-blue-600 cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-slate-400">
          <span>1</span>
          <span>4</span>
          <span>8</span>
        </div>
      </FieldWrapper>

      <FieldWrapper
        label="Select Products"
        description={`Selected: ${selectedProductIds.length} of ${MOCK_PRODUCTS.length}`}
      >
        <div className="max-h-60 space-y-2 overflow-y-auto pr-1">
          {MOCK_PRODUCTS.map((product) => {
            const isSelected = selectedProductIds.includes(product.id);
            return (
              <label
                key={product.id}
                className={`flex cursor-pointer items-center justify-between rounded-lg border p-2 transition ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50/50'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleProductSelection(product.id)}
                    className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <ProductThumb src={product.image} alt={product.name} />
                  <div className="truncate">
                    <p className="truncate text-xs font-medium text-slate-800">{product.name}</p>
                    <p className="text-[11px] text-slate-500">${product.price.toFixed(2)}</p>
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      </FieldWrapper>
    </div>
  );
}