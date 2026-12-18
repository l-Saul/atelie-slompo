import { areaPath, type Area } from '../data/areas';
import { worksByArea } from '../data/works';
import { THUMB_QUALITY, THUMB_WIDTHS, toResponsiveImage } from './images';
import type { PhotoPool } from './photo-rotation';

/** Area link with the pool of photos that can represent it. Serializable for React islands. */
export interface AreaCard extends PhotoPool {
  name: string;
  summary: string;
  href: string;
}

/** Builds cards from the works marked `featured`, using the gallery thumbnail files. */
export async function toAreaCards(areas: Area[], widths = THUMB_WIDTHS): Promise<AreaCard[]> {
  return Promise.all(
    areas.map(async (area) => {
      const featured = worksByArea(area.slug).filter((work) => work.featured);
      if (featured.length === 0) {
        throw new Error(`Area ${area.slug} needs at least one work with "featured": true`);
      }

      return {
        key: area.slug,
        name: area.name,
        summary: area.summary,
        href: areaPath(area),
        photos: await Promise.all(
          featured.map(async (work) => ({
            id: work.id,
            alt: work.alt,
            ...(await toResponsiveImage(work.image, widths, THUMB_QUALITY)),
          })),
        ),
      };
    }),
  );
}
