import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { CategoryBrowser } from '@/components/CategoryBrowser';
import { CATEGORY_TREE } from '@/types/database';
import { createClient } from '@/lib/supabase/server';
import type { Product } from '@/types/database';

const categorySlug = (name: string) =>
  name.toLowerCase().replaceAll('&', 'and').replaceAll(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function CategoryProducts({ databaseCategory, category }: {
  databaseCategory: string;
  category: (typeof CATEGORY_TREE)[number];
}) {
  const supabase = await createClient();

  let { data, error } = await supabase
    .from('products')
    .select('id, name, description, price, image_url, category, subcategory, stock_quantity, created_at')
    .eq('category', databaseCategory)
    .order('created_at', { ascending: false });

  // Support databases where the optional subcategory column has not been added yet.
  if (error?.message.includes('subcategory')) {
    const fallback = await supabase
      .from('products')
      .select('id, name, description, price, image_url, category, stock_quantity, created_at')
      .eq('category', databaseCategory)
      .order('created_at', { ascending: false });
    data = fallback.data;
    error = fallback.error;
  }

  if (error) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="rounded-xl border border-zinc-200 bg-white p-4 text-sm text-zinc-700">
          Impossible de charger cette catégorie : {error.message}
        </p>
      </main>
    );
  }

  return <CategoryBrowser category={category} products={(data ?? []) as Product[]} />;
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = CATEGORY_TREE.find((item) => categorySlug(item.name) === slug);

  if (!category) notFound();

  const databaseCategory = category.name.replaceAll('&', 'and');

  return (
    <Suspense fallback={
      <main className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-zinc-500">
        Chargement de la catégorie...
      </main>
    }>
      <CategoryProducts category={category} databaseCategory={databaseCategory} />
    </Suspense>
  );
}
