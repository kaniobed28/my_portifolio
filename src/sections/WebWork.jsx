import React from 'react';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import SectionHead from '../components/SectionHead';
import { webWork, services } from '../data';

export const WebWork = () => (
  <section className="section" id="websites">
    <div className="container">
      <SectionHead title="Websites and tools" text="Work for a church and a research institute." />
      <div className="site-grid">
        {webWork.map((s) => (
          <Reveal key={s.name}>
            <a className="site" href={s.href} target="_blank" rel="noopener noreferrer">
              <div className="site-thumb">
                <img src={s.image} alt="" loading="lazy" decoding="async" />
              </div>
              <h3>
                {s.name} <Icon name="arrow" size={16} />
              </h3>
              <p>{s.kind}</p>
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export const Services = () => (
  <section className="section section-tint" id="services">
    <div className="container">
      <SectionHead title="Services" text="One developer responsible for the whole job, from design to launch." />
      <div className="service-grid">
        {services.map((s) => (
          <Reveal key={s.title} className="service">
            <Icon name={s.icon} size={24} />
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
