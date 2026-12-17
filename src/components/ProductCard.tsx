'use client';

import { Heart, MapPin, ShoppingBag, ArrowUpRight } from 'lucide-react';
import type { Product } from '@/types/database';
import { useStore } from '@/store/useStore';

const priceFormatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });

export function ProductCard({ product, isNew = false, compact = false }: { product: Product; isNew?: boolean; compact?: boolean }) {
  const { addToCart, favorites, toggleFavorite } = useStore();
  const isFavorite = favorites.includes(product.id);
  const inStock = product.stock_quantity > 0;

  if (compact) {
    return (
      <article className="group overflow-hidden rounded-[1.35rem] bg-white transition duration-500 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(0,0,0,.09)]">
        <div className="aspect-square overflow-hidden bg-[#efeee9] p-3 sm:p-4">
          <img src={product.image_url || "/product-placeholder.svg"} alt={product.name} loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/product-placeholder.svg"; }} className="h-full w-full rounded-xl object-cover transition duration-700 group-hover:scale-[1.04]" />
        </div>
        <h3 className="truncate px-4 pb-4 pt-3 text-sm font-semibold tracking-[-.02em] text-neutral-900 sm:px-5 sm:pb-5">{product.name}</h3>
      </article>
    );
  }

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-[1.5rem] border border-black/[.055] bg-white transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(0,0,0,.10)]">
      <div className="relative aspect-square overflow-hidden bg-[#f2f2ef]">
        <img src={product.image_url || "/product-placeholder.svg"} alt={product.name} loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/product-placeholder.svg"; }} className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.045]" />
        <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
          {isNew && <span className="rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-neutral-800 shadow-sm backdrop-blur">Just added</span>}
          {!inStock && <span className="rounded-full bg-neutral-900/85 px-3 py-1.5 text-[10px] font-semibold text-white backdrop-blur">Unavailable</span>}
        </div>
        <button type="button" onClick={() => toggleFavorite(product.id)} aria-label={isFavorite ? 'Remove from favourites' : 'Add to favourites'} aria-pressed={isFavorite} className="absolute right-3.5 top-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-neutral-700 shadow-sm backdrop-blur transition hover:scale-105 hover:bg-white">
          <Heart className={`h-[17px] w-[17px] transition ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>
        <div className="absolute bottom-3.5 right-3.5 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white text-neutral-900 opacity-0 shadow-sm transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"><ArrowUpRight className="h-4 w-4" /></div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[.16em] text-[#b35d3c]">{product.subcategory ?? product.category}</p>
        <h3 className="mt-2 line-clamp-1 text-[15px] font-semibold tracking-[-.025em] text-neutral-900">{product.name}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-neutral-400"><MapPin className="h-3.5 w-3.5 shrink-0" /><span className="truncate">{product.location ?? 'Annaba, Algeria'}</span></p>
        <div className="mt-5 flex items-end justify-between gap-2 border-t border-neutral-100 pt-4">
          <div className="min-w-0">
            <p className="text-[10px] text-neutral-400">Price</p>
            <p className="mt-0.5 truncate text-lg font-semibold tracking-[-.04em] text-neutral-900">${priceFormatter.format(Number(product.price))}</p>
            <p className="mt-0.5 text-[10px] text-neutral-400">{inStock ? `${product.stock_quantity} available` : 'Out of stock'}</p>
          </div>
          <button type="button" disabled={!inStock} onClick={() => addToCart(product)} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-neutral-900 px-4 py-2.5 text-[11px] font-semibold text-white transition hover:bg-[#b35d3c] disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-500">
            <ShoppingBag className="h-3.5 w-3.5" /> Add
          </button>
        </div>
      </div>
    </article>
  );
}
