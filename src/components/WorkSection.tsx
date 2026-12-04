import { workCategories } from '../assets/workGalleries';
import { SiteFooter } from './SiteFooter';
import { SiteNavigation } from './SiteNavigation';
import SplitText from './react-bits/SplitText';
import TiltedCard from './react-bits/TiltedCard';
import { WorkGallery } from './WorkGallery';
import { WorkRedesigns } from './WorkRedesigns';
import './WorkSection.css';

function WorkCategoryList() {
  return (
    <ul className="work__grid work__grid--covers">
      {workCategories.map((category) => (
        <li className="work__category" key={category.slug}>
          <a className="work__cover" href={`/work/${category.slug}`} aria-label={category.title}>
            <TiltedCard
              imageSrc={category.items[0].src}
              imageSrcSet={`${category.items[0].src} 672w, ${category.cover} 1200w`}
              imageSizes="(max-width: 34rem) 90vw, (max-width: 54rem) 44vw, (max-width: 96rem) 29vw, 440px"
              altText=""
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
            >
              <h2 className="work__caption">{category.title}</h2>
            </TiltedCard>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function WorkPage({ categorySlug }: { categorySlug: string }) {
  const category = workCategories.find(({ slug }) => slug === categorySlug);

  return (
    <div className="work-page" id="work-top">
      <SiteNavigation page="work" />
      <main className="work" aria-labelledby="work-title">
        <div className="work__intro">
          {category && <a className="work__back link-lift" href="/work">← All categories</a>}
          <SplitText
            id="work-title"
            tag="h1"
            text={category?.title ?? 'My Work'}
            className={`hero__title work__title${category ? ' work__title--category' : ''}`}
            trigger="load"
            delay={category ? 20 : 55}
            duration={0.85}
          />
          {!category && (
            <SplitText
              text="Click on a cover to view the work of the selected category"
              className="hero__subtitle"
              trigger="load"
              delay={22}
              duration={0.9}
            />
          )}
        </div>
        {category ? <WorkGallery category={category} /> : (
          <>
            <WorkCategoryList />
            <WorkRedesigns />
          </>
        )}
      </main>
      <SiteFooter topId="work-top" />
    </div>
  );
}
