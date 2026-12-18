import {
  lazy,
  Suspense,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from 'react';
import type { Category } from '../data/areas';
import type { ResponsiveImage } from '../lib/images';

export interface GalleryItem {
  id: string;
  category: string;
  alt: string;
  thumb: ResponsiveImage;
  full: ResponsiveImage;
}

interface Props {
  categories: Category[];
  items: GalleryItem[];
  whatsappMessage: string;
  ctaLabel: string;
}

const ALL = 'all';
// Measured column widths: 2, 3 or 4 columns inside the container, which stops growing at 1376 px.
const THUMB_SIZES =
  '(min-width: 1376px) 311px, (min-width: 1100px) calc(23vw - 0.25rem), (min-width: 700px) calc(31vw - 0.5rem), calc(50vw - 1.5rem)';

// The lightbox and its animation library download on the first sign of intent, not with the page.
let lightboxModule: Promise<typeof import('./Lightbox')> | undefined;
const loadLightbox = () => (lightboxModule ??= import('./Lightbox'));
const Lightbox = lazy(loadLightbox);

/**
 * Filterable grid with a lightbox. Each thumbnail is a link to the full image,
 * so the gallery still works before hydration and search engines see every image.
 * Until expanded, CSS shows three rows per breakpoint; the rest stay in the HTML
 * but hidden, so their lazy images do not compete with the first paint.
 * The collapse counts DOM children, so the grid must hold only the visible items:
 * no exit animations that keep old items in the DOM.
 */
export default function Gallery({ categories, items, whatsappMessage, ctaLabel }: Props) {
  const [filter, setFilter] = useState(ALL);
  const [expanded, setExpanded] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  // Stays mounted after the first open, so the dialog can fade out.
  const [lightboxMounted, setLightboxMounted] = useState(false);
  // Items animate in only after the visitor interacts, never on the first paint.
  const [animateItems, setAnimateItems] = useState(false);
  const gridRef = useRef<HTMLUListElement>(null);

  const labels = useMemo(
    () => new Map(categories.map((category) => [category.id, category.label])),
    [categories],
  );
  const visible = useMemo(
    () => (filter === ALL ? items : items.filter((item) => item.category === filter)),
    [filter, items],
  );
  const filters = [{ id: ALL, label: 'Todos' }, ...categories].map((category) => ({
    ...category,
    count:
      category.id === ALL
        ? items.length
        : items.filter((item) => item.category === category.id).length,
  }));

  function selectFilter(id: string) {
    setFilter(id);
    setAnimateItems(true);
  }

  function expand() {
    // The button disappears, so keyboard focus moves to the first item it revealed.
    const firstHidden = Array.from(gridRef.current?.children ?? []).find(
      (item) => !(item as HTMLElement).offsetParent,
    );
    setExpanded(true);
    setAnimateItems(true);
    requestAnimationFrame(() => firstHidden?.querySelector('a')?.focus());
  }

  function openItem(event: MouseEvent, index: number) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setLightboxMounted(true);
    setOpenIndex(index);
  }

  function preloadLightbox() {
    void loadLightbox();
  }

  return (
    <div className="gallery">
      <div className="gallery__filters" role="group" aria-label="Filtrar trabalhos">
        {filters.map((category) => (
          <button
            key={category.id}
            type="button"
            className="chip"
            aria-pressed={filter === category.id}
            onClick={() => selectFilter(category.id)}
          >
            {category.label}
            <span className="chip__count">{category.count}</span>
          </button>
        ))}
      </div>

      {/* A new key per filter remounts the grid, so the new items animate in together. */}
      <ul
        ref={gridRef}
        key={filter}
        onPointerOver={preloadLightbox}
        onFocus={preloadLightbox}
        className={['gallery__grid', expanded && 'is-expanded', animateItems && 'is-animated']
          .filter(Boolean)
          .join(' ')}
      >
        {visible.map((item, index) => (
          <li key={item.id} className="gallery__item" style={{ '--i': index } as CSSProperties}>
            <a
              className="gallery__link"
              href={item.full.src}
              onClick={(event) => openItem(event, index)}
            >
              <img
                // Browsers pick from srcSet. The src matches the link and the structured data,
                // so search engines index one full-size file per work.
                src={item.full.src}
                srcSet={item.thumb.srcSet}
                sizes={THUMB_SIZES}
                width={item.thumb.width}
                height={item.thumb.height}
                alt={item.alt}
                // On phones the first thumbnail is the largest paint of the page.
                loading={index < 2 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : undefined}
                decoding="async"
              />
              <span className="gallery__tag">{labels.get(item.category)}</span>
            </a>
          </li>
        ))}
      </ul>

      {!expanded && (
        <button type="button" className="button gallery__more" onClick={expand}>
          Ver mais
        </button>
      )}

      {lightboxMounted && (
        <Suspense fallback={null}>
          <Lightbox
            items={visible}
            index={openIndex}
            labels={labels}
            whatsappMessage={whatsappMessage}
            ctaLabel={ctaLabel}
            onChange={setOpenIndex}
          />
        </Suspense>
      )}
    </div>
  );
}
