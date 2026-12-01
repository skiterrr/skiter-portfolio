import { clients } from '../assets/clients';
import CircularCarousel from './react-bits/CircularCarousel';
import ProfileCard from './react-bits/ProfileCard';
import SplitText from './react-bits/SplitText';
import './ClientsSection.css';

const placeholderColors = ['#603a2e', '#634b36', '#2c3a31', '#584139', '#443c3a'];

function ClientsSection() {
  return (
    <section className="clients" id="clients" aria-labelledby="clients-title">
      <div className="clients__intro">
        <SplitText
          id="clients-title"
          tag="h2"
          text="Clients"
          className="hero__title"
          delay={55}
          duration={0.85}
        />
        <SplitText
          text="Creators I've made thumbnails for"
          className="hero__subtitle"
          delay={22}
          duration={0.9}
        />
      </div>

      <div className="clients__carousel">
        <CircularCarousel
          items={clients}
          preset="panorama"
          intro="rise"
          cardWidth={180}
          aspectRatio={0.75}
          speed={10}
          captions={false}
          gap={25}
          tilt={0}
          curve={1}
          perspective={1800}
          autoplay="step"
          interval={2}
          direction="left"
          momentum={1}
          snap={false}
          pauseOnHover
          focusOnClick={false}
          draggable
          parallax={0}
          stretch={0}
          fadeColor="#ff0000"
          depthFade={0.1}
          innerShade={0.4}
          cornerRadius={14}
          fitPanorama
          flatCards
          ariaLabel="Client profiles"
          renderItem={(client, index) => (
            <ProfileCard
              stacked
              name={client.title}
              title={client.subtitle}
              avatarUrl={client.src}
              backdropColor={placeholderColors[index % placeholderColors.length]}
              radius={14}
              enableTilt={false}
              holo={0}
              glare={0}
              intro={false}
              showUserInfo={false}
            />
          )}
        />
      </div>
    </section>
  );
}

export { ClientsSection };
