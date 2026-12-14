'use client';

import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { MOCK_PRODUCTS } from '@/data/mockData';

export function StoreProducts() {
  const { theme } = useTheme();
  const { enabled, sectionHeading, productsToShow, selectedProductIds } = theme.featuredProducts;

  if (!enabled) return null;

  const visibleProducts = MOCK_PRODUCTS
    .filter((product) => selectedProductIds.includes(product.id))
    .slice(0, productsToShow);

  return (
    <section id="shop" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-7 flex items-end justify-between">
        <div>
          <h2
            style={{ color: 'var(--theme-secondary)' }}
            className="text-2xl font-bold tracking-tight"
          >
            {sectionHeading || 'Featured Products'}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Showing {visibleProducts.length} of {selectedProductIds.length} selected items
          </p>
        </div>
      </div>

      {visibleProducts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-sm text-slate-500">
          No products selected. Choose products from the Featured Products tab.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs transition hover:shadow-md"
            >
              <div>
                <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  {product.badge && (
                    <span
                      style={{ backgroundColor: 'var(--theme-primary)' }}
                      className="absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-white"
                    >
                      {product.badge}
                    </span>
                  )}
                </div>

                <div className="p-4">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                    {product.category}
                  </p>
                  <h3 className="mt-1 text-sm font-semibold text-slate-800 line-clamp-1">
                    {product.name}
                  </h3>
                  <p
                    style={{ color: 'var(--theme-secondary)' }}
                    className="mt-1.5 text-base font-bold"
                  >
                    ${product.price.toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4">
                <button
                  type="button"
                  style={{ borderColor: 'var(--theme-primary)', color: 'var(--theme-primary)' }}
                  className="w-full rounded-lg border py-2 text-xs font-semibold transition hover:opacity-80"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}