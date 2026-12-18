import { useMemo, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { MotionConfig } from 'motion/react';
import type { Category } from '../data/areas';
import type { ResponsiveImage } from '../lib/images';
import Lightbox from './Lightbox';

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
const THUMB_SIZES = '(min-width: 1100px) 25vw, (min-width: 700px) 33vw, 50vw';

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
    setOpenIndex(index);
  }

  return (
    <MotionConfig reducedMotion="user">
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
                  src={item.thumb.src}
                  srcSet={item.thumb.srcSet}
                  sizes={THUMB_SIZES}
                  width={item.thumb.width}
                  height={item.thumb.height}
                  alt={item.alt}
                  loading="lazy"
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

        <Lightbox
          items={visible}
          index={openIndex}
          labels={labels}
          whatsappMessage={whatsappMessage}
          ctaLabel={ctaLabel}
          onChange={setOpenIndex}
        />
      </div>
    </MotionConfig>
  );
}
