import { useId } from 'react';
import { polloClient, pxlarizedClient } from '../assets/clients';
import SplitText from './react-bits/SplitText';
import './AchievementsSection.css';

const metrics = [
  { value: '200M+', label: 'Total views generated' },
  { value: '3,000+', label: 'Thumbnails created' },
  { value: '6+', label: 'Years of experience' },
  { value: '200+', label: 'Clients' },
];

const channels = [
  { client: pxlarizedClient, start: 10, end: 500 },
  { client: polloClient, start: 2, end: 190 },
];

function GrowthChart({ client, start, end }: (typeof channels)[number]) {
  const fillId = useId();
  const baseline = 140;
  const endY = 14;
  const startY = baseline - (baseline - endY) * (start / end);
  // The curve connects the two known totals without adding intermediate observations.
  const curve = `M8 ${startY} C 240 ${startY}, 305 92, 432 ${endY}`;

  return (
    <figure className="achievements__channel achievements__card">
      <figcaption className="achievements__channel-info">
        <img className="achievements__avatar" src={client.src} alt="" width={64} height={64} loading="lazy" />
        <h3>{client.title}</h3>
      </figcaption>
      <p className="achievements__growth">
        <strong>{start}K</strong> <span className="achievements__arrow" aria-label="to">→</span> <strong>{end}K</strong>
        <span className="achievements__subscriber-label">Subscribers</span>
      </p>
      <svg className="achievements__chart" viewBox="0 0 440 150" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={fillId} x1="0" x2="0" y1="0" y2="1" gradientUnits="objectBoundingBox">
            <stop stopColor="#f58b49" stopOpacity="0.22" />
            <stop offset="1" stopColor="#f58b49" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d={`${curve} V${baseline} H8 Z`} fill={`url(#${fillId})`} />
        <path d={`M8 ${baseline} H432`} stroke="currentColor" opacity="0.12" />
        <path d={curve} fill="none" stroke="#ff9b5c" strokeWidth="2" strokeLinecap="round" />
        <circle cx="8" cy={startY} r="4" fill="#ffbc8e" />
        <circle cx="432" cy={endY} r="4" fill="#ffbc8e" />
      </svg>
    </figure>
  );
}

function AchievementsSection() {
  return (
    <section className="achievements" id="achievements" aria-labelledby="achievements-title">
      <div className="achievements__intro">
        <SplitText id="achievements-title" tag="h2" text="Achievements" className="hero__title achievements__title" delay={45} duration={0.85} />
        <SplitText text="The results behind the thumbnails" className="hero__subtitle" delay={22} duration={0.9} />
      </div>
      <div className="achievements__content">
        <ul className="achievements__metrics">
          {metrics.map(({ value, label }) => (
            <li className="achievements__metric achievements__card" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </li>
          ))}
        </ul>
        <div className="achievements__charts">
          {channels.map(channel => <GrowthChart key={channel.client.title} {...channel} />)}
        </div>
      </div>
    </section>
  );
}

export { AchievementsSection };
