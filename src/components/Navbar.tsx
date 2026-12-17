'use client';

import Link from 'next/link';
import { Heart, Search, ShoppingCart, User } from 'lucide-react';
import { useStore } from '@/store/useStore';

export function Navbar({ userEmail }: { userEmail?: string | null }) {
  const { cart, favorites, searchQuery, setSearchQuery, toggleCart, resetFilters } =
    useStore();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Logo */}
        <Link
          href="/"
          onClick={resetFilters}
          className="flex shrink-0 items-center gap-2 text-xl font-extrabold tracking-tight text-zinc-900"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-sm font-bold text-amber-400">
            DH
          </span>
          <span>D.H-maker</span>
        </Link>

        {/* Center: Search Bar */}
        <div className="hidden max-w-md flex-1 md:block">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for products, services..."
              className="w-full rounded-full border border-zinc-200 bg-zinc-50 py-2 pl-10 pr-4 text-sm text-zinc-900 placeholder:text-zinc-400 transition focus:border-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
            />
          </div>
        </div>

        {/* Right: Links & Icons */}
        <div className="flex items-center gap-1 sm:gap-3">
          <nav className="hidden items-center gap-5 text-sm font-medium text-zinc-600 lg:flex mr-2">
            <Link href="/" onClick={resetFilters} className="transition hover:text-zinc-900">
              Home
            </Link>
            <Link href="/#categories" className="transition hover:text-zinc-900">
              Categories
            </Link>
            <Link href="/#new-arrivals" className="transition hover:text-zinc-900">
              New Arrivals
            </Link>
          </nav>

          <Link
            href="/auth"
            aria-label="Account"
            title={userEmail ?? 'Sign in'}
            className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-700 transition hover:bg-zinc-100"
          >
            <User className="h-5 w-5" />
          </Link>

          <a
            href="#new-arrivals"
            aria-label="Favorites"
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-zinc-700 transition hover:bg-zinc-100"
          >
            <Heart className="h-5 w-5" />
            {favorites.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                {favorites.length}
              </span>
            )}
          </a>

          <button
            onClick={() => toggleCart(true)}
            aria-label="Shopping cart"
            className="relative flex h-9 items-center gap-2 rounded-full bg-zinc-900 px-3.5 text-sm font-medium text-white transition hover:bg-zinc-800"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            {totalItems > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 text-xs font-bold text-zinc-900">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="border-t border-zinc-100 px-4 py-2 md:hidden">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for products, services..."
            className="w-full rounded-full border border-zinc-200 bg-zinc-50 py-2 pl-10 pr-4 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none"
          />
        </div>
      </div>
    </header>
  );
}
