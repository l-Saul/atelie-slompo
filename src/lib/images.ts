import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

/** Serializable image data for React islands, which cannot use Astro's <Image>. */
export interface ResponsiveImage {
  src: string;
  srcSet: string;
  width: number;
  height: number;
}

/** Gallery thumbnail settings. Other thumbnails reuse them so pages share the cached files. */
export const THUMB_WIDTHS = [240, 360, 540];
export const THUMB_QUALITY = 70;

export async function toResponsiveImage(
  source: ImageMetadata,
  widths: number[],
  quality?: number,
): Promise<ResponsiveImage> {
  const usableWidths = widths.filter((width) => width <= source.width);
  const result = await getImage({
    src: source,
    widths: usableWidths.length > 0 ? usableWidths : [source.width],
    format: 'webp',
    quality,
  });

  return {
    src: result.src,
    srcSet: result.srcSet.attribute,
    width: source.width,
    height: source.height,
  };
}

/** 1200x630 JPEG for link previews in WhatsApp, Instagram and search results. */
export async function toSocialImage(source: ImageMetadata, site: URL): Promise<string> {
  const result = await getImage({ src: source, width: 1200, height: 630, format: 'jpg' });
  return new URL(result.src, site).href;
}
