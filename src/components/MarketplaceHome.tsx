'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, SlidersHorizontal } from 'lucide-react';
import {
  CATEGORY_TREE,
  type Product,
  type ProductCategory,
} from '@/types/database';
import { useStore } from '@/store/useStore';
import { ProductCard } from './ProductCard';

type SortOption = 'newest' | 'price-asc' | 'price-desc';

const categorySlug = (name: string) =>
  name.toLowerCase().replaceAll('&', 'and').replaceAll(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const normalizeCategory = (value: string) =>
  value.toLowerCase().replaceAll('&', 'and').trim();

export function MarketplaceHome({ products }: { products: Product[] }) {
  const {
    searchQuery,
    selectedCategory,
    selectedSubcategory,
    setSelectedCategory,
    resetFilters,
  } = useStore();

  const [showAllNew, setShowAllNew] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  const latestProducts = useMemo(
    () => (showAllNew ? products : products.slice(0, 3)),
    [products, showAllNew]
  );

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
      <section id="new-arrivals" className="scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-amber-600">Fresh additions</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              New arrivals
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500">
              A first look at the latest products across the D.H-maker marketplace.
            </p>
          </div>
          {products.length > 3 && (
            <button
              type="button"
              onClick={() => setShowAllNew((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 transition hover:border-zinc-400 hover:bg-zinc-50"
            >
              {showAllNew ? 'Show less' : 'View all products'}
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>

        {latestProducts.length ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {latestProducts.map((product) => (
              <ProductCard key={product.id} product={product} isNew />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center text-sm text-zinc-500">
            New products will appear here as soon as they are added.
          </p>
        )}
      </section>

      <section id="categories" className="scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-amber-600">Find what you need</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
              Explore categories
            </h2>
            <p className="mt-2 text-sm text-zinc-500">
              Browse practical equipment and accessories for every space.
            </p>
          </div>
          {selectedCategory && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-sm font-semibold text-zinc-600 underline underline-offset-4 hover:text-zinc-950"
            >
              Clear filters
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {CATEGORY_TREE.map((cat) => {
            const isActive = selectedCategory === cat.name;
            return (
              <Link
                key={cat.name}
                href={`/categories/${categorySlug(cat.name)}`}
                onClick={() => setSelectedCategory(cat.name as ProductCategory)}
                className={`group overflow-hidden rounded-2xl border bg-white text-left transition duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 ${
                  isActive ? 'border-zinc-900 ring-1 ring-zinc-900' : 'border-zinc-200 hover:border-zinc-300'
                }`}
              >
                <div className="aspect-[16/10] overflow-hidden bg-zinc-100">
                  <img
                    src={cat.image}
                    alt=""
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                  <span className="text-sm font-semibold leading-snug text-zinc-900">
                    {cat.name}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400 transition group-hover:translate-x-1 group-hover:text-zinc-900" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-4">
          <div>
            <h2 className="text-xl font-bold text-zinc-950">
              {selectedSubcategory
                ? selectedSubcategory
                : selectedCategory
                ? selectedCategory
                : searchQuery
                ? `Results for "${searchQuery}"`
                : 'Explore all products'}
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
            </p>
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-zinc-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 focus:border-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
            >
              <option value="newest">Newest</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center">
            <p className="text-sm font-medium text-zinc-700">No products match your current search.</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-full bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-zinc-700"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
