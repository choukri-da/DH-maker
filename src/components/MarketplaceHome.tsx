'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Search, SlidersHorizontal, Sparkles, Truck, ShieldCheck, Headphones, CreditCard } from 'lucide-react';
import { CATEGORY_TREE, type Product } from '@/types/database';
import { useStore } from '@/store/useStore';
import { ProductCard } from './ProductCard';

type SortOption = 'newest' | 'price-asc' | 'price-desc';

const benefits = [
  { icon: Truck, title: 'Livraison pratique', detail: 'Des produits près de chez vous' },
  { icon: ShieldCheck, title: 'Achats en confiance', detail: 'Des vendeurs et produits vérifiés' },
  { icon: Headphones, title: 'À votre écoute', detail: 'Une équipe pour vous accompagner' },
  { icon: CreditCard, title: 'Paiement simple', detail: 'Un parcours clair et sécurisé' },
];

export function MarketplaceHome({ products }: { products: Product[] }) {
  const { searchQuery, favorites, showFavoritesOnly } = useStore();
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [showAllNew, setShowAllNew] = useState(false);

  const newestFirst = useMemo(
    () => [...products].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()),
    [products]
  );
  const latestProducts = showAllNew ? newestFirst : newestFirst.slice(0, 4);
  const heroProduct = newestFirst[0];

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
    <main className="min-h-screen overflow-hidden bg-[#f5f5f2] text-[#171717]">
      <div className="mx-auto max-w-[1480px] px-4 pb-24 pt-5 sm:px-7 lg:px-10">
        <section className="relative isolate min-h-[430px] overflow-hidden rounded-[2rem] bg-[#e8e8e5] sm:min-h-[500px]">
          <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_78%_42%,#ffffff_0%,#e7e7e3_42%,#d8d8d3_100%)]" />
          {heroProduct?.image_url ? (
            <img src={heroProduct.image_url || "/product-placeholder.svg"} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/product-placeholder.svg"; }} alt={heroProduct.name} className="absolute right-[-8%] top-1/2 -z-10 h-[88%] w-[68%] -translate-y-1/2 object-contain mix-blend-multiply sm:right-[1%] sm:w-[58%]" />
          ) : (
            <img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1400&q=90" alt="Sélection d'équipements et accessoires" className="absolute right-[-8%] top-1/2 -z-10 h-[90%] w-[70%] -translate-y-1/2 object-contain mix-blend-multiply sm:right-[1%] sm:w-[58%]" />
          )}
          <div className="relative z-10 flex min-h-[430px] max-w-[660px] flex-col items-start justify-center px-7 py-12 sm:min-h-[500px] sm:px-14 lg:px-16">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/60 px-4 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-neutral-600 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" /> D.H-maker · Le shop
            </span>
            <p className="mb-2 text-sm font-medium text-neutral-500 sm:text-base">{heroProduct ? 'À découvrir en ce moment' : 'Tout ce qu’il vous faut, au même endroit'}</p>
            <h1 className="max-w-[590px] text-balance text-[clamp(2.8rem,6.2vw,5.8rem)] font-semibold leading-[.96] tracking-[-.075em] text-[#151515]">
              Les bons choix. <span className="text-[#8b8b80]">Au quotidien.</span>
            </h1>
            <p className="mt-6 max-w-[390px] text-sm leading-6 text-neutral-600 sm:text-base">
              Accessoires, équipements et essentiels pour la maison, la voiture et vos loisirs.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#categories" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#171717] px-6 text-sm font-semibold text-white transition hover:bg-[#373737]">
                Explorer les catégories <ArrowRight className="h-4 w-4" />
              </a>
              {heroProduct && <span className="rounded-full border border-black/10 bg-white/55 px-4 py-3 text-xs font-medium text-neutral-600 backdrop-blur">{heroProduct.name}</span>}
            </div>
          </div>
          <div className="absolute bottom-6 right-7 hidden text-right sm:block">
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-neutral-500">Sélection D.H-maker</p>
            <p className="mt-1 text-xs text-neutral-500">Utile. Simple. Bien choisi.</p>
          </div>
        </section>

        <section aria-label="Nos engagements" className="grid grid-cols-2 gap-4 border-b border-neutral-200 px-2 py-8 sm:grid-cols-4 sm:gap-5 sm:py-10">
          {benefits.map(({ icon: Icon, title, detail }) => (
            <div key={title} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#b35d3c] shadow-sm"><Icon className="h-[18px] w-[18px]" /></span>
              <div className="min-w-0"><p className="text-xs font-bold text-neutral-900 sm:text-sm">{title}</p><p className="mt-1 text-[10px] leading-4 text-neutral-500 sm:text-xs">{detail}</p></div>
            </div>
          ))}
        </section>

        <section id="categories" className="scroll-mt-28 pt-16 sm:pt-20">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[.22em] text-[#b35d3c]">Trouvez votre univers</p>
              <h2 className="text-3xl font-semibold tracking-[-.055em] sm:text-5xl">Explorez par catégorie.</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-neutral-500">Des accessoires utiles et des équipements soigneusement classés pour trouver rapidement ce qu’il vous faut.</p>
            </div>
            <span className="hidden rounded-full border border-neutral-300 px-4 py-2 text-xs font-medium text-neutral-500 sm:inline-flex">{CATEGORY_TREE.length} univers à découvrir</span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-6">
            {CATEGORY_TREE.map((category, index) => {
              const wide = index === 0 || index === 5;
              return (
                <Link key={category.slug} href={`/category/${category.slug}`} className={`group relative isolate min-h-[190px] overflow-hidden rounded-[1.35rem] bg-neutral-300 sm:min-h-[220px] ${wide ? 'sm:col-span-2' : 'sm:col-span-1'}`}>
                  <img src={category.image || "/category-placeholder.svg"} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/category-placeholder.svg"; }} alt={category.name} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/15 to-transparent transition group-hover:from-black/85" />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <p className="mb-1 text-[9px] font-bold uppercase tracking-[.2em] text-white/70">{String(index + 1).padStart(2, '0')} / D.H-maker</p>
                    <div className="flex items-end justify-between gap-2">
                      <div><h3 className="text-sm font-semibold leading-snug text-white sm:text-base">{category.name}</h3><p className="mt-1 text-[10px] text-white/70">{category.subcategories.length} sous-catégories</p></div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-neutral-900 transition group-hover:-translate-y-1 group-hover:translate-x-1"><ArrowUpRight className="h-4 w-4" /></span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section id="new-arrivals" className="scroll-mt-28 pt-20 sm:pt-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.22em] text-[#b35d3c]"><Sparkles className="h-3.5 w-3.5" /> Fraîchement ajoutés</p>
              <h2 className="text-3xl font-semibold tracking-[-.055em] sm:text-5xl">Les nouveautés.</h2>
              <p className="mt-3 text-sm text-neutral-500">Les derniers accessoires et équipements arrivés sur la boutique.</p>
            </div>
            {products.length > 4 && <button onClick={() => setShowAllNew(!showAllNew)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 text-xs font-semibold transition hover:border-neutral-900">{showAllNew ? 'Voir moins' : 'Tout voir'} <ArrowRight className="h-4 w-4" /></button>}
          </div>
          {latestProducts.length ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
              {latestProducts.map((product) => <ProductCard key={product.id} product={product} compact />)}
            </div>
          ) : (
            <div className="rounded-[1.5rem] border border-dashed border-neutral-300 bg-white px-6 py-14 text-center">
              <p className="text-lg font-semibold">Les nouveautés arrivent bientôt.</p>
              <p className="mt-2 text-sm text-neutral-500">Les nouveaux produits apparaîtront ici dès leur publication.</p>
            </div>
          )}
        </section>

        <section className="relative mt-20 overflow-hidden rounded-[1.8rem] bg-[#202321] px-7 py-12 text-white sm:px-12 sm:py-16">
          <div className="absolute -right-16 -top-28 h-80 w-80 rounded-full bg-[#b35d3c]/25 blur-3xl" />
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
            <div className="max-w-2xl"><p className="mb-3 text-[10px] font-bold uppercase tracking-[.24em] text-[#e6a78f]">La sélection D.H-maker</p><h2 className="text-3xl font-semibold leading-tight tracking-[-.05em] sm:text-5xl">Les essentiels qui font la différence.</h2><p className="mt-4 max-w-lg text-sm leading-6 text-white/65">Parcourez nos univers et trouvez les accessoires qui simplifient votre quotidien.</p></div>
            <a href="#discover" className="inline-flex min-h-12 shrink-0 items-center gap-3 rounded-full bg-white px-6 text-sm font-semibold text-neutral-900 transition hover:bg-[#f2d8cc]">Voir les produits <ArrowRight className="h-4 w-4" /></a>
          </div>
        </section>

        <section id="discover" className="scroll-mt-28 pt-20 sm:pt-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[.22em] text-[#b35d3c]">À découvrir</p>
              <h2 className="text-3xl font-semibold tracking-[-.055em] sm:text-5xl">{showFavoritesOnly ? 'Vos favoris.' : searchQuery ? 'Résultats de recherche.' : 'Tout le catalogue.'}</h2>
              <p className="mt-3 text-sm text-neutral-500">{filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''}</p>
            </div>
            <div className="flex min-h-11 items-center gap-2 rounded-full border border-neutral-200 bg-white px-4">
              <SlidersHorizontal className="h-4 w-4 text-neutral-400" />
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value as SortOption)} aria-label="Trier les produits" className="bg-transparent text-xs font-semibold text-neutral-700 outline-none">
                <option value="newest">Plus récents</option><option value="price-asc">Prix croissant</option><option value="price-desc">Prix décroissant</option>
              </select>
            </div>
          </div>
          {filteredProducts.length ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <div className="rounded-[1.5rem] border border-neutral-200 bg-white px-6 py-14 text-center">
              <Search className="mx-auto h-6 w-6 text-neutral-400" />
              <h3 className="mt-4 text-lg font-semibold">Aucun produit trouvé.</h3>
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
