import React from 'react';
import { contact, clients, facts } from '../data';
import Icon from '../components/Icon';

const Hero = () => (
  <section className="hero" id="top">
    <div className="container">
      <div className="hero-grid">
        <div>
          <p className="status">
            <span className="status-dot" /> Available for freelance and full-time work
          </p>
          <h1>Obed Kani builds mobile apps, websites and the systems behind them.</h1>
          <p className="lead">
            Full-stack software engineer. I take products from first screen to production: app, API,
            database, payments and deployment, for users in Ghana and France.
          </p>
          <div className="actions">
            <a className="btn btn-primary" href="#contact">
              Start a project
            </a>
            <a className="btn btn-secondary" href="#work">
              View my work
            </a>
          </div>
        </div>

        <dl className="facts">
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
          <div>
            <dt>Profiles</dt>
            <dd className="fact-links">
              <a href={contact.github} target="_blank" rel="noopener noreferrer">
                <Icon name="github" size={18} /> GitHub
              </a>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                <Icon name="linkedin" size={18} /> LinkedIn
              </a>
            </dd>
          </div>
        </dl>
      </div>

      <div className="clients">
        <p>Clients</p>
        <ul>
          {clients.map((c) => (
            <li key={c.name}>
              <img src={c.logo} alt="" />
              {c.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Hero;
