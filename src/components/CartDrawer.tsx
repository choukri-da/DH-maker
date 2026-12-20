'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { SafeImage } from './SafeImage';

const priceFormatter = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function CartDrawer() {
  const cart = useStore((state) => state.cart);
  const isCartOpen = useStore((state) => state.isCartOpen);
  const toggleCart = useStore((state) => state.toggleCart);
  const updateQuantity = useStore((state) => state.updateQuantity);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const clearCart = useStore((state) => state.clearCart);
  const [confirmClear, setConfirmClear] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isCartOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') toggleCart(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
      setConfirmClear(false);
    };
  }, [isCartOpen, toggleCart]);

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0);
  const open = isCartOpen ? '' : undefined;

  return (
    <>
      <div className="ap-scrim" data-open={open} onClick={() => toggleCart(false)} aria-hidden="true" />
      <aside className="ap-drawer" data-open={open} inert={!isCartOpen} role="dialog" aria-modal="true" aria-label="Panier">
        <div className="ap-drawer-head">
          <div>
            <h2>Panier</h2>
            <p>{itemCount ? `${itemCount} article${itemCount > 1 ? 's' : ''}` : 'Aucun article'}</p>
          </div>
          <button ref={closeButton} type="button" onClick={() => toggleCart(false)} aria-label="Fermer le panier" title="Fermer" className="ap-icon-btn ap-icon-btn-flat">
            <X className="h-[18px] w-[18px]" />
          </button>
        </div>

        <div className="ap-drawer-body">
          {cart.length === 0 ? (
            <div className="ap-empty">
              <ShoppingBag className="h-10 w-10" strokeWidth={1.4} />
              <p className="ap-empty-title">Votre panier est vide.</p>
              <p className="ap-empty-text">Ajoutez des produits pour les retrouver ici.</p>
              <Link href="/#catalogue" onClick={() => toggleCart(false)} className="ap-btn ap-btn-sm">Découvrir les produits</Link>
            </div>
          ) : (
            <ul>
              {cart.map(({ product, quantity }, index) => (
                <li key={product.id} className="ap-row" style={{ '--i': index } as CSSProperties}>
                  <div className="ap-row-img"><SafeImage src={product.image_url} fallbackSrc="/product-placeholder.svg" alt={product.name} className="h-full w-full object-cover" /></div>
                  <div className="ap-row-main">
                    <p className="ap-row-name">{product.name}</p>
                    <p className="ap-row-price">${priceFormatter.format(Number(product.price))}</p>
                    <div className="ap-row-actions">
                      <div className="ap-stepper" role="group" aria-label={`Quantité de ${product.name}`}>
                        <button type="button" aria-label={`Retirer une unité de ${product.name}`} onClick={() => updateQuantity(product.id, quantity - 1)}><Minus className="h-3.5 w-3.5" /></button>
                        <span aria-live="polite">{quantity}</span>
                        <button type="button" aria-label={`Ajouter une unité de ${product.name}`} disabled={quantity >= product.stock_quantity} onClick={() => updateQuantity(product.id, quantity + 1)}><Plus className="h-3.5 w-3.5" /></button>
                      </div>
                      <button type="button" aria-label={`Supprimer ${product.name} du panier`} title="Supprimer" onClick={() => removeFromCart(product.id)} className="ap-row-remove"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="ap-drawer-foot">
            <div className="ap-subtotal"><span>Sous-total</span><strong>${priceFormatter.format(subtotal)}</strong></div>
            {confirmClear ? (
              <div className="ap-confirm" role="alert">
                <p>Supprimer {itemCount} article{itemCount > 1 ? 's' : ''} du panier ?</p>
                <div>
                  <button type="button" onClick={() => setConfirmClear(false)} className="ap-btn ap-btn-ghost ap-btn-sm">Annuler</button>
                  <button type="button" onClick={() => { clearCart(); setConfirmClear(false); }} className="ap-btn ap-btn-danger ap-btn-sm">Vider le panier</button>
                </div>
              </div>
            ) : (
              <button type="button" onClick={() => setConfirmClear(true)} className="ap-btn ap-btn-ghost ap-btn-block">Vider le panier</button>
            )}
          </div>
        )}
      </aside>
    </>
  );
}
