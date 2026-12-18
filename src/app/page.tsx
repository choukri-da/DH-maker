import { Suspense } from 'react';
import { createClient } from '@/lib/supabase/server';
import type { Product } from '@/types/database';
import { MarketplaceHome } from '@/components/MarketplaceHome';

async function ProductLoader() {
  const supabase = await createClient();

  let { data: products, error } = await supabase
    .from('products')
    .select('id, name, description, price, image_url, category, subcategory, stock_quantity, created_at')
    .order('created_at', { ascending: false });

  // Older Supabase projects may not have the optional subcategory column yet.
  if (error?.message.includes('subcategory')) {
    const fallback = await supabase
      .from('products')
      .select('id, name, description, price, image_url, category, stock_quantity, created_at')
      .order('created_at', { ascending: false });
    products = fallback.data;
    error = fallback.error;
  }

  if (error) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 text-sm text-zinc-700">
          Impossible de charger les produits : {error.message}
        </div>
      </div>
    );
  }

  return <MarketplaceHome products={(products ?? []) as Product[]} />;
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-zinc-500">Chargement de D.H-maker...</div>}>
      <ProductLoader />
    </Suspense>
  );
}
