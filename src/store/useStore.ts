import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product, ProductCategory } from '@/types/database';

interface AppState {
  cart: CartItem[];
  favorites: string[];
  isCartOpen: boolean;
  searchQuery: string;
  selectedCategory: ProductCategory | null;
  selectedSubcategory: string | null;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: (open?: boolean) => void;
  toggleFavorite: (productId: string) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: ProductCategory | null) => void;
  setSelectedSubcategory: (subcategory: string | null) => void;
  resetFilters: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      cart: [],
      favorites: [],
      isCartOpen: false,
      searchQuery: '',
      selectedCategory: null,
      selectedSubcategory: null,

      addToCart: (product) =>
        set((state) => {
          const existing = state.cart.find((item) => item.product.id === product.id);
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: Math.min(item.quantity + 1, Math.max(product.stock_quantity, 1)) }
                  : item
              ),
            };
          }
          return { cart: [...state.cart, { product, quantity: 1 }] };
        }),

      removeFromCart: (productId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.product.id !== productId),
        })),

      updateQuantity: (productId, quantity) =>
        set((state) => ({
          cart:
            quantity <= 0
              ? state.cart.filter((item) => item.product.id !== productId)
              : state.cart.map((item) =>
                  item.product.id === productId
                    ? { ...item, quantity: Math.min(quantity, Math.max(item.product.stock_quantity, 1)) }
                    : item
                ),
        })),

      clearCart: () => set({ cart: [] }),
      toggleCart: (open) =>
        set((state) => ({ isCartOpen: open !== undefined ? open : !state.isCartOpen })),

      toggleFavorite: (productId) =>
        set((state) => ({
          favorites: state.favorites.includes(productId)
            ? state.favorites.filter((id) => id !== productId)
            : [...state.favorites, productId],
        })),

      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setSelectedCategory: (selectedCategory) =>
        set({ selectedCategory, selectedSubcategory: null }),
      setSelectedSubcategory: (selectedSubcategory) => set({ selectedSubcategory }),
      resetFilters: () =>
        set({ searchQuery: '', selectedCategory: null, selectedSubcategory: null }),
    }),
    {
      name: 'dh-maker-storage',
      partialize: (state) => ({ cart: state.cart, favorites: state.favorites }),
    }
  )
);
