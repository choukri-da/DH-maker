import { Suspense } from 'react';
import { connection } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import type { Product } from '@/types/database';
import { FavoritesBrowser } from '@/components/FavoritesBrowser';
import { PageSkeleton } from '@/components/PageSkeleton';

async function FavoritesLoader() {
  // Product data is request-dependent; prevent prerendering this subtree.
  await connection();
  const supabase = await createClient();

  let { data, error } = await supabase
    .from('products')
    .select('id, name, description, price, image_url, category, subcategory, stock_quantity, created_at')
    .order('created_at', { ascending: false });

  if (error?.message.includes('subcategory')) {
    const fallback = await supabase
      .from('products')
      .select('id, name, description, price, image_url, category, stock_quantity, created_at')
      .order('created_at', { ascending: false });
    data = fallback.data?.map(product => ({ ...product, subcategory: null })) ?? null;
    error = fallback.error;
  }

  if (error) {
    return (
      <main className="ap-page"><div className="ap-wrap ap-catpage"><div className="ap-empty-box"><p className="ap-empty-title">Impossible de charger les favoris.</p><p className="ap-empty-text">{error.message}</p></div></div></main>
    );
  }

  return <FavoritesBrowser products={(data ?? []) as Product[]} />;
}

export default function FavoritesPage() {
  return <Suspense fallback={<PageSkeleton label="Chargement des favoris…" />}><FavoritesLoader /></Suspense>;
}
