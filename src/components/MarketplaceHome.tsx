'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { CATEGORY_TREE, type Product } from '@/types/database';
import { useStore } from '@/store/useStore';
import { ProductCard } from './ProductCard';
import { SafeImage } from './SafeImage';

const slugify = (value: string) =>
  value.toLowerCase().replaceAll('&', 'and').replaceAll(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function MarketplaceHome({ products }: { products: Product[] }) {
  const searchQuery = useStore((state) => state.searchQuery);
  const newestProducts = useMemo(
    () => [...products].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).slice(0, 3),
    [products]
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return products;
    return products.filter((product) =>
      product.name.toLowerCase().includes(query) ||
      (product.description ?? '').toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );
  }, [products, searchQuery]);

  return (
    <main className="min-h-screen bg-[#f7f7f5] text-zinc-900">
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-8 sm:px-6 lg:px-8">
        <section id="new-arrivals" className="scroll-mt-28 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.18em] text-zinc-500">D.H-maker</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Les nouveautés</h1>
              <p className="mt-2 text-sm text-zinc-500">Les derniers produits ajoutés à la boutique.</p>
            </div>
            <a href="#catalogue" className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-800 transition hover:border-zinc-500">
              Voir le catalogue <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {newestProducts.length ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {newestProducts.map((product) => (
                <Link key={product.id} href="#catalogue" className="group block">
                  <div className="aspect-[5/4] overflow-hidden rounded-2xl bg-zinc-100">
                    <SafeImage src={product.image_url} fallbackSrc="/product-placeholder.svg" alt={product.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <h2 className="mt-3 text-base font-semibold text-zinc-900 transition group-hover:text-zinc-600">{product.name}</h2>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-14 text-center text-sm text-zinc-500">
              Les nouveaux produits apparaîtront ici dès leur publication.
            </div>
          )}
        </section>

        <section id="categories" className="scroll-mt-28 space-y-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-zinc-500">Parcourir la boutique</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Choisissez une catégorie</h2>
            <p className="mt-2 text-sm text-zinc-500">Chaque catégorie possède sa propre page et ses sous-catégories.</p>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-4 lg:grid-cols-8">
            {CATEGORY_TREE.map((category) => (
              <Link key={category.name} href={`/categories/${slugify(category.name)}`} className="group flex flex-col items-center text-center">
                <div className="aspect-square w-full max-w-[132px] overflow-hidden rounded-full border border-zinc-200 bg-white p-1 shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:shadow-md">
                  <SafeImage src={category.image} fallbackSrc="/category-placeholder.svg" alt="" className="h-full w-full rounded-full object-cover" />
                </div>
                <span className="mt-3 max-w-[150px] text-xs font-semibold leading-5 text-zinc-800 transition group-hover:text-zinc-500 sm:text-sm">{category.name}</span>
              </Link>
            ))}
          </div>
        </section>

        <section id="catalogue" className="scroll-mt-28 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.18em] text-zinc-500">D.H-maker</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{searchQuery.trim() ? 'Résultats de recherche' : 'Tout le catalogue'}</h2>
              <p className="mt-1 text-sm text-zinc-500">{filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''}</p>
            </div>
            <Search className="h-5 w-5 text-zinc-400" />
          </div>
          {filteredProducts.length ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-12 text-center">
              <p className="font-semibold text-zinc-800">Aucun produit trouvé.</p>
              <p className="mt-1 text-sm text-zinc-500">Essayez un autre mot-clé.</p>
            </div>
          )}
        </section>
        <footer className="border-t border-zinc-200 pt-6 text-center text-xs text-zinc-500">D.H-maker · Accessoires et équipements du quotidien</footer>
      </div>
    </main>
  );
}
