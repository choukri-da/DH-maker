'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Heart, LayoutDashboard, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '@/store/useStore';

const links = [
  { href: '/', label: 'Accueil' },
  { href: '/#categories', label: 'Catégories' },
  { href: '/#new-arrivals', label: 'Nouveautés' },
  { href: '/#catalogue', label: 'Catalogue' },
];

export function Navbar({ userEmail, isAdmin = false }: { userEmail?: string | null; isAdmin?: boolean }) {
  const cart = useStore((state) => state.cart);
  const favoritesCount = useStore((state) => state.favorites.length);
  const searchQuery = useStore((state) => state.searchQuery);
  const setSearchQuery = useStore((state) => state.setSearchQuery);
  const toggleCart = useStore((state) => state.toggleCart);
  const resetFilters = useStore((state) => state.resetFilters);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const searchInput = useRef<HTMLInputElement>(null);
  const searchTrigger = useRef<HTMLButtonElement>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!searchOpen) return;
    searchInput.current?.focus();
    const trigger = searchTrigger.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [searchOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const trigger = menuTrigger.current;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      trigger?.focus();
    };
  }, [menuOpen]);

  function submitSearch(event: FormEvent) {
    event.preventDefault();
    setSearchOpen(false);
    const catalogue = document.getElementById('catalogue');
    if (catalogue) catalogue.scrollIntoView({ behavior: 'smooth' });
    else if (!window.location.pathname.startsWith('/categories')) window.location.assign('/#catalogue');
  }

  return (
    <>
      <header className="ap-nav">
        <div className="ap-nav-inner">
          <Link href="/" onClick={resetFilters} aria-label="D.H-maker, accueil" className="ap-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/dh-maker-logo.svg" alt="D.H-maker" />
          </Link>

          <nav aria-label="Navigation principale" className="ap-nav-links">
            {links.map(link => (
              <Link key={link.href} href={link.href} onClick={link.href === '/' ? resetFilters : undefined} className="ap-nav-link">{link.label}</Link>
            ))}
          </nav>

          <div className="ap-nav-actions">
            <button ref={searchTrigger} type="button" onClick={() => setSearchOpen(true)} aria-label="Rechercher un produit" title="Rechercher" className="ap-nav-icon">
              <Search className="h-[18px] w-[18px]" />
              {searchQuery.trim() && <span aria-hidden="true" className="ap-dot" />}
            </button>
            {isAdmin && <Link href="/admin" aria-label="Administration" title="Administration" className="ap-nav-icon"><LayoutDashboard className="h-[18px] w-[18px]" /></Link>}
            <Link href="/auth" aria-label={userEmail ? `Compte, ${userEmail}` : 'Se connecter'} title={userEmail ?? 'Se connecter'} className="ap-nav-icon ap-hide-sm"><User className="h-[18px] w-[18px]" /></Link>
            <Link href="/favorites" aria-label={`Favoris, ${favoritesCount} produit(s)`} title="Favoris" className="ap-nav-icon">
              <Heart className="h-[18px] w-[18px]" />
              {favoritesCount > 0 && <span key={favoritesCount} className="ap-badge">{favoritesCount}</span>}
            </Link>
            <button type="button" onClick={() => toggleCart(true)} aria-label={`Ouvrir le panier, ${totalItems} article(s)`} title="Panier" className="ap-nav-icon">
              <ShoppingBag className="h-[18px] w-[18px]" />
              {totalItems > 0 && <span key={totalItems} className="ap-badge">{totalItems}</span>}
            </button>
            <button ref={menuTrigger} type="button" onClick={() => setMenuOpen(open => !open)} aria-expanded={menuOpen} aria-controls="ap-menu" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} title="Menu" className="ap-nav-icon ap-show-md-hidden">
              {menuOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </div>

        <div id="ap-menu" className="ap-sheet" data-open={menuOpen ? '' : undefined} inert={!menuOpen}>
          <nav aria-label="Menu mobile">
            {links.map((link, index) => (
              <Link key={link.href} href={link.href} onClick={() => { setMenuOpen(false); if (link.href === '/') resetFilters(); }} style={{ '--i': index } as React.CSSProperties}>{link.label}</Link>
            ))}
            <Link href="/auth" onClick={() => setMenuOpen(false)} style={{ '--i': links.length } as React.CSSProperties}>{userEmail ? 'Mon compte' : 'Se connecter'}</Link>
          </nav>
        </div>
      </header>

      <div className="ap-search" data-open={searchOpen ? '' : undefined} inert={!searchOpen} role="dialog" aria-modal="true" aria-label="Recherche">
        <button type="button" className="ap-search-scrim" tabIndex={-1} aria-label="Fermer la recherche" onClick={() => setSearchOpen(false)} />
        <div className="ap-search-panel">
          <form onSubmit={submitSearch} role="search" className="ap-search-form">
            <Search className="h-6 w-6 shrink-0" aria-hidden="true" />
            <input ref={searchInput} type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Rechercher un produit, une catégorie…" aria-label="Rechercher un produit" autoComplete="off" />
            {searchQuery && <button type="button" onClick={() => { setSearchQuery(''); searchInput.current?.focus(); }} aria-label="Effacer la recherche" title="Effacer" className="ap-search-clear"><X className="h-4 w-4" /></button>}
            <button type="button" onClick={() => setSearchOpen(false)} className="ap-search-close">Fermer</button>
          </form>
          <p className="ap-search-hint">Les résultats s’affichent en direct. Appuyez sur Entrée pour aller au catalogue.</p>
        </div>
      </div>
    </>
  );
}
