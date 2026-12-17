export const instant = false;

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { CATEGORY_TREE, type Product } from '@/types/database';
import { ProductCard } from '@/components/ProductCard';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ subcategory?: string }>;
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const category = CATEGORY_TREE.find((item) => item.slug === slug);
  if (!category) notFound();

  const supabase = await createClient();
  let { data, error } = await supabase
    .from('products')
    .select('id, name, description, price, image_url, category, subcategory, stock_quantity, created_at')
    .eq('category', category.name)
    .order('created_at', { ascending: false });

  // Keep category pages compatible with databases where the optional
  // subcategory migration has not yet been applied.
  if (error?.message.toLowerCase().includes('subcategory')) {
    const fallback = await supabase
      .from('products')
      .select('id, name, description, price, image_url, category, stock_quantity, created_at')
      .eq('category', category.name)
      .order('created_at', { ascending: false });
    data = fallback.data as typeof data;
    error = fallback.error;
  }

  if (error) {
    return <main className="mx-auto max-w-7xl px-5 py-16"><p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">Impossible de charger les produits : {error.message}</p></main>;
  }

  const allProducts = (data ?? []) as Product[];
  const selectedSubcategory = query.subcategory;
  const products = selectedSubcategory
    ? allProducts.filter((product) => product.subcategory?.toLowerCase() === selectedSubcategory.toLowerCase())
    : allProducts;

  return (
    <main className="min-h-screen bg-[#f7f7f5]">
      <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12">
        <Link href="/#categories" className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition hover:text-neutral-900"><ArrowLeft className="h-4 w-4" /> Toutes les catégories</Link>
        <section className="relative overflow-hidden rounded-[1.75rem] bg-neutral-900 text-white">
          <img src={category.image || "/category-placeholder.svg"} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/category-placeholder.svg"; }} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
          <div className="relative max-w-3xl px-7 py-12 sm:px-12 sm:py-16">
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-white/65">Catégorie D.H-maker</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-[-.045em] sm:text-5xl">{category.name}</h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-white/75 sm:text-base">{category.description}</p>
            <p className="mt-5 text-xs text-white/65">{allProducts.length} produit{allProducts.length > 1 ? 's' : ''} dans cette catégorie</p>
          </div>
        </section>

        <section className="pt-10">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[.18em] text-neutral-400">Affiner votre recherche</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">Sous-catégories</h2>
            </div>
            {selectedSubcategory && <Link href={`/category/${category.slug}`} className="text-xs font-semibold text-neutral-500 underline underline-offset-4">Effacer le filtre</Link>}
          </div>
          <div className="flex gap-3 overflow-x-auto pb-3">
            <Link href={`/category/${category.slug}`} className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-medium transition ${!selectedSubcategory ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'}`}>Tout voir</Link>
            {category.subcategories.map((sub) => (
              <Link key={sub.name} href={`/category/${category.slug}?subcategory=${encodeURIComponent(sub.name)}`} className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-medium transition ${selectedSubcategory === sub.name ? 'border-neutral-900 bg-neutral-900 text-white' : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'}`}>{sub.name}</Link>
            ))}
          </div>
        </section>

        <section className="pt-10">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">{selectedSubcategory ?? 'Tous les produits'}</h2>
              <p className="mt-1 text-sm text-neutral-500">{products.length} produit{products.length > 1 ? 's' : ''}</p>
            </div>
          </div>
          {products.length ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>
          ) : (
            <div className="rounded-2xl border border-neutral-200 bg-white px-6 py-16 text-center">
              <h3 className="text-lg font-semibold">Aucun produit dans cette sélection.</h3>
              <p className="mt-2 text-sm text-neutral-500">Les nouveaux produits apparaîtront ici dès leur publication.</p>
              {selectedSubcategory && <Link href={`/category/${category.slug}`} className="mt-5 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-3 text-xs font-semibold text-white">Voir toute la catégorie <ChevronRight className="h-4 w-4" /></Link>}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
