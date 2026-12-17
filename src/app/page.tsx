import { Suspense } from 'react';
import { createClient } from '@/lib/supabase/server';
import type { Product } from '@/types/database';
import { MarketplaceHome } from '@/components/MarketplaceHome';

async function ProductLoader() {
  const supabase = await createClient();

  // Keep this query aligned with the columns available in the products table.
  // Location is optional in the current Supabase schema, so do not select it.
  const { data: products, error } = await supabase
    .from('products')
    .select('id, name, description, price, image_url, category, stock_quantity, created_at')
    .order('created_at', { ascending: false });

  if (error) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          Failed to load products: {error.message}
        </div>
      </div>
    );
  }

  // Display every product returned by Supabase; do not hide items based on category labels.
  const visibleProducts = (products ?? []) as Product[];

  return <MarketplaceHome products={visibleProducts} />;
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f7f7f5]">
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-zinc-500">
            Chargement de la boutique D.H-maker...
          </div>
        }
      >
        <ProductLoader />
      </Suspense>
    </div>
  );
}
