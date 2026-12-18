'use client';

import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';

export interface StoreBanner {
  id: string;
  title: string;
  description?: string | null;
  image_url: string;
  button_label: string;
  target_type: 'catalogue' | 'category' | 'product' | 'url';
  target_id?: string | null;
  target_url?: string | null;
  layout_x?: number | null;
  layout_y?: number | null;
  layout_w?: number | null;
  layout_h?: number | null;
}

function bannerHref(banner: StoreBanner) {
  if (banner.target_type === 'category' && banner.target_id) return `/categories/${banner.target_id}`;
  if (banner.target_type === 'product' && banner.target_id) return `/#product-${banner.target_id}`;
  if (banner.target_type === 'url' && banner.target_url && /^(https?:\/\/|\/)/i.test(banner.target_url)) return banner.target_url;
  return '/#catalogue';
}

export function BannerCarousel({ banners }: { banners: StoreBanner[] }) {
  if (!banners.length) {
    return (
      <section className="overflow-hidden rounded-[30px] bg-white ring-1 ring-zinc-200/70">
        <div className="grid min-h-[390px] items-center md:grid-cols-[1.05fr_.95fr]">
          <div className="px-7 py-12 sm:px-12 md:py-16">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-zinc-500">D.H-maker</p>
            <h1 className="mt-4 max-w-xl text-4xl font-semibold leading-[1.08] tracking-[-.035em] text-zinc-950 sm:text-5xl">Les bons accessoires pour simplifier votre quotidien.</h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-zinc-600">Maison, automobile, équipements professionnels et bien plus : explorez les catégories et trouvez ce qu’il vous faut.</p>
            <Link href="/#categories" className="mt-8 inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700">Explorer les catégories <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="hidden h-full min-h-[390px] md:block"><img src="/category-placeholder.svg" alt="" className="h-full w-full object-cover" /></div>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Sélections D.H-maker" className="banner-layout-grid">
      {banners.map((banner, index) => {
        const width = Math.min(6, Math.max(1, banner.layout_w ?? (index === 0 ? 6 : 3)));
        const height = Math.min(6, Math.max(1, banner.layout_h ?? (index === 0 ? 3 : 2)));
        const x = Math.min(7 - width, Math.max(1, banner.layout_x ?? 1));
        const y = Math.min(7 - height, Math.max(1, banner.layout_y ?? (index === 0 ? 1 : 4)));
        const mobileWidth = width >= 3 ? 2 : 1;

        return (
          <Link
            key={banner.id}
            href={bannerHref(banner)}
            className="banner-layout-card group relative isolate min-h-0 overflow-hidden rounded-[26px] bg-zinc-100 ring-1 ring-black/[.04] transition duration-500 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
            style={{ "--banner-x": x, "--banner-y": y, "--banner-w": width, "--banner-h": height, "--banner-mobile-w": mobileWidth } as CSSProperties}
          >
            <img
              src={banner.image_url}
              alt=""
              className="absolute inset-0 -z-10 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
            />

            <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 lg:p-5">
              <div className="relative isolate w-fit max-w-[min(92%,460px)] overflow-hidden rounded-[25px] border border-white/65 bg-white/[0.24] px-5 py-4 shadow-[0_18px_48px_rgba(15,23,42,0.20),inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(255,255,255,0.28)] backdrop-blur-[30px] backdrop-saturate-[1.8] transition duration-500 group-hover:bg-white/[0.30] group-hover:shadow-[0_22px_56px_rgba(15,23,42,0.24),inset_0_1px_0_rgba(255,255,255,1),inset_0_-1px_0_rgba(255,255,255,0.34)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.58)_0%,rgba(255,255,255,0.18)_42%,rgba(255,255,255,0.06)_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_12%_0%,rgba(255,255,255,0.58),transparent_48%),radial-gradient(ellipse_at_100%_100%,rgba(190,220,255,0.18),transparent_54%)] opacity-90"
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-5 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 bottom-0 z-10 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent" />

                <div className="relative z-20">
                  <h2 className="text-base font-semibold leading-tight tracking-[-0.02em] text-slate-950 sm:text-lg">{banner.title}</h2>
                  {banner.description && (
                    <p className="mt-1.5 line-clamp-2 max-w-[52ch] text-xs leading-[1.55] text-slate-800 sm:text-sm">
                      {banner.description}
                    </p>
                  )}
                  <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/75 bg-white/[0.38] px-3.5 py-2 text-xs font-semibold text-slate-950 shadow-[0_3px_12px_rgba(15,23,42,0.10),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl transition duration-300 group-hover:bg-white/[0.58]">
                    {banner.button_label || 'Découvrir'}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </section>
  );
}
