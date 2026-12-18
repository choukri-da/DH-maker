'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export interface StoreBanner {
  id: string;
  title: string;
  description?: string | null;
  image_url: string;
  button_label: string;
  target_type: 'catalogue' | 'category' | 'product' | 'url';
  target_id?: string | null;
  target_url?: string | null;
}

function bannerHref(banner: StoreBanner) {
  if (banner.target_type === 'category' && banner.target_id) return `/categories/${banner.target_id}`;
  if (banner.target_type === 'product' && banner.target_id) return `/#product-${banner.target_id}`;
  if (banner.target_type === 'url' && banner.target_url && /^(https?:\/\/|\/)/i.test(banner.target_url)) return banner.target_url;
  return '/#catalogue';
}

export function BannerCarousel({ banners }: { banners: StoreBanner[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (banners.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setActive(current => (current + 1) % banners.length), 6000);
    return () => window.clearInterval(timer);
  }, [banners.length]);

  if (!banners.length) {
    return (
      <section className="relative isolate overflow-hidden rounded-[28px] bg-zinc-900 text-white">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,rgba(24,24,27,.97),rgba(24,24,27,.78),rgba(24,24,27,.28))]" />
        <div className="grid min-h-[300px] items-center md:min-h-[360px] md:grid-cols-[1.05fr_.95fr]">
          <div className="px-7 py-10 sm:px-12 md:py-14">
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-zinc-300">D.H-maker · La boutique pratique</p>
            <h1 className="mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">Les bons accessoires pour simplifier votre quotidien.</h1>
            <p className="mt-4 max-w-lg text-sm leading-6 text-zinc-200">Maison, automobile, équipements professionnels et bien plus : explorez les catégories et trouvez ce qu’il vous faut.</p>
            <Link href="/#categories" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-200">Explorer les catégories <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="hidden h-full min-h-[300px] md:block">
            <img src="/category-placeholder.svg" alt="" className="h-full w-full object-cover opacity-80" />
          </div>
        </div>
      </section>
    );
  }

  const banner = banners[active];
  const href = bannerHref(banner);

  return (
    <section aria-label="Offres et sélections" className="relative isolate min-h-[320px] overflow-hidden rounded-[28px] bg-zinc-900 text-white sm:min-h-[370px]">
      <img key={banner.id} src={banner.image_url} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/60 to-black/10" />
      <div className="flex min-h-[320px] max-w-3xl flex-col items-start justify-center px-7 py-12 sm:min-h-[370px] sm:px-12">
        <p className="text-xs font-semibold uppercase tracking-[.2em] text-white/75">À découvrir chez D.H-maker</p>
        <h1 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">{banner.title}</h1>
        {banner.description && <p className="mt-4 max-w-xl text-sm leading-6 text-white/85 sm:text-base">{banner.description}</p>}
        <Link href={href} className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-200">{banner.button_label || 'Découvrir'} <ArrowRight className="h-4 w-4" /></Link>
      </div>
      {banners.length > 1 && <>
        <div className="absolute bottom-5 left-7 flex items-center gap-2 sm:left-12">
          {banners.map((item, index) => <button key={item.id} type="button" aria-label={`Afficher la bannière ${index + 1}`} aria-current={index === active} onClick={() => setActive(index)} className={`h-1.5 rounded-full transition-all ${index === active ? 'w-8 bg-white' : 'w-3 bg-white/50 hover:bg-white/80'}`} />)}
        </div>
        <div className="absolute bottom-4 right-5 flex gap-2">
          <button type="button" aria-label="Bannière précédente" onClick={() => setActive((active - 1 + banners.length) % banners.length)} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/20 text-white hover:bg-black/50"><ArrowLeft className="h-4 w-4" /></button>
          <button type="button" aria-label="Bannière suivante" onClick={() => setActive((active + 1) % banners.length)} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/20 text-white hover:bg-black/50"><ArrowRight className="h-4 w-4" /></button>
        </div>
      </>}
    </section>
  );
}
