'use client';

import { useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronRight, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { CATEGORY_TREE, type Product, type ProductCategory } from '@/types/database';
import { useStore } from '@/store/useStore';
import { ProductCard } from './ProductCard';

type SortOption = 'newest' | 'price-asc' | 'price-desc';
const normalizeCategory = (value: string) => value.toLowerCase().replaceAll('&', 'and').trim();

export function MarketplaceHome({ products }: { products: Product[] }) {
  const {
    searchQuery, selectedCategory, selectedSubcategory, favorites, showFavoritesOnly,
    setSelectedCategory, setSelectedSubcategory, resetFilters, setShowFavoritesOnly,
  } = useStore();
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [showAllNew, setShowAllNew] = useState(false);

  const activeCategoryMeta = useMemo(
    () => CATEGORY_TREE.find((category) => category.name === selectedCategory) ?? null,
    [selectedCategory]
  );

  const filteredProducts = useMemo(() => {
    let list = [...products];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        (p.description ?? '').toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.subcategory ?? '').toLowerCase().includes(q) ||
        (p.location ?? '').toLowerCase().includes(q)
      );
    }
    if (selectedCategory) {
      const target = normalizeCategory(selectedCategory);
      list = list.filter((p) => normalizeCategory(p.category) === target);
    }
    if (selectedSubcategory) {
      const subTarget = selectedSubcategory.toLowerCase();
      list = list.filter((p) =>
        (p.subcategory ?? '').toLowerCase() === subTarget ||
        p.name.toLowerCase().includes(subTarget) ||
        (p.description ?? '').toLowerCase().includes(subTarget)
      );
    }
    if (showFavoritesOnly) list = list.filter((p) => favorites.includes(p.id));
    if (sortBy === 'price-asc') list.sort((a, b) => Number(a.price) - Number(b.price));
    else if (sortBy === 'price-desc') list.sort((a, b) => Number(b.price) - Number(a.price));
    else list.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    return list;
  }, [products, searchQuery, selectedCategory, selectedSubcategory, sortBy, showFavoritesOnly, favorites]);

  const hasFilters = Boolean(searchQuery || selectedCategory || selectedSubcategory || showFavoritesOnly);
  const latestProducts = showAllNew ? products : products.slice(0, 4);

  const clearAll = () => {
    resetFilters();
    setShowFavoritesOnly(false);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f7f5]">
      <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-6 sm:px-8 lg:px-12">
        <section className="relative isolate min-h-[480px] overflow-hidden rounded-[2rem] bg-[#17191c] text-white sm:min-h-[530px]">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90"
            alt="Interior design with warm natural light"
            className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/55 to-black/10" />
          <div className="flex min-h-[480px] flex-col justify-between p-7 sm:min-h-[530px] sm:p-12 lg:p-16">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.24em] text-white/65">
              <span className="h-2 w-2 rounded-full bg-[#c7a77a]" /> The marketplace, reimagined
            </div>
            <div className="max-w-3xl py-12">
              <p className="mb-5 text-sm font-medium text-white/70">Discover. Choose. Make it yours.</p>
              <h1 className="text-balance text-5xl font-semibold leading-[1.02] tracking-[-.055em] sm:text-6xl lg:text-7xl">
                Everything you need.<br /><span className="text-white/55">All in one place.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg">
                Explore exceptional spaces, equipment and everyday essentials, selected to make your next project happen.
              </p>
              <a href="#discover" className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#171717] transition duration-300 hover:-translate-y-0.5 hover:bg-[#eee]">
                Explore the marketplace <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-white/60">
              <span>Curated categories</span><span>New discoveries</span><span>One simple experience</span>
            </div>
          </div>
        </section>

        <section id="categories" className="scroll-mt-28 pt-20 sm:pt-24">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[.22em] text-[#9b7950]">Find your next thing</p>
              <h2 className="text-3xl font-semibold tracking-[-.045em] text-[#171717] sm:text-4xl">Explore by category.</h2>
              <p className="mt-2 text-sm text-neutral-500">A world of possibilities, thoughtfully organised.</p>
            </div>
            {selectedCategory && (
              <button onClick={clearAll} className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2.5 text-xs font-semibold text-neutral-700 transition hover:border-neutral-400">
                <X className="h-3.5 w-3.5" /> Clear selection
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-6">
            {CATEGORY_TREE.map((cat, index) => {
              const isActive = selectedCategory === cat.name;
              return (
                <button key={cat.name} type="button" onClick={() => setSelectedCategory(cat.name as ProductCategory)}
                  aria-pressed={isActive}
                  className="group flex min-w-0 flex-col items-center text-center">
                  <span className={`relative block aspect-square w-full max-w-[168px] overflow-hidden rounded-full bg-neutral-200 ring-offset-4 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-xl ${isActive ? 'ring-2 ring-[#171717]' : ''}`}>
                    <img src={cat.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                    <span className="absolute inset-0 bg-black/10 transition group-hover:bg-black/0" />
                    <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-neutral-900 opacity-0 shadow-sm backdrop-blur transition group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                    {isActive && <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-white text-neutral-900 shadow"><Check className="h-4 w-4" /></span>}
                  </span>
                  <span className={`mt-4 max-w-[170px] text-sm font-semibold leading-snug ${isActive ? 'text-black' : 'text-neutral-700'}`}>{cat.name}</span>
                  <span className="mt-1 text-xs text-neutral-400">{cat.subcategories.length} collections</span>
                </button>
              );
            })}
          </div>

          {activeCategoryMeta && (
            <div className="mt-12 rounded-[1.75rem] border border-neutral-200/80 bg-white p-6 shadow-[0_12px_45px_rgba(0,0,0,.035)] sm:p-9">
              <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[.2em] text-neutral-400">Explore collection</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-.04em]">{activeCategoryMeta.name}</h3>
                </div>
                <span className="text-xs text-neutral-400">{activeCategoryMeta.subcategories.length} subcategories</span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {activeCategoryMeta.subcategories.map((sub) => {
                  const active = selectedSubcategory === sub.name;
                  return (
                    <button key={sub.name} onClick={() => setSelectedSubcategory(active ? null : sub.name)}
                      aria-pressed={active}
                      className={`group flex items-center gap-4 rounded-2xl border p-3 text-left transition duration-300 hover:-translate-y-0.5 hover:shadow-md ${active ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-100 bg-[#fafaf9] hover:border-neutral-300'}`}>
                      <img src={sub.image} alt="" loading="lazy" className="h-[68px] w-[68px] rounded-xl object-cover" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold leading-snug">{sub.name}</span>
                        <span className={`mt-1 block text-xs ${active ? 'text-white/55' : 'text-neutral-400'}`}>Discover collection</span>
                      </span>
                      <ChevronRight className="h-4 w-4 shrink-0 opacity-40 transition group-hover:translate-x-1" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        <section id="new-arrivals" className="scroll-mt-28 pt-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.22em] text-[#9b7950]"><Sparkles className="h-3.5 w-3.5" /> Fresh finds</p>
              <h2 className="text-3xl font-semibold tracking-[-.045em] sm:text-4xl">Just added.</h2>
              <p className="mt-2 text-sm text-neutral-500">The latest discoveries from our marketplace.</p>
            </div>
            {products.length > 4 && <button onClick={() => setShowAllNew(!showAllNew)} className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-700 transition hover:text-black">{showAllNew ? 'Show less' : 'View all'} <ArrowRight className="h-4 w-4" /></button>}
          </div>
          {latestProducts.length ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {latestProducts.map((product) => <ProductCard key={product.id} product={product} isNew />)}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-neutral-300 bg-white px-6 py-16 text-center">
              <p className="text-lg font-semibold">Something great is on its way.</p>
              <p className="mt-2 text-sm text-neutral-500">New listings will appear here as soon as they are added.</p>
            </div>
          )}
        </section>

        <section id="discover" className="scroll-mt-28 pt-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[.22em] text-[#9b7950]">The full collection</p>
              <h2 className="text-3xl font-semibold tracking-[-.045em] sm:text-4xl">
                {showFavoritesOnly ? 'Your favourites.' : selectedSubcategory || selectedCategory || (searchQuery ? 'Search results.' : 'Find what you love.')}
              </h2>
              <p className="mt-2 text-sm text-neutral-500">{filteredProducts.length} {filteredProducts.length === 1 ? 'result' : 'results'} to explore</p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-2.5">
              <SlidersHorizontal className="h-4 w-4 text-neutral-400" />
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value as SortOption)} aria-label="Sort listings" className="bg-transparent text-xs font-semibold text-neutral-700 outline-none">
                <option value="newest">Recently added</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option>
              </select>
            </div>
          </div>

          {hasFilters && (
            <div className="mb-6 flex flex-wrap items-center gap-2">
              {showFavoritesOnly && <span className="rounded-full bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white">Favourites</span>}
              {selectedCategory && <span className="rounded-full bg-white px-3 py-1.5 text-xs text-neutral-600 ring-1 ring-neutral-200">{selectedCategory}</span>}
              {selectedSubcategory && <span className="rounded-full bg-white px-3 py-1.5 text-xs text-neutral-600 ring-1 ring-neutral-200">{selectedSubcategory}</span>}
              {searchQuery && <span className="rounded-full bg-white px-3 py-1.5 text-xs text-neutral-600 ring-1 ring-neutral-200">“{searchQuery}”</span>}
              <button onClick={clearAll} className="ml-1 text-xs font-semibold text-neutral-500 underline underline-offset-4 hover:text-black">Clear all</button>
            </div>
          )}

          {filteredProducts.length ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <div className="rounded-[1.75rem] border border-neutral-200 bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-neutral-100"><Search className="h-5 w-5 text-neutral-500" /></div>
              <h3 className="mt-5 text-lg font-semibold">No matches this time.</h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-neutral-500">Try another search or clear your filters to discover more from D.H-maker.</p>
              <button onClick={clearAll} className="mt-6 rounded-full bg-neutral-900 px-5 py-3 text-xs font-semibold text-white transition hover:bg-neutral-700">Clear filters</button>
            </div>
          )}
        </section>

        <footer className="mt-24 border-t border-neutral-200 pt-8 text-center text-xs text-neutral-400">
          <p>Thoughtfully bringing everything together. <span className="font-semibold text-neutral-600">D.H-maker.</span></p>
        </footer>
      </div>
    </main>
  );
}
