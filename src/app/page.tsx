import { Suspense } from 'react';
import { createClient } from '@/lib/supabase/server';
import { PRODUCT_CATEGORIES, type Product } from '@/types/database';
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

  const accessoryProducts = ((products ?? []) as Product[]).filter((product) => {
    const isKnownCategory = (PRODUCT_CATEGORIES as readonly string[]).includes(product.category);
    const realEstateTitle = /\b(villa|apartment|appartement|house|property|immobilier|rent|rental|for sale|à vendre|vente)\b/i;
    const realEstateDescription = /(bien immobilier|location immobilière|for sale|à vendre|maison à louer|appartement à louer)/i;
    return isKnownCategory && !realEstateTitle.test(product.name) && !realEstateDescription.test(product.description ?? '');
  });

  return <MarketplaceHome products={accessoryProducts} />;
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
