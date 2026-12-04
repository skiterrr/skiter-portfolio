import { motion, useReducedMotion } from 'motion/react';
import aleksaBefore from '../assets/redesigns/aleksa-before.webp';
import aleksaBeforePreview from '../assets/redesigns/aleksa-before-preview.webp';
import aleksaAfter from '../assets/redesigns/aleksa-after.webp';
import aleksaAfterPreview from '../assets/redesigns/aleksa-after-preview.webp';
import gtaBefore from '../assets/redesigns/gta6-before.webp';
import gtaBeforePreview from '../assets/redesigns/gta6-before-preview.webp';
import patrikBefore from '../assets/redesigns/patrik-before.webp';
import patrikBeforePreview from '../assets/redesigns/patrik-before-preview.webp';
import dokleBefore from '../assets/redesigns/dokle-before.webp';
import dokleBeforePreview from '../assets/redesigns/dokle-before-preview.webp';
import { struThumbnails } from '../assets/struThumbnails';
import { BeforeAfterSlider } from './motion/BeforeAfterSlider';
import SplitText from './react-bits/SplitText';

interface ComparisonImage {
  src: string;
  fullSrc: string;
  fullWidth: number;
}

const redesigns = [
  {
    title: 'Aleksa',
    before: { src: aleksaBeforePreview, fullSrc: aleksaBefore, fullWidth: 1280 },
    after: { src: aleksaAfterPreview, fullSrc: aleksaAfter, fullWidth: 1280 },
  },
  {
    title: 'Stru Extra — GTA 6',
    before: { src: gtaBeforePreview, fullSrc: gtaBefore, fullWidth: 1280 },
    after: { ...struThumbnails.redesign, fullWidth: 1920 },
  },
  {
    title: 'Stru Extra — Patrik',
    before: { src: patrikBeforePreview, fullSrc: patrikBefore, fullWidth: 1280 },
    after: { ...struThumbnails.patrik, fullWidth: 1920 },
  },
  {
    title: 'Stru Extra — Dokle',
    before: { src: dokleBeforePreview, fullSrc: dokleBefore, fullWidth: 1280 },
    after: { ...struThumbnails.dokle, fullWidth: 1920 },
  },
];

function RedesignImage({ image, alt }: { image: ComparisonImage; alt: string }) {
  return (
    <img
      className="work__redesign-image"
      src={image.src}
      srcSet={`${image.src} 640w, ${image.fullSrc} ${image.fullWidth}w`}
      sizes="(max-width: 34rem) 90vw, (max-width: 96rem) 44vw, 672px"
      alt={alt}
      width="640"
      height="360"
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );
}

export function WorkRedesigns() {
  const reducedMotion = useReducedMotion();
  const animateCards = !reducedMotion && typeof IntersectionObserver !== 'undefined';

  return (
    <section className="work__redesigns" aria-labelledby="redesigns-title">
      <SplitText
        id="redesigns-title"
        tag="h2"
        text="Thumbnail Redesigns"
        className="hero__title work__redesigns-title"
        delay={45}
        duration={0.85}
      />
      <ul className="work__grid work__grid--redesigns">
        {redesigns.map(({ title, before, after }, index) => (
          <motion.li
            key={title}
            initial={animateCards ? { opacity: 0, y: 12 } : false}
            whileInView={animateCards ? { opacity: 1, y: 0 } : undefined}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: 'easeOut', delay: (index % 2) * 0.055 }}
          >
            <BeforeAfterSlider
              className="work__redesign-slider"
              labels={{ label: `${title} before and after comparison` }}
              before={<RedesignImage image={before} alt={`${title} original thumbnail`} />}
              after={<RedesignImage image={after} alt={`${title} redesigned thumbnail`} />}
            />
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
