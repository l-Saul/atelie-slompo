import { useEffect, useState } from 'react';
import type { ResponsiveImage } from './images';

export interface RotatingPhoto extends ResponsiveImage {
  id: string;
  alt: string;
}

/** Photos that can fill one slot. `key` identifies the slot between visits (e.g. the area slug). */
export interface PhotoPool {
  key: string;
  photos: RotatingPhoto[];
}

/**
 * Picks one photo per pool after mount, so it changes on every visit of a static page.
 * Once the page is loaded and idle, the next visit's photos are picked, downloaded and
 * stored, so from the second visit on they come straight from the HTTP cache.
 * Returns null until mounted: the server renders empty frames of the final size.
 */
export function useRotatingPhotos(
  pools: PhotoPool[],
  storageKey: string,
  sizes: string,
): RotatingPhoto[] | null {
  const [picks, setPicks] = useState<RotatingPhoto[] | null>(null);

  useEffect(() => {
    const stored = takeStoredPicks(storageKey, pools);
    const current = pools.map((pool) => stored.get(pool.key) ?? randomItem(pool.photos));
    setPicks(current);

    return whenIdleAfterLoad(() => prepareNextVisit(storageKey, pools, current, sizes));
  }, [pools, storageKey, sizes]);

  return picks;
}

function randomItem<T>(items: T[], avoid?: T): T {
  const pool = items.length > 1 && avoid ? items.filter((item) => item !== avoid) : items;
  return pool[Math.floor(Math.random() * pool.length)];
}

function readStore(storageKey: string): Record<string, string> {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) ?? '{}');
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}

function writeStore(storageKey: string, value: Record<string, string>) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(value));
  } catch {
    // Storage can be unavailable (private mode); the next visit just picks at random.
  }
}

/** Returns the stored picks for these pools and removes them, so each is shown once. */
function takeStoredPicks(storageKey: string, pools: PhotoPool[]): Map<string, RotatingPhoto> {
  const store = readStore(storageKey);
  const picks = new Map<string, RotatingPhoto>();

  for (const pool of pools) {
    const photo = pool.photos.find((candidate) => candidate.id === store[pool.key]);
    if (photo) picks.set(pool.key, photo);
    delete store[pool.key];
  }

  writeStore(storageKey, store);
  return picks;
}

function prepareNextVisit(
  storageKey: string,
  pools: PhotoPool[],
  current: RotatingPhoto[],
  sizes: string,
) {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return;

  const store = readStore(storageKey);
  pools.forEach((pool, index) => {
    const next = randomItem(pool.photos, current[index]);
    const img = new Image();
    img.sizes = sizes;
    img.srcset = next.srcSet;
    img.src = next.src;
    store[pool.key] = next.id;
  });
  writeStore(storageKey, store);
}

/** Runs `task` after the load event, when the browser is idle. Returns a cleanup. */
function whenIdleAfterLoad(task: () => void): () => void {
  let handle: number | undefined;
  const hasIdleCallback = 'requestIdleCallback' in window;

  const schedule = () => {
    handle = hasIdleCallback
      ? window.requestIdleCallback(task, { timeout: 4000 })
      : window.setTimeout(task, 2000);
  };

  if (document.readyState === 'complete') schedule();
  else window.addEventListener('load', schedule, { once: true });

  return () => {
    window.removeEventListener('load', schedule);
    if (handle === undefined) return;
    if (hasIdleCallback) window.cancelIdleCallback(handle);
    else window.clearTimeout(handle);
  };
}
