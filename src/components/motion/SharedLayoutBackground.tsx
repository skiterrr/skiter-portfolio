// Adapted from https://beui.dev/components/motion/shared-layout-bg
import { motion, useReducedMotion } from 'motion/react';
import { Children, type ReactNode, useLayoutEffect, useRef, useState } from 'react';

function SharedLayoutBackground({ children }: { children: ReactNode }) {
  const items = useRef<Array<HTMLLIElement | null>>([]);
  const reducedMotion = useReducedMotion();
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [focusedItem, setFocusedItem] = useState<number | null>(null);
  const activeItem = hoveredItem ?? focusedItem;
  const [pill, setPill] = useState<{ x: number; y: number; width: number; height: number }>();

  useLayoutEffect(() => {
    const item = activeItem === null ? null : items.current[activeItem];
    if (!item) return;

    const measure = () => setPill({
      x: item.offsetLeft,
      y: item.offsetTop + 3,
      width: item.offsetWidth,
      height: item.offsetHeight - 6,
    });
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    items.current.forEach((link) => { if (link) observer.observe(link); });
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [activeItem]);

  return (
    <motion.div className="nav-links-container" onHoverEnd={() => setHoveredItem(null)}>
      {pill && (
        <motion.span
          aria-hidden="true"
          className="nav-links__pill"
          initial={false}
          animate={{ ...pill, opacity: activeItem === null ? 0 : 1 }}
          transition={reducedMotion
            ? { duration: 0 }
            : { type: 'spring', stiffness: 380, damping: 34, mass: 0.6, opacity: { duration: 0.14 } }}
        />
      )}
      <ul className="nav-links">
        {Children.map(children, (child, index) => (
          <motion.li
            ref={(element) => { items.current[index] = element; }}
            className="nav-links__item"
            onHoverStart={() => setHoveredItem(index)}
            onFocus={() => setFocusedItem(index)}
            onBlur={() => setFocusedItem(null)}
          >
            {child}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

export { SharedLayoutBackground };
