'use client';

import { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '@/store/useStore';

const priceFormatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });

export function CartDrawer() {
  const { cart, isCartOpen, toggleCart, updateQuantity, removeFromCart, clearCart } = useStore();

  useEffect(() => {
    if (!isCartOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') toggleCart(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isCartOpen, toggleCart]);

  if (!isCartOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button type="button" aria-label="Close shopping bag" onClick={() => toggleCart(false)} className="absolute inset-0 cursor-default bg-black/35 backdrop-blur-[3px] transition-opacity" />
      <aside role="dialog" aria-modal="true" aria-labelledby="cart-title" className="relative flex h-full w-full max-w-[460px] flex-col bg-[#fbfbfa] shadow-2xl animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between border-b border-neutral-200/80 px-6 py-5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-neutral-400">Your selection</p>
            <h2 id="cart-title" className="mt-1 text-xl font-semibold tracking-[-.04em] text-neutral-900">Shopping bag <span className="text-neutral-400">({cart.reduce((sum, item) => sum + item.quantity, 0)})</span></h2>
          </div>
          <button type="button" onClick={() => toggleCart(false)} aria-label="Close shopping bag" className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-neutral-600 ring-1 ring-neutral-200 transition hover:bg-neutral-100"><X className="h-4 w-4" /></button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white ring-1 ring-neutral-200"><ShoppingBag className="h-6 w-6 text-neutral-400" /></div>
              <h3 className="mt-5 text-lg font-semibold tracking-[-.03em]">Your bag is waiting.</h3>
              <p className="mt-2 max-w-[240px] text-sm leading-6 text-neutral-500">When you find something you love, it will be right here.</p>
              <button onClick={() => toggleCart(false)} className="mt-6 rounded-full bg-neutral-900 px-5 py-3 text-xs font-semibold text-white transition hover:bg-neutral-700">Continue exploring</button>
            </div>
          ) : (
            <ul className="space-y-3">
              {cart.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-4 rounded-2xl border border-neutral-200/80 bg-white p-3.5">
                  <img src={product.image_url} alt={product.name} className="h-24 w-24 rounded-xl bg-neutral-100 object-cover" />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="line-clamp-2 text-sm font-semibold leading-5 text-neutral-900">{product.name}</span>
                    <span className="mt-1 text-sm font-semibold text-neutral-800">${priceFormatter.format(Number(product.price))}</span>
                    <div className="mt-auto flex items-center gap-2 pt-3">
                      <div className="flex items-center rounded-full border border-neutral-200">
                        <button type="button" aria-label={`Decrease quantity of ${product.name}`} onClick={() => updateQuantity(product.id, quantity - 1)} className="flex h-8 w-8 items-center justify-center text-neutral-500 transition hover:text-black"><Minus className="h-3 w-3" /></button>
                        <span className="min-w-6 text-center text-xs font-semibold tabular-nums">{quantity}</span>
                        <button type="button" aria-label={`Increase quantity of ${product.name}`} onClick={() => updateQuantity(product.id, quantity + 1)} disabled={quantity >= product.stock_quantity} className="flex h-8 w-8 items-center justify-center text-neutral-500 transition hover:text-black disabled:opacity-30"><Plus className="h-3 w-3" /></button>
                      </div>
                      <button type="button" onClick={() => removeFromCart(product.id)} aria-label={`Remove ${product.name}`} className="ml-auto flex h-8 w-8 items-center justify-center rounded-full text-neutral-400 transition hover:bg-rose-50 hover:text-rose-600"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="space-y-4 border-t border-neutral-200/80 bg-white px-6 py-6">
            <div className="flex items-center justify-between"><span className="text-sm text-neutral-500">Subtotal</span><span className="text-xl font-semibold tracking-[-.04em] text-neutral-900">${priceFormatter.format(subtotal)}</span></div>
            <p className="text-xs leading-5 text-neutral-400">Shipping and any applicable fees are calculated at checkout.</p>
            <button type="button" onClick={() => toggleCart(false)} className="w-full rounded-full bg-neutral-900 py-4 text-sm font-semibold text-white transition hover:bg-neutral-700">Continue shopping</button>
            <button type="button" onClick={clearCart} className="w-full py-1 text-xs font-medium text-neutral-400 transition hover:text-rose-600">Clear bag</button>
          </div>
        )}
      </aside>
    </div>
  );
}
