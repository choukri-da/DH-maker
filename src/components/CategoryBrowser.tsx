'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { CategoryMeta, Product } from '@/types/database';
import { ProductCard } from './ProductCard';
import { useStore } from '@/store/useStore';

export function CategoryBrowser({
  category,
  products,
}: {
  category: CategoryMeta;
  products: Product[];
}) {
  const [subcategory, setSubcategory] = useState<string | null>(null);
  const searchQuery = useStore((state) => state.searchQuery);
  const visibleProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesSubcategory = !subcategory || product.subcategory === subcategory;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        (product.subcategory ?? '').toLowerCase().includes(query);
      return matchesSubcategory && matchesSearch;
    });
  }, [products, searchQuery, subcategory]);

  return (
    <main className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/#categories"
        className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 transition hover:text-zinc-950"
      >
        <ArrowLeft className="h-4 w-4" />
        All categories
      </Link>

      <header className="grid gap-6 overflow-hidden rounded-3xl bg-zinc-950 text-white md:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col justify-center p-7 sm:p-10">
          <p className="text-sm font-medium text-amber-400">D.H-maker marketplace</p>
          <h1 className="mt-3 max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
            {category.name}
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-6 text-zinc-300">
            Explore selected products, equipment and accessories in this category.
          </p>
          <p className="mt-6 text-xs font-medium text-zinc-400">
            {products.length} {products.length === 1 ? 'product' : 'products'} available
          </p>
        </div>
        <div className="min-h-52 md:min-h-72">
          <img src={category.image} alt="" className="h-full w-full object-cover" />
        </div>
      </header>

      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-zinc-950">Shop by subcategory</h2>
            <p className="mt-1 text-sm text-zinc-500">Choose a type to narrow the selection.</p>
          </div>
          {subcategory && (
            <button
              type="button"
              onClick={() => setSubcategory(null)}
              className="text-sm font-semibold text-zinc-600 underline underline-offset-4 hover:text-zinc-950"
            >
              Clear selection
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {category.subcategories.map((item) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={subcategory === item.name}
              onClick={() => setSubcategory((current) => current === item.name ? null : item.name)}
              className={`group overflow-hidden rounded-2xl border bg-white text-left transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 ${
                subcategory === item.name ? 'border-zinc-900 ring-1 ring-zinc-900' : 'border-zinc-200'
              }`}
            >
              <div className="aspect-[5/3] overflow-hidden bg-zinc-100">
                <img src={item.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <span className="block px-3 py-3 text-xs font-semibold leading-5 text-zinc-800 sm:text-sm">
                {item.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-end justify-between border-b border-zinc-200 pb-4">
          <div>
            <h2 className="text-xl font-bold text-zinc-950">
              {searchQuery.trim() ? 'Search results' : subcategory ?? 'All products'}
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              {visibleProducts.length} {visibleProducts.length === 1 ? 'product' : 'products'}
            </p>
          </div>
          <ArrowRight className="h-5 w-5 text-zinc-400" />
        </div>
        {visibleProducts.length ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-12 text-center">
            <p className="font-semibold text-zinc-800">No products in this selection yet.</p>
            <p className="mt-1 text-sm text-zinc-500">Try another subcategory or check back soon.</p>
          </div>
        )}
      </section>
    </main>
  );
}
