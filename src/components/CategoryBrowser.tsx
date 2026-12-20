'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { ChevronLeft } from 'lucide-react';
import type { CategoryMeta, Product } from '@/types/database';
import { ProductCard } from './ProductCard';
import { SafeImage } from './SafeImage';
import { HScroller } from './HScroller';
import { useStore } from '@/store/useStore';

export function CategoryBrowser({ category, products }: { category: CategoryMeta; products: Product[] }) {
  const [subcategory, setSubcategory] = useState<string | null>(null);
  const searchQuery = useStore((state) => state.searchQuery);

  const visibleProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const text = `${product.name} ${product.description ?? ''}`.toLowerCase();
      const matchesSubcategory = !subcategory ||
        (product.subcategory ?? '').toLowerCase() === subcategory.toLowerCase() ||
        text.includes(subcategory.toLowerCase());
      const matchesSearch = !query || text.includes(query) || product.category.toLowerCase().includes(query);
      return matchesSubcategory && matchesSearch;
    });
  }, [products, searchQuery, subcategory]);

  return (
    <main className="ap-page">
      <div className="ap-wrap ap-catpage">
        <Link href="/#categories" className="ap-link ap-back"><ChevronLeft className="h-5 w-5" /> Toutes les catégories</Link>

        <header className="ap-cathero" data-reveal="scale">
          <div className="ap-cathero-text">
            <p className="ap-eyebrow">Catégorie</p>
            <h1 className="ap-h2">{category.name}.</h1>
            <p className="ap-lead ap-lead-sm">Retrouvez les accessoires et équipements de cette catégorie.</p>
            <p className="ap-cathero-count">{products.length} produit{products.length > 1 ? 's' : ''} disponible{products.length > 1 ? 's' : ''}</p>
          </div>
          <div className="ap-cathero-media">
            <SafeImage src={category.image} fallbackSrc="/category-placeholder.svg" alt={category.name} loading="eager" className="h-full w-full object-cover" />
          </div>
        </header>

        {category.subcategories.length > 0 && (
          <section className="ap-subcats" aria-labelledby="subcats-title">
            <div className="ap-subcats-head">
              <h2 id="subcats-title" className="ap-h3">Affiner par type</h2>
              {subcategory && <button type="button" onClick={() => setSubcategory(null)} className="ap-link">Tout afficher</button>}
            </div>
            <HScroller label="Sous-catégories">
              {category.subcategories.map((item) => (
                <button key={item.name} type="button" aria-pressed={subcategory === item.name} onClick={() => setSubcategory((current) => current === item.name ? null : item.name)} className="ap-chipbtn">
                  <span className="ap-chipbtn-img"><SafeImage src={item.image} fallbackSrc="/category-placeholder.svg" alt="" className="h-full w-full object-cover" /></span>
                  {item.name}
                </button>
              ))}
            </HScroller>
          </section>
        )}

        <section className="ap-catalog" aria-labelledby="catalog-title">
          <div className="ap-head">
            <div>
              <h2 id="catalog-title" className="ap-h3">{searchQuery.trim() ? 'Résultats de recherche' : subcategory ?? 'Tous les produits'}</h2>
              <p className="ap-muted" aria-live="polite">{visibleProducts.length} produit{visibleProducts.length > 1 ? 's' : ''}</p>
            </div>
          </div>
          {visibleProducts.length ? (
            <div className="ap-grid">{visibleProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div>
          ) : (
            <div className="ap-empty-box" style={{ '--d': '0ms' } as CSSProperties}>
              <p className="ap-empty-title">Aucun produit dans cette sélection.</p>
              <p className="ap-empty-text">Essayez une autre sous-catégorie ou revenez plus tard.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
