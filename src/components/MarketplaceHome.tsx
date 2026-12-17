'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { CATEGORY_TREE, type Product } from '@/types/database';
import { useStore } from '@/store/useStore';
import { ProductCard } from './ProductCard';

type SortOption = 'newest' | 'price-asc' | 'price-desc';

export function MarketplaceHome({ products }: { products: Product[] }) {
  const { searchQuery, favorites, showFavoritesOnly } = useStore();
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [showAllNew, setShowAllNew] = useState(false);

  const newestFirst = useMemo(
    () => [...products].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()),
    [products]
  );
  const latestProducts = showAllNew ? newestFirst : newestFirst.slice(0, 4);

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
    if (showFavoritesOnly) list = list.filter((p) => favorites.includes(p.id));
    if (sortBy === 'price-asc') list.sort((a, b) => Number(a.price) - Number(b.price));
    else if (sortBy === 'price-desc') list.sort((a, b) => Number(b.price) - Number(a.price));
    else list.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    return list;
  }, [products, searchQuery, showFavoritesOnly, favorites, sortBy]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f7f5]">
      <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-6 sm:px-8 lg:px-12">
        <section id="new-arrivals" className="scroll-mt-28 rounded-[1.75rem] border border-neutral-200 bg-white px-6 py-9 sm:px-10 sm:py-12">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.2em] text-neutral-500"><Sparkles className="h-3.5 w-3.5" /> Les dernières annonces</p>
              <h1 className="text-balance text-4xl font-semibold tracking-[-.055em] text-[#171717] sm:text-5xl">Les nouveautés.</h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-neutral-500 sm:text-base">Découvrez les derniers accessoires, équipements et produits ajoutés par la communauté.</p>
            </div>
            {products.length > 4 && <button onClick={() => setShowAllNew(!showAllNew)} className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-3 text-sm font-semibold text-white transition hover:bg-neutral-700">{showAllNew ? 'Voir moins' : 'Voir toutes les annonces'} <ArrowRight className="h-4 w-4" /></button>}
          </div>
          {latestProducts.length ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {latestProducts.map((product) => <ProductCard key={product.id} product={product} isNew />)}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-neutral-300 bg-[#fafaf9] px-6 py-14 text-center">
              <p className="text-lg font-semibold">Aucune annonce pour le moment.</p>
              <p className="mt-2 text-sm text-neutral-500">Les nouveaux produits apparaîtront ici dès leur publication.</p>
            </div>
          )}
        </section>

        <section id="categories" className="scroll-mt-28 pt-20 sm:pt-24">
          <div className="mb-8">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[.2em] text-neutral-500">Parcourir le catalogue</p>
            <h2 className="text-3xl font-semibold tracking-[-.045em] text-[#171717] sm:text-4xl">Acheter par catégorie.</h2>
            <p className="mt-2 text-sm text-neutral-500">Choisissez une catégorie pour découvrir ses produits et sous-catégories.</p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {CATEGORY_TREE.map((category) => (
              <Link key={category.slug} href={`/category/${category.slug}`} className="group min-w-0 overflow-hidden rounded-2xl border border-neutral-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="aspect-[1.12/1] overflow-hidden bg-neutral-100">
                  <img src={category.image} alt={category.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="flex min-h-[92px] items-center justify-between gap-2 p-3 sm:p-4">
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold leading-snug text-neutral-900">{category.name}</h3>
                    <p className="mt-1 text-xs text-neutral-500">{category.subcategories.length} sous-catégories</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-neutral-900" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section id="discover" className="scroll-mt-28 pt-20 sm:pt-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[.2em] text-neutral-500">Tout le catalogue</p>
              <h2 className="text-3xl font-semibold tracking-[-.045em] sm:text-4xl">{showFavoritesOnly ? 'Vos favoris.' : searchQuery ? 'Résultats de recherche.' : 'Toutes les annonces.'}</h2>
              <p className="mt-2 text-sm text-neutral-500">{filteredProducts.length} résultat{filteredProducts.length > 1 ? 's' : ''}</p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-2.5">
              <SlidersHorizontal className="h-4 w-4 text-neutral-400" />
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value as SortOption)} aria-label="Trier les annonces" className="bg-transparent text-xs font-semibold text-neutral-700 outline-none">
                <option value="newest">Plus récentes</option><option value="price-asc">Prix croissant</option><option value="price-desc">Prix décroissant</option>
              </select>
            </div>
          </div>
          {filteredProducts.length ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <div className="rounded-2xl border border-neutral-200 bg-white px-6 py-14 text-center">
              <Search className="mx-auto h-6 w-6 text-neutral-400" />
              <h3 className="mt-4 text-lg font-semibold">Aucun résultat trouvé.</h3>
              <p className="mt-2 text-sm text-neutral-500">Essayez un autre mot-clé ou consultez les catégories.</p>
            </div>
          )}
        </section>

        <footer className="mt-20 border-t border-neutral-200 pt-8 text-center text-xs text-neutral-400">
          <p>Le bon produit, au bon endroit. <span className="font-semibold text-neutral-600">D.H-maker.</span></p>
        </footer>
      </div>
    </main>
  );
}
