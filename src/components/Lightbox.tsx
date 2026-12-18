import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, MotionConfig, motion, type PanInfo } from 'motion/react';
import { whatsappUrl } from '../lib/whatsapp';
import type { GalleryItem } from './Gallery';

interface Props {
  items: GalleryItem[];
  index: number | null;
  labels: Map<string, string>;
  whatsappMessage: string;
  ctaLabel: string;
  onChange: (index: number | null) => void;
}

const FULL_SIZES = '(min-width: 1000px) 75vw, 100vw';
const SWIPE_THRESHOLD = 80;

const slide = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 60 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -60 }),
};

export default function Lightbox({
  items,
  index,
  labels,
  whatsappMessage,
  ctaLabel,
  onChange,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [direction, setDirection] = useState(0);

  // Keeps the last item on screen while the dialog fades out.
  const lastItem = useRef<GalleryItem | null>(null);
  const current = index === null ? null : (items[index] ?? null);
  if (current) lastItem.current = current;
  const item = current ?? lastItem.current;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (current && !dialog.open) dialog.showModal();
    if (!current && dialog.open) dialog.close();
  }, [current]);

  // Listens on the window so the keys work wherever focus is, in every browser.
  useEffect(() => {
    if (!current) return;

    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
      }
      if (event.key === 'ArrowRight') go(1);
      if (event.key === 'ArrowLeft') go(-1);
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [current, index, items.length]);

  function close() {
    dialogRef.current?.close();
  }

  function go(step: number) {
    if (index === null) return;
    setDirection(step);
    onChange((index + step + items.length) % items.length);
  }

  function closeOnBackdrop(event: MouseEvent) {
    if (event.target === event.currentTarget) close();
  }

  function handleDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x < -SWIPE_THRESHOLD) go(1);
    if (info.offset.x > SWIPE_THRESHOLD) go(-1);
  }

  return (
    <MotionConfig reducedMotion="user">
      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Trabalho ampliado"
        onClose={() => onChange(null)}
        onClick={closeOnBackdrop}
      >
        {item && (
          <>
            <button type="button" className="lightbox__close" onClick={close} aria-label="Fechar">
              <span aria-hidden="true">×</span>
            </button>

            <div className="lightbox__stage" onClick={closeOnBackdrop}>
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.img
                  key={item.id}
                  className="lightbox__image"
                  src={item.full.src}
                  srcSet={item.full.srcSet}
                  sizes={FULL_SIZES}
                  width={item.full.width}
                  height={item.full.height}
                  alt={item.alt}
                  draggable={false}
                  custom={direction}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
                  drag={items.length > 1 ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.5}
                  onDragEnd={handleDragEnd}
                />
              </AnimatePresence>

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    className="lightbox__nav lightbox__nav--prev"
                    onClick={() => go(-1)}
                    aria-label="Trabalho anterior"
                  >
                    <span aria-hidden="true">←</span>
                  </button>
                  <button
                    type="button"
                    className="lightbox__nav lightbox__nav--next"
                    onClick={() => go(1)}
                    aria-label="Próximo trabalho"
                  >
                    <span aria-hidden="true">→</span>
                  </button>
                </>
              )}
            </div>

            <div className="lightbox__bar">
              <p className="lightbox__caption">
                <span className="lightbox__category">{labels.get(item.category)}</span>
                {item.alt}
              </p>
              {index !== null && (
                <span className="lightbox__counter">
                  {index + 1} / {items.length}
                </span>
              )}
              <a
                className="button button--primary button--small"
                href={whatsappUrl(`${whatsappMessage} Referência: ${item.alt}`)}
                target="_blank"
                rel="noopener"
              >
                {ctaLabel}
              </a>
            </div>
          </>
        )}
      </dialog>
    </MotionConfig>
  );
}
