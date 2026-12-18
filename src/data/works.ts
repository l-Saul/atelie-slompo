import type { ImageMetadata } from 'astro';
import { areas, type AreaSlug } from './areas';
import entries from './works.json';

export interface Work {
  id: string;
  path: string;
  area: AreaSlug;
  category: string;
  alt: string;
  /** Eligible for the random collage on the home page. */
  featured: boolean;
  image: ImageMetadata;
}

const images = import.meta.glob<ImageMetadata>('../assets/works/**/*.jpg', {
  eager: true,
  import: 'default',
});

export const works: Work[] = entries.map((entry) => {
  const image = images[`../assets/works/${entry.image}`];
  if (!image) throw new Error(`Missing work image: src/assets/works/${entry.image}`);

  // A typo would hide the work from every page without any error.
  const area = areas.find((candidate) => candidate.slug === entry.area);
  if (!area) throw new Error(`Unknown area "${entry.area}" in works.json (${entry.image})`);
  if (!area.categories.some((category) => category.id === entry.category)) {
    throw new Error(
      `Unknown category "${entry.category}" for ${entry.area} in works.json (${entry.image})`,
    );
  }

  return {
    id: entry.image.replace(/\.jpg$/, '').replace('/', '-'),
    path: entry.image,
    area: area.slug,
    category: entry.category,
    alt: entry.alt,
    featured: entry.featured,
    image,
  };
});

export function worksByArea(area: AreaSlug): Work[] {
  return works.filter((work) => work.area === area);
}

/** works.json lists works in the order they were added, so the newest is the area's last entry. */
export function newestWork(area: AreaSlug): Work {
  const areaWorks = worksByArea(area);
  if (areaWorks.length === 0) throw new Error(`No works for area ${area}`);
  return areaWorks[areaWorks.length - 1];
}

export function findWork(path: string): Work {
  const work = works.find((candidate) => candidate.path === path);
  if (!work) throw new Error(`Unknown work: ${path}`);
  return work;
}
