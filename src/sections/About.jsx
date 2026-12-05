import React from 'react';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import SectionHead from '../components/SectionHead';
import { achievements, archive, skills } from '../data';

const About = () => (
  <section className="section" id="about">
    <div className="container">
      <SectionHead title="About" />

      <div className="split">
        <h3>Background</h3>
        <Reveal className="prose">
          <p>
            I like owning a product end to end: the app people use, the API behind it, the data model
            and the deployment. My projects range from ride-hailing dispatch and multi-vendor
            payments to maps and in-app voice calling.
          </p>
          <p>Away from the keyboard I play keys and drums.</p>
        </Reveal>
      </div>

      <div className="split">
        <h3>Technologies</h3>
        <Reveal className="skills">
          {skills.map((g) => (
            <div key={g.group}>
              <h4>{g.group}</h4>
              <p>{g.items}</p>
            </div>
          ))}
        </Reveal>
      </div>

      <div className="split">
        <h3>Leadership and awards</h3>
        <Reveal as="ul" className="rows">
          {achievements.map((a) => (
            <li key={a.title} className="row">
              <span className="row-lead">{a.year}</span>
              <span>
                <strong>{a.title}</strong>
                <small>{a.text}</small>
              </span>
            </li>
          ))}
        </Reveal>
      </div>

      <div className="split">
        <h3>Earlier projects</h3>
        <Reveal as="ul" className="rows">
          {archive.map((a) => (
            <li key={a.name}>
              <a className="row row-link" href={a.href} target="_blank" rel="noopener noreferrer">
                <strong>{a.name}</strong>
                <small>
                  {a.kind} · {a.stack}
                </small>
                <Icon name="arrow" size={15} />
              </a>
            </li>
          ))}
        </Reveal>
      </div>
    </div>
  </section>
);

export default About;
