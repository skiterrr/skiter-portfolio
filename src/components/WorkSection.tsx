import { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { workCategories, type WorkCategory } from '../assets/workGalleries';
import SplitText from './react-bits/SplitText';
import TiltedCard from './react-bits/TiltedCard';
import { WorkGallery } from './WorkGallery';
import './WorkSection.css';

function WorkSection() {
  const gridRef = useRef<HTMLUListElement>(null);
  const [entered, setEntered] = useState(false);
  const [openCategory, setOpenCategory] = useState<WorkCategory | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setEntered(true);
      observer.disconnect();
    });
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <div className="work__intro">
        <SplitText id="work-title" tag="h2" text="My Work" className="hero__title work__title" delay={55} duration={0.85} />
        <SplitText
          text="Click on a cover to view the work of the selected category"
          className="hero__subtitle"
          delay={22}
          duration={0.9}
        />
      </div>
      <ul className="work__grid" ref={gridRef} data-entered={entered ? '' : undefined}>
        {workCategories.map((category) => (
          <li className="work__category" key={category.title}>
            <TiltedCard
              imageSrc={category.cover}
              altText=""
              captionText={category.title}
              containerWidth="100%"
              containerHeight="100%"
              imageWidth="100%"
              imageHeight="100%"
              rotateAmplitude={5}
              smoothness={1}
              scaleOnHover={1.02}
              glare={0.3}
              glareColor="#ff0000"
              parallax={0.6}
              radius={14}
              flipOnClick={false}
              showTooltip={false}
              intro={false}
              onClick={() => setOpenCategory(category)}
            >
              <h3 className="work__caption">{category.title}</h3>
            </TiltedCard>
          </li>
        ))}
      </ul>
      <AnimatePresence>
        {openCategory && (
          <WorkGallery key={openCategory.title} category={openCategory} onClose={() => setOpenCategory(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

export { WorkSection };
