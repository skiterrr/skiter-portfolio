// Adapted from https://beui.dev/components/motion/shared-layout-bg
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Children, type ReactNode, useId, useState } from 'react';

function SharedLayoutBackground({ children }: { children: ReactNode }) {
  const layoutId = useId();
  const reducedMotion = useReducedMotion();
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [focusedItem, setFocusedItem] = useState<number | null>(null);
  const activeItem = hoveredItem ?? focusedItem;

  return (
    <motion.ul className="nav-links" onHoverEnd={() => setHoveredItem(null)}>
      {Children.map(children, (child, index) => (
        <motion.li
          className="nav-links__item"
          onHoverStart={() => setHoveredItem(index)}
          onFocus={() => setFocusedItem(index)}
          onBlur={() => setFocusedItem(null)}
        >
          <AnimatePresence initial={false}>
            {activeItem === index && (
              <motion.span
                aria-hidden="true"
                className="nav-links__pill"
                layoutId={layoutId}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={reducedMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 360, damping: 32, mass: 0.6 }}
              />
            )}
          </AnimatePresence>
          {child}
        </motion.li>
      ))}
    </motion.ul>
  );
}

export { SharedLayoutBackground };
