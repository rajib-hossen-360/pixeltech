import { useState } from 'react';
import { DeviceArt } from '@/components/DeviceArt';
import type { DeviceArtKind } from '@/data/catalog';

interface ProductMediaProps {
  src: string;
  alt: string;
  fit: 'cover' | 'contain';
  artKind: DeviceArtKind;
  colorHex?: string;
  finishHex?: string;
  size?: 'sm' | 'md' | 'lg';
  lazy?: boolean;
  priority?: 'low';
}

export function ProductMedia({
  src,
  alt,
  fit,
  artKind,
  colorHex,
  finishHex,
  size = 'md',
  lazy = true,
  priority,
}: ProductMediaProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <DeviceArt
        kind={artKind}
        colorHex={colorHex}
        finishHex={finishHex}
        size={size}
      />
    );
  }

  return (
    <div className={`bm-media-frame bm-media-${size}`}>
      <img
        src={src}
        alt={alt}
        className={`bm-media-img ${fit === 'contain' ? 'is-contain' : 'is-cover'}`}
        loading={lazy ? 'lazy' : undefined}
        {...(priority ? ({ fetchpriority: priority } as Record<string, string>) : {})}
        decoding="async"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
