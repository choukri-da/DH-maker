'use client';

import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, SlidersHorizontal } from 'lucide-react';
import {
  CATEGORY_TREE,
  type Product,
  type ProductCategory,
} from '@/types/database';
import { useStore } from '@/store/useStore';
import { ProductCard } from './ProductCard';

type SortOption = 'newest' | 'price-asc' | 'price-desc';

const normalizeCategory = (value: string) =>
  value.toLowerCase().replaceAll('&', 'and').trim();

export function MarketplaceHome({ products }: { products: Product[] }) {
  const {
    searchQuery,
    selectedCategory,
    selectedSubcategory,
    setSelectedCategory,
    setSelectedSubcategory,
    resetFilters,
  } = useStore();

  const [showAllNew, setShowAllNew] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  const activeCategoryMeta = useMemo(
    () => CATEGORY_TREE.find((c) => c.name === selectedCategory) ?? null,
    [selectedCategory]
  );

  const latestProducts = useMemo(() => {
    return showAllNew ? products : products.slice(0, 6);
  }, [products, showAllNew]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.location ?? '').toLowerCase().includes(q)
      );
    }

    if (selectedCategory) {
      const target = normalizeCategory(selectedCategory);
      list = list.filter((p) => normalizeCategory(p.category) === target);
    }

    if (selectedSubcategory) {
      const subTarget = selectedSubcategory.toLowerCase();
      list = list.filter(
        (p) =>
          (p.subcategory ?? '').toLowerCase() === subTarget ||
          p.name.toLowerCase().includes(subTarget) ||
          p.description.toLowerCase().includes(subTarget)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => Number(b.price) - Number(a.price));
    } else {
      list.sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    }

    return list;
  }, [products, searchQuery, selectedCategory, selectedSubcategory, sortBy]);

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-8 sm:px-6 lg:px-8">
      {/* 1. Recently Added / New Arrivals */}
      <section id="new-arrivals" className="scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600">
              Just Landed
            </span>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Recently Added
            </h1>
          </div>

          {products.length > 6 && (
            <button
              type="button"
              onClick={() => setShowAllNew((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 transition hover:text-zinc-600"
            >
              {showAllNew ? 'Show Less' : 'View All'}
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestProducts.map((product) => (
            <ProductCard key={product.id} product={product} isNew />
          ))}
        </div>
      </section>

      {/* 2. Main Categories (Circular) */}
      <section id="categories" className="scroll-mt-24 space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-600">
              Explore
            </span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900">
              Main Categories
            </h2>
          </div>

          {selectedCategory && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-100"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Categories
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORY_TREE.map((cat) => {
            const isActive = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => setSelectedCategory(cat.name as ProductCategory)}
                className="group flex flex-col items-center text-center focus:outline-none"
              >
                <div
                  className={`relative h-28 w-28 overflow-hidden rounded-full border-2 p-1 transition-all duration-300 sm:h-32 sm:w-32 ${
                    isActive
                      ? 'border-zinc-900 shadow-md ring-4 ring-zinc-900/10'
                      : 'border-zinc-200 group-hover:border-zinc-400 group-hover:shadow-md'
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-full w-full rounded-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <span
                  className={`mt-3 text-xs font-semibold leading-snug sm:text-sm ${
                    isActive ? 'text-zinc-900' : 'text-zinc-700 group-hover:text-zinc-900'
                  }`}
                >
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3. Subcategories Navigation (shown when a main category is clicked) */}
        {activeCategoryMeta && (
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-zinc-500">
                  Subcategories in
                </p>
                <h3 className="text-lg font-bold text-zinc-900">
                  {activeCategoryMeta.name}
                </h3>
              </div>

              {selectedSubcategory && (
                <button
                  type="button"
                  onClick={() => setSelectedSubcategory(null)}
                  className="text-xs font-semibold text-zinc-600 hover:text-zinc-900 hover:underline"
                >
                  Clear subcategory filter
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {activeCategoryMeta.subcategories.map((sub) => {
                const isSubActive = selectedSubcategory === sub.name;
                return (
                  <button
                    key={sub.name}
                    type="button"
                    onClick={() => setSelectedSubcategory(sub.name)}
                    className={`group flex items-center gap-3 rounded-xl border p-2.5 text-left transition ${
                      isSubActive
                        ? 'border-zinc-900 bg-zinc-900 text-white shadow-sm'
                        : 'border-zinc-200 bg-zinc-50/70 text-zinc-800 hover:border-zinc-300 hover:bg-white'
                    }`}
                  >
                    <img
                      src={sub.image}
                      alt={sub.name}
                      className="h-12 w-12 shrink-0 rounded-lg object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="text-xs font-semibold leading-tight sm:text-sm">
                      {sub.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* 4. Browse / Filtered Catalog */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-4">
          <div>
            <h2 className="text-xl font-bold text-zinc-900">
              {selectedSubcategory
                ? selectedSubcategory
                : selectedCategory
                ? selectedCategory
                : searchQuery
                ? `Results for "${searchQuery}"`
                : 'Explore All Listings'}
            </h2>
            <p className="text-xs text-zinc-500">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'listing' : 'listings'} found
            </p>
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-zinc-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 focus:border-zinc-400 focus:outline-none"
            >
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center">
            <p className="text-sm font-medium text-zinc-700">
              No products match your current filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
