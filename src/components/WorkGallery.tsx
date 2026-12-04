import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react';
import type { WorkCategory, WorkThumbnail } from '../assets/workGalleries';
import './WorkGallery.css';

interface ThumbnailViewerProps {
  items: WorkThumbnail[];
  initialIndex: number;
  onClose: () => void;
}

const slideTiming = { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const };

const thumbnailTransition: Variants = {
  enter: (direction: number) => ({ x: direction * 22, opacity: 0, zIndex: 1 }),
  active: { x: 0, opacity: 1, zIndex: 1 },
  exit: (direction: number) => ({
    x: direction * -16,
    opacity: 0,
    zIndex: 0,
    transition: { ...slideTiming, zIndex: { duration: 0 } },
  }),
};

function ThumbnailViewer({ items, initialIndex, onClose }: ThumbnailViewerProps) {
  const [{ index, direction }, setSlide] = useState({ index: initialIndex, direction: 1 });
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();
  const item = items[index];
  const position = `${index + 1} / ${items.length}`;
  const move = (direction: number) => setSlide(({ index }) => ({
    index: (index + direction + items.length) % items.length,
    direction,
  }));

  useEffect(() => {
    if (items.length < 2) return;
    const neighbors = new Set([(index + 1) % items.length, (index + items.length - 1) % items.length]);
    for (const neighbor of Array.from(neighbors)) {
      const preview = new Image();
      preview.src = items[neighbor].src;
    }
  }, [index, items]);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const trigger = document.activeElement;
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      dialog.close();
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, []);

  const transition = { duration: reducedMotion ? 0 : 0.24, ease: 'easeOut' as const };

  return (
    <dialog
      ref={dialogRef}
      className="work-dialog"
      aria-label="Enlarged thumbnail"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        move(event.key === 'ArrowLeft' ? -1 : 1);
      }}
    >
      <motion.div
        aria-hidden="true"
        className="work-dialog__scrim"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={transition}
      />
      <motion.div
        className="work-dialog__panel"
        initial={reducedMotion ? false : { scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={reducedMotion ? undefined : { scale: 0.96, opacity: 0 }}
        transition={transition}
      >
        <div className="work-dialog__image" role="img" aria-label={item.title}>
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              className="work-dialog__frame"
              key={item.fullSrc}
              custom={direction}
              variants={reducedMotion ? undefined : thumbnailTransition}
              initial={reducedMotion ? false : 'enter'}
              animate={reducedMotion ? undefined : 'active'}
              exit={reducedMotion ? undefined : 'exit'}
              transition={slideTiming}
              aria-hidden="true"
            >
              <img src={item.src} alt="" />
              <img src={item.fullSrc} alt="" decoding="async" />
            </motion.div>
          </AnimatePresence>
        </div>
        <button ref={closeRef} className="work-dialog__button work-dialog__close" type="button" aria-label="Close enlarged thumbnail" onClick={onClose}>
          <span aria-hidden="true">×</span>
        </button>
        <div className="work-dialog__controls">
          <button className="work-dialog__button work-dialog__previous" type="button" aria-label="Previous thumbnail" onClick={() => move(-1)}>
            <span aria-hidden="true">←</span>
          </button>
          <span className="work-dialog__position" role="status" aria-label={`${item.title}, ${index + 1} of ${items.length}`}>{position}</span>
          <button className="work-dialog__button work-dialog__next" type="button" aria-label="Next thumbnail" onClick={() => move(1)}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </motion.div>
    </dialog>
  );
}

export function WorkGallery({ category }: { category: WorkCategory }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <>
      <ul className="work__grid" aria-label={`${category.title} gallery`}>
        {category.items.map((item, index) => (
          <li key={item.fullSrc}>
            <button
              className="work-thumbnail"
              type="button"
              aria-haspopup="dialog"
              aria-label={`Enlarge ${item.title}, ${index + 1} of ${category.items.length}`}
              onClick={() => setSelectedIndex(index)}
            >
              <img src={item.src} alt="" width="640" height="360" loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>
      <AnimatePresence>
        {selectedIndex !== null && (
          <ThumbnailViewer key="viewer" items={category.items} initialIndex={selectedIndex} onClose={() => setSelectedIndex(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
