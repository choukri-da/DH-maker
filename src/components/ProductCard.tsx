'use client';

import { Heart, MapPin, ShoppingBag } from 'lucide-react';
import type { Product } from '@/types/database';
import { useStore } from '@/store/useStore';

const priceFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 2,
});

interface ProductCardProps {
  product: Product;
  isNew?: boolean;
}

export function ProductCard({ product, isNew = false }: ProductCardProps) {
  const { addToCart, favorites, toggleFavorite } = useStore();
  const isFavorite = favorites.includes(product.id);
  const inStock = product.stock_quantity > 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
        <img
          src={product.image_url}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          {isNew && (
            <span className="rounded-full bg-emerald-500 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white shadow-sm">
              New
            </span>
          )}
          {!inStock && (
            <span className="rounded-full bg-zinc-900/80 px-2.5 py-0.5 text-[11px] font-semibold text-white">
              Sold Out
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          type="button"
          onClick={() => toggleFavorite(product.id)}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-zinc-700 shadow-sm backdrop-blur-sm transition hover:scale-110 hover:bg-white"
        >
          <Heart
            className={`h-4 w-4 transition ${
              isFavorite ? 'fill-rose-500 text-rose-500' : 'text-zinc-600'
            }`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
          {product.subcategory ?? product.category}
        </p>

        <h3 className="mt-1 line-clamp-1 text-base font-semibold text-zinc-900 group-hover:text-zinc-700">
          {product.name}
        </h3>

        <p className="mt-1 flex items-center gap-1 text-xs text-zinc-500">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
          <span className="truncate">{product.location ?? 'Annaba, Algeria'}</span>
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3">
          <div>
            <p className="text-lg font-bold tracking-tight text-zinc-900">
              ${priceFormatter.format(Number(product.price))}
            </p>
            <p className="text-[11px] text-zinc-400">
              {inStock ? `${product.stock_quantity} available` : 'Out of stock'}
            </p>
          </div>

          <button
            type="button"
            disabled={!inStock}
            onClick={() => addToCart(product)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-500"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
