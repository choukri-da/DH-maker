'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import type { Product } from '@/types/database';
import { useStore } from '@/store/useStore';
import { ProductCard } from './ProductCard';

export function FavoritesBrowser({ products }: { products: Product[] }) {
  const favorites = useStore((state) => state.favorites);
  const favoriteProducts = products.filter((product) => favorites.includes(product.id));

  return (
    <main className="ap-page">
      <div className="ap-wrap ap-catpage">
        <div className="ap-head" data-reveal>
          <div>
            <p className="ap-eyebrow">Vos produits enregistrés</p>
            <h1 className="ap-h2">Favoris.</h1>
            <p className="ap-lead ap-lead-sm" aria-live="polite">{favoriteProducts.length} produit{favoriteProducts.length > 1 ? 's' : ''}</p>
          </div>
        </div>

        {favoriteProducts.length ? (
          <div className="ap-grid">
            {favoriteProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
          </div>
        ) : (
          <div className="ap-empty-box" data-reveal="scale">
            <Heart className="h-10 w-10" strokeWidth={1.4} />
            <p className="ap-empty-title">Aucun favori pour le moment.</p>
            <p className="ap-empty-text">Touchez le cœur d’un produit pour le retrouver ici.</p>
            <Link href="/#catalogue" className="ap-btn ap-btn-sm">Découvrir les produits</Link>
          </div>
        )}
      </div>
    </main>
  );
}
