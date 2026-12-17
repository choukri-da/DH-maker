import { notFound } from 'next/navigation';
import { CategoryBrowser } from '@/components/CategoryBrowser';
import { CATEGORY_TREE } from '@/types/database';
import { createClient } from '@/lib/supabase/server';
import type { Product } from '@/types/database';

const categorySlug = (name: string) =>
  name.toLowerCase().replaceAll('&', 'and').replaceAll(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = CATEGORY_TREE.find((item) => categorySlug(item.name) === slug);

  if (!category) notFound();

  const supabase = await createClient();
  const databaseCategory = category.name.replaceAll('&', 'and');

  const { data, error } = await supabase
    .from('products')
    .select('id, name, description, price, image_url, category, subcategory, stock_quantity, created_at')
    .eq('category', databaseCategory)
    .order('created_at', { ascending: false });

  if (error) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          Could not load this category: {error.message}
        </p>
      </main>
    );
  }

  return <CategoryBrowser category={category} products={(data ?? []) as Product[]} />;
}
