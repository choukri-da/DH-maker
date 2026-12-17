'use client';

import Link from 'next/link';
import { Heart, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '@/store/useStore';

export function Navbar({ userEmail }: { userEmail?: string | null }) {
  const {
    cart, favorites, searchQuery, setSearchQuery, toggleCart, resetFilters,
    showFavoritesOnly, setShowFavoritesOnly,
  } = useStore();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const showFavorites = () => {
    setShowFavoritesOnly(!showFavoritesOnly);
    document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-black/[.06] bg-[#fbfbf9]/95 backdrop-blur-2xl">
      <div className="mx-auto flex h-[76px] max-w-[1480px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link href="/" onClick={() => { resetFilters(); setShowFavoritesOnly(false); }} className="group flex shrink-0 items-center gap-2.5">
          <img src="/dh-maker-logo.svg" alt="D.H-maker" className="h-11 w-auto max-w-[180px] object-contain transition group-hover:scale-[1.02]" />
        </Link>

        <nav className="hidden items-center gap-9 text-[12px] font-semibold tracking-wide text-neutral-500 md:flex">
          <Link href="/" onClick={() => { resetFilters(); setShowFavoritesOnly(false); }} className="transition hover:text-black">Découvrir</Link>
          <a href="/#categories" className="transition hover:text-black">Catégories</a>
          <a href="/#new-arrivals" className="transition hover:text-black">Nouveautés</a>
        </nav>

        <div className="hidden max-w-[340px] flex-1 lg:block">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input type="search" value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value); document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth' }); }}
              placeholder="Rechercher un produit..." aria-label="Search marketplace"
              className="w-full rounded-full border border-black/[.07] bg-white/75 py-2.5 pl-11 pr-10 text-[13px] text-neutral-900 placeholder:text-neutral-400 transition focus:border-neutral-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-black/[.03]" />
            {searchQuery && <button onClick={() => setSearchQuery('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-neutral-400 hover:bg-neutral-100 hover:text-black"><X className="h-3.5 w-3.5" /></button>}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <Link href="/auth" aria-label="Account" title={userEmail ?? 'Sign in'} className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-600 transition hover:bg-black/[.05] hover:text-black"><User className="h-[18px] w-[18px]" /></Link>
          <button type="button" onClick={showFavorites} aria-label="Show favourites" aria-pressed={showFavoritesOnly} className={`relative flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/[.05] ${showFavoritesOnly ? 'text-rose-600' : 'text-neutral-600'}`}>
            <Heart className={`h-[18px] w-[18px] ${showFavoritesOnly ? 'fill-rose-500' : ''}`} />
            {favorites.length > 0 && <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white">{favorites.length}</span>}
          </button>
          <button type="button" onClick={() => toggleCart(true)} aria-label={`Open cart, ${totalItems} items`} className="relative ml-1 flex h-10 items-center gap-2 rounded-full bg-[#171717] px-5 text-[12px] font-semibold text-white transition hover:bg-[#b35d3c]">
            <ShoppingBag className="h-4 w-4" /><span className="hidden sm:inline">Panier</span>
            {totalItems > 0 && <span className="flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-black">{totalItems}</span>}
          </button>
        </div>
      </div>
      <div className="border-t border-black/[.04] px-5 py-2.5 lg:hidden">
        <div className="relative mx-auto max-w-[1440px]">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input type="search" value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value); document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth' }); }} placeholder="Rechercher un produit..." aria-label="Search marketplace" className="w-full rounded-full border border-black/[.07] bg-white/80 py-2.5 pl-10 pr-4 text-xs outline-none transition focus:border-neutral-300 focus:bg-white" />
        </div>
      </div>
    </header>
  );
}
