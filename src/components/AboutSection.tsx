import SplitText from './react-bits/SplitText';
import './AboutSection.css';

function AboutSection() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <SplitText id="about-title" tag="h2" text="About" className="hero__title" delay={55} duration={0.85} />
      <div className="about__copy">
        <p>I'm <strong>Nikola, better known as Skiter</strong>, a thumbnail designer from Serbia with <strong>over 6 years of experience</strong> helping content creators stand out on YouTube.</p>
        <p>What started as a passion for design turned into a career working with some of the biggest creators in the <strong>Fortnite scene</strong>. Over the years, I've expanded my expertise beyond gaming, working with creators across various niches, including <strong>IRL content and podcasts</strong>.</p>
        <p>With <strong>over 3,000 thumbnails created</strong> and <strong>200 million views generated</strong>, I've developed a deep understanding of what makes people click. I combine creativity, visual storytelling, and an understanding of viewer psychology to create thumbnails that not only look great but also perform.</p>
        <p className="about__closing">My goal is simple: <strong>to make great content impossible to ignore.</strong></p>
      </div>
    </section>
  );
}

export { AboutSection };
