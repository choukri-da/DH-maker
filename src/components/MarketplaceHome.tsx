'use client';

import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ChevronRight, X } from 'lucide-react';
import { CATEGORY_TREE, type CategoryMeta, type Product } from '@/types/database';
import { useStore } from '@/store/useStore';
import { ProductCard } from './ProductCard';
import { SafeImage } from './SafeImage';
import { HScroller } from './HScroller';
import { BannerCarousel, type StoreBanner } from './BannerCarousel';

const slugify = (value: string) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll('&', 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;
const heroWords = ['Équipez', 'votre', 'quotidien.'];

export function MarketplaceHome({ products, categories = CATEGORY_TREE, banners = [] }: {
  products: Product[];
  categories?: CategoryMeta[];
  banners?: StoreBanner[];
}) {
  const searchQuery = useStore((state) => state.searchQuery);
  const resetFilters = useStore((state) => state.resetFilters);
  const newestProducts = useMemo(
    () => [...products].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).slice(0, 3),
    [products]
  );
  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return products;
    return products.filter(product =>
      product.name.toLowerCase().includes(query) ||
      (product.description ?? '').toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      (product.subcategory ?? '').toLowerCase().includes(query)
    );
  }, [products, searchQuery]);
  const hasQuery = searchQuery.trim().length > 0;

  return (
    <main className="ap-page">
      <section className="ap-hero" aria-labelledby="hero-title">
        <div aria-hidden="true" className="ap-blob ap-blob-a" />
        <div aria-hidden="true" className="ap-blob ap-blob-b" />
        <div aria-hidden="true" className="ap-blob ap-blob-c" />
        <div className="ap-wrap ap-hero-inner">
          <p className="ap-eyebrow ap-rise" style={{ '--i': 0 } as CSSProperties}>D.H-maker</p>
          <h1 id="hero-title" className="ap-h1">
            {heroWords.map((word, index) => (
              <span key={word} className={`ap-word ${index === heroWords.length - 1 ? 'ap-grad' : ''}`} style={{ '--i': index } as CSSProperties}>{word}</span>
            ))}
          </h1>
          <p className="ap-lead ap-rise" style={{ '--i': 4 } as CSSProperties}>Maison, automobile, jardin et équipements professionnels. Tout ce qu’il vous faut, au même endroit.</p>
          <div className="ap-hero-cta ap-rise" style={{ '--i': 5 } as CSSProperties}>
            <Link href="/#catalogue" className="ap-btn">Explorer le catalogue</Link>
            <Link href="/#new-arrivals" className="ap-link">Voir les nouveautés <ChevronRight className="h-5 w-5" /></Link>
          </div>
        </div>
      </section>

      {banners.length > 0 && (
        <section className="ap-wrap ap-banners" aria-label="Sélections">
          <BannerCarousel banners={banners} />
        </section>
      )}

      <section id="new-arrivals" className="ap-section scroll-mt-12">
        <div className="ap-wrap">
          <div className="ap-head" data-reveal>
            <div>
              <p className="ap-eyebrow">Nouveautés</p>
              <h2 className="ap-h2">Tout juste arrivé.</h2>
              <p className="ap-lead ap-lead-sm">Les derniers produits ajoutés à la boutique.</p>
            </div>
            <Link href="/#catalogue" className="ap-link">Voir le catalogue <ChevronRight className="h-5 w-5" /></Link>
          </div>
          {newestProducts.length ? (
            <div className="ap-tiles">
              {newestProducts.map((product, index) => (
                <div key={product.id} data-reveal="scale" style={delay(index * 100)}>
                  <Link href={`/#product-${product.id}`} data-tilt="6" data-spot className="ap-tile ap-spot">
                    <SafeImage src={product.image_url} fallbackSrc="/product-placeholder.svg" alt="" className="ap-tile-img" />
                    <div className="ap-tile-text">
                      <p>{product.category}</p>
                      <h3>{product.name}</h3>
                      <span>Découvrir <ChevronRight className="h-4 w-4" /></span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          ) : <div className="ap-empty-box">Les nouveautés apparaîtront ici dès leur publication.</div>}
        </div>
      </section>

      <section id="categories" className="ap-section ap-band scroll-mt-12">
        <div className="ap-wrap">
          <div className="ap-head" data-reveal>
            <div>
              <p className="ap-eyebrow">Explorer</p>
              <h2 className="ap-h2">Que recherchez-vous ?</h2>
              <p className="ap-lead ap-lead-sm">Parcourez nos univers et leurs sous-catégories.</p>
            </div>
          </div>
          <div data-reveal style={delay(80)}>
            <HScroller label="Catégories">
              {categories.map(category => (
                <Link key={category.slug ?? category.name} href={`/categories/${category.slug ?? slugify(category.name)}`} className="ap-cat">
                  <span className="ap-cat-img"><SafeImage src={category.image} fallbackSrc="/category-placeholder.svg" alt="" className="h-full w-full object-cover" /></span>
                  <span className="ap-cat-name">{category.name}</span>
                </Link>
              ))}
            </HScroller>
          </div>
        </div>
      </section>

      <section id="catalogue" className="ap-section scroll-mt-12">
        <div className="ap-wrap">
          <div className="ap-head" data-reveal>
            <div>
              <p className="ap-eyebrow">La sélection D.H-maker</p>
              <h2 className="ap-h2">{hasQuery ? 'Résultats de recherche.' : 'Tout le catalogue.'}</h2>
              <p className="ap-lead ap-lead-sm" aria-live="polite">{filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''}</p>
            </div>
            {hasQuery && (
              <button type="button" onClick={resetFilters} className="ap-pill-btn">
                « {searchQuery.trim()} » <X className="h-4 w-4" aria-hidden="true" /><span className="sr-only">Effacer la recherche</span>
              </button>
            )}
          </div>
          {filteredProducts.length ? (
            <div className="ap-grid">{filteredProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div>
          ) : (
            <div className="ap-empty-box">
              <p className="ap-empty-title">Aucun produit trouvé.</p>
              <p className="ap-empty-text">Essayez un autre mot-clé ou parcourez les catégories.</p>
              {hasQuery && <button type="button" onClick={resetFilters} className="ap-btn ap-btn-sm">Effacer la recherche</button>}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
