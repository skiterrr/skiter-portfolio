import { useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { WorkCategory, WorkThumbnail } from '../assets/workGalleries';
import CircularCarousel, { type CircularCarouselControls } from './react-bits/CircularCarousel';
import './WorkGallery.css';

interface PopupProps {
  title: string;
  closeLabel: string;
  enlarged?: boolean;
  onClose: () => void;
  onKeyDown?: (event: KeyboardEvent<HTMLDialogElement>) => void;
  children: ReactNode;
}

function Popup({ title, closeLabel, enlarged = false, onClose, onKeyDown, children }: PopupProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousFocus = document.activeElement;
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      dialog.close();
      if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
    };
  }, []);

  const transition = { duration: reducedMotion ? 0 : 0.22, ease: 'easeOut' as const };

  return (
    <dialog
      ref={dialogRef}
      className={enlarged ? 'work-dialog work-dialog--enlarged' : 'work-dialog'}
      aria-label={title}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onCancel={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }}
      onKeyDown={onKeyDown}
    >
      <motion.div
        className="work-dialog__scrim"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={transition}
      />
      <motion.div
        className="work-dialog__panel"
        initial={reducedMotion ? false : { transform: 'translate3d(0, 10px, 0) scale(0.96)' }}
        animate={{ transform: 'translate3d(0, 0, 0) scale(1)' }}
        exit={reducedMotion ? undefined : { transform: 'translate3d(0, 10px, 0) scale(0.96)' }}
        transition={transition}
      >
        {children}
        <button ref={closeRef} className="work-dialog__button work-dialog__close" type="button" aria-label={closeLabel} onClick={onClose}>
          <span aria-hidden="true">×</span>
        </button>
      </motion.div>
    </dialog>
  );
}

function WorkGallery({ category, onClose }: { category: WorkCategory; onClose: () => void }) {
  const carouselRef = useRef<CircularCarouselControls>(null);
  const [zoomed, setZoomed] = useState<WorkThumbnail | null>(null);
  const move = (direction: number) => carouselRef.current?.stepBy(direction);

  return (
    <>
      <Popup
        title={category.title}
        closeLabel="Close gallery"
        onClose={onClose}
        onKeyDown={(event) => {
          if (event.defaultPrevented || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }}
      >
        <h2 className="work-dialog__title">{category.title}</h2>
        <div className="work-dialog__stage">
          <CircularCarousel
            ref={carouselRef}
            items={category.items}
            preset="cylinder"
            intro="none"
            cardWidth={540}
            aspectRatio={16 / 9}
            autoplay="off"
            perspective={1800}
            tilt={0}
            fadeColor="#411f0f"
            cornerRadius={14}
            flatCards
            threeCardView
            depthFade={0}
            stretch={0}
            parallax={0}
            momentum={0.2}
            focusOnClick={false}
            ariaLabel={`${category.title} carousel`}
            onItemClick={(_item, index) => setZoomed(category.items[index])}
          />
          <button className="work-dialog__button work-dialog__previous" type="button" aria-label="Previous thumbnail" onClick={() => move(-1)}>
            <span aria-hidden="true">←</span>
          </button>
          <button className="work-dialog__button work-dialog__next" type="button" aria-label="Next thumbnail" onClick={() => move(1)}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </Popup>
      <AnimatePresence>
        {zoomed && (
          <Popup key="thumbnail" title={zoomed.title} closeLabel="Close enlarged thumbnail" enlarged onClose={() => setZoomed(null)}>
            <div className="work-dialog__image">
              <img className="work-dialog__enlarged" src={zoomed.src} alt="" />
              <img className="work-dialog__enlarged" src={zoomed.fullSrc} alt={zoomed.title} decoding="async" />
            </div>
          </Popup>
        )}
      </AnimatePresence>
    </>
  );
}

export { WorkGallery };
