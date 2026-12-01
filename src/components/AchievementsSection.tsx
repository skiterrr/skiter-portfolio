import { useId } from 'react';
import pxlarizedAvatar from '../assets/clients/Pxlarized 500k @pxlarized1529.jpg';
import polloAvatar from '../assets/pollo-avatar.png';
import GlassSurface from './react-bits/GlassSurface';
import SplitText from './react-bits/SplitText';
import './AchievementsSection.css';

const metrics = [
  { value: '200M+', label: 'Total views generated' },
  { value: '3,000+', label: 'Thumbnails created' },
  { value: '6+', label: 'Years of experience' },
  { value: '200+', label: 'Clients' },
];

const channels = [
  { name: 'Pxlarized', avatar: pxlarizedAvatar, start: 10, end: 500 },
  { name: 'Pollo', avatar: polloAvatar, start: 2, end: 190 },
];

function GrowthChart({ name, avatar, start, end }: (typeof channels)[number]) {
  const fillId = useId();
  const baseline = 140;
  const endY = 14;
  const startY = baseline - (baseline - endY) * (start / end);

  return (
    <GlassSurface className="achievements__glass" width="100%" height="100%" borderRadius={26} backgroundOpacity={0.14} displace={0.5}>
      <figure className="achievements__channel">
        <figcaption className="achievements__channel-info">
          <img className="achievements__avatar" src={avatar} alt="" width={64} height={64} loading="lazy" />
          <h3>{name}</h3>
        </figcaption>
        <p className="achievements__growth">
          <strong>{start}K</strong> <span className="achievements__arrow" aria-label="to">→</span> <strong>{end}K</strong>
          <span className="achievements__subscriber-label">Subscribers</span>
        </p>
        <svg className="achievements__chart" viewBox="0 0 440 150" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={fillId} x1="0" x2="0" y1="0" y2="1" gradientUnits="objectBoundingBox">
              <stop stopColor="#f58b49" stopOpacity="0.32" />
              <stop offset="1" stopColor="#f58b49" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path d={`M8 ${startY} L432 ${endY} V${baseline} H8 Z`} fill={`url(#${fillId})`} />
          <path d={`M8 ${baseline} H432`} stroke="currentColor" opacity="0.18" />
          <path d={`M8 ${startY} L432 ${endY}`} fill="none" stroke="#ff9b5c" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="8" cy={startY} r="4" fill="#ffbc8e" />
          <circle cx="432" cy={endY} r="4" fill="#ffbc8e" />
        </svg>
      </figure>
    </GlassSurface>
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
            <li key={label}>
              <GlassSurface className="achievements__glass" width="100%" height="100%" borderRadius={24} backgroundOpacity={0.14} displace={0.5}>
                <div className="achievements__metric">
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              </GlassSurface>
            </li>
          ))}
        </ul>
        <div className="achievements__charts">
          {channels.map(channel => <GrowthChart key={channel.name} {...channel} />)}
        </div>
      </div>
    </section>
  );
}

export { AchievementsSection };
