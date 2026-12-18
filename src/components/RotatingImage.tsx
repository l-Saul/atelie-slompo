import { useState } from 'react';
import type { RotatingPhoto } from '../lib/photo-rotation';

interface Props {
  photo: RotatingPhoto;
  sizes: string;
  priority?: boolean;
}

/** Photo that fades in once loaded, inside a frame that already has its final size. */
export default function RotatingImage({ photo, sizes, priority = false }: Props) {
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      className={loaded ? 'rotating-photo is-loaded' : 'rotating-photo'}
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      onLoad={() => setLoaded(true)}
      ref={(img) => {
        if (img?.complete && img.naturalWidth > 0) setLoaded(true);
      }}
    />
  );
}

/** Shown before hydration only when JavaScript is off. */
export function NoScriptPhoto({ photo }: { photo: RotatingPhoto }) {
  return (
    <noscript>
      <img src={photo.src} alt={photo.alt} />
    </noscript>
  );
}
