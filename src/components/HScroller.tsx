'use client';

import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/** Horizontal scroll-snap row with previous/next buttons for mouse users. */
export function HScroller({ children, label }: { children: React.ReactNode; label: string }) {
  const row = useRef<HTMLDivElement>(null);
  const scrollBy = (direction: 1 | -1) => {
    const el = row.current;
    if (!el) return;
    el.scrollBy({ left: direction * Math.max(240, el.clientWidth * 0.8), behavior: 'smooth' });
  };

  return (
    <div className="ap-scroller">
      <div ref={row} className="ap-snap" role="group" aria-label={label} tabIndex={0}>{children}</div>
      <div className="ap-scroller-nav">
        <button type="button" onClick={() => scrollBy(-1)} aria-label="Précédent" title="Précédent" className="ap-icon-btn ap-icon-btn-flat"><ChevronLeft className="h-5 w-5" /></button>
        <button type="button" onClick={() => scrollBy(1)} aria-label="Suivant" title="Suivant" className="ap-icon-btn ap-icon-btn-flat"><ChevronRight className="h-5 w-5" /></button>
      </div>
    </div>
  );
}
