'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export const DEFAULT_TRAVEL_FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80';

/**
 * Reusable Image wrapper around next/image with automatic fallback on load error.
 */
export default function SafeImage({
  src,
  alt,
  fallbackSrc = DEFAULT_TRAVEL_FALLBACK_IMAGE,
  className = 'object-cover',
  ...props
}) {
  const [imgSrc, setImgSrc] = useState(src || fallbackSrc);
  const [didFallback, setDidFallback] = useState(false);

  useEffect(() => {
    setImgSrc(src || fallbackSrc);
    setDidFallback(false);
  }, [src, fallbackSrc]);

  const handleError = () => {
    if (!didFallback && imgSrc !== fallbackSrc) {
      setDidFallback(true);
      setImgSrc(fallbackSrc);
    }
  };

  return (
    <Image
      src={imgSrc || fallbackSrc}
      alt={alt || 'Horizon Tourism & Visas'}
      className={className}
      onError={handleError}
      {...props}
    />
  );
}
