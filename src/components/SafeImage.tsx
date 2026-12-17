'use client';

import { useState } from 'react';

interface SafeImageProps {
  src?: string | null;
  fallbackSrc: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({ src, fallbackSrc, alt, className, loading = 'lazy' }: SafeImageProps) {
  const [imageSrc, setImageSrc] = useState(src || fallbackSrc);

  return (
    <img
      src={imageSrc}
      alt={alt}
      loading={loading}
      onError={() => {
        if (imageSrc !== fallbackSrc) setImageSrc(fallbackSrc);
      }}
      className={className}
    />
  );
}
