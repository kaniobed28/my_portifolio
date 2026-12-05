import React from 'react';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import SectionHead from '../components/SectionHead';
import { products } from '../data';

const Project = ({ p }) => {
  const [primary, ...rest] = p.links;
  return (
    <Reveal as="article" className="project" id={p.id}>
      <a
        className={`shot ${p.mobileOnly ? 'shot-mobile' : ''}`}
        href={primary.href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden
      >
        <img src={p.image} alt="" loading="lazy" decoding="async" />
      </a>

      <div className="project-body">
        <p className="kicker">
          {p.kind} · {p.platforms.join(', ')}
        </p>
        <h3>{p.name}</h3>
        <p className="project-pitch">{p.pitch}</p>
        <ul className="highlights">
          {p.highlights.map((h) => (
            <li key={h}>
              <Icon name="check" size={16} />
              {h}
            </li>
          ))}
        </ul>
        <p className="stack">{p.stack.join(' · ')}</p>
        <div className="links">
          {[primary, ...rest].map((l) => (
            <a key={l.href} className="link" href={l.href} target="_blank" rel="noopener noreferrer">
              {l.label} <Icon name="arrow" size={15} />
            </a>
          ))}
        </div>
      </div>
    </Reveal>
  );
};

const Work = () => (
  <section className="section section-tint" id="work">
    <div className="container">
      <SectionHead title="Selected work" text="Products I designed and built end to end. Each one is online and open to try." />
      <div className="projects">
        {products.map((p) => (
          <Project key={p.id} p={p} />
        ))}
      </div>
    </div>
  </section>
);

export default Work;
