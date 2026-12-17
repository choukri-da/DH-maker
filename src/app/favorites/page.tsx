import { createClient } from '@/lib/supabase/server';
import type { Product } from '@/types/database';
import { FavoritesBrowser } from '@/components/FavoritesBrowser';

export default async function FavoritesPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('products')
    .select('id, name, description, price, image_url, category, subcategory, stock_quantity, created_at')
    .order('created_at', { ascending: false });

  if (error) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          Could not load favorites: {error.message}
        </p>
      </main>
    );
  }

  return <FavoritesBrowser products={(data ?? []) as Product[]} />;
}
