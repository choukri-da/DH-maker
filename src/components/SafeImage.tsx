'use client';

import { useState } from 'react';

export function SafeImage({
  src,
  fallbackSrc,
  alt,
  className,
  loading = 'lazy',
}: {
  src?: string | null;
  fallbackSrc: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}) {
  const [imageSrc, setImageSrc] = useState(src || fallbackSrc);
  const [loaded, setLoaded] = useState(false);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={(node) => { if (node?.complete && node.naturalWidth > 0) setLoaded(true); }}
      src={imageSrc}
      alt={alt}
      loading={loading}
      data-loaded={loaded ? '' : undefined}
      className={`ap-img ${className ?? ''}`}
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (imageSrc !== fallbackSrc) setImageSrc(fallbackSrc);
        else setLoaded(true);
      }}
    />
  );
}
