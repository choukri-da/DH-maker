'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Check, Heart, MapPin, ShoppingBag } from 'lucide-react';
import type { Product } from '@/types/database';
import { useStore } from '@/store/useStore';
import { SafeImage } from './SafeImage';

const priceFormatter = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const addToCart = useStore((state) => state.addToCart);
  const toggleFavorite = useStore((state) => state.toggleFavorite);
  const isFavorite = useStore((state) => state.favorites.includes(product.id));
  const [added, setAdded] = useState(false);
  const timer = useRef(0);
  const inStock = product.stock_quantity > 0;
  const lowStock = inStock && product.stock_quantity <= 5;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function handleAdd() {
    addToCart(product);
    setAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 1600);
  }

  return (
    <div className="ap-card-wrap" data-reveal style={{ '--d': `${(index % 3) * 80}ms` } as CSSProperties}>
      <article id={`product-${product.id}`} data-tilt="4" data-spot className="ap-card ap-spot scroll-mt-24">
        <div className="ap-media">
          <SafeImage src={product.image_url} fallbackSrc="/product-placeholder.svg" alt={product.name} className="h-full w-full object-cover" />
          {!inStock && <span className="ap-chip ap-chip-dark">Épuisé</span>}
          <button type="button" onClick={() => toggleFavorite(product.id)} aria-pressed={isFavorite} aria-label={isFavorite ? `Retirer ${product.name} des favoris` : `Ajouter ${product.name} aux favoris`} title={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'} className="ap-icon-btn ap-fav">
            <Heart key={String(isFavorite)} className={`h-[18px] w-[18px] ${isFavorite ? 'ap-pop ap-heart-on' : ''}`} />
          </button>
        </div>
        <div className="ap-card-body">
          <p className="ap-card-cat">{product.category}</p>
          <h3 className="ap-card-name">{product.name}</h3>
          <p className="ap-card-loc"><MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /><span>{product.location ?? 'Algérie'}</span></p>
          <div className="ap-card-foot">
            <div>
              <p className="ap-card-price">${priceFormatter.format(Number(product.price))}</p>
              <p className={`ap-card-stock ${lowStock ? 'is-low' : ''}`}>{!inStock ? 'Indisponible' : lowStock ? `Plus que ${product.stock_quantity} en stock` : `${product.stock_quantity} en stock`}</p>
            </div>
            <button type="button" disabled={!inStock} onClick={handleAdd} data-done={added ? '' : undefined} aria-live="polite" className="ap-btn ap-btn-sm ap-add">
              {added ? <><Check className="h-4 w-4" /> Ajouté</> : <><ShoppingBag className="h-4 w-4" /> Ajouter</>}
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
