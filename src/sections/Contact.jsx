import React from 'react';
import Icon from '../components/Icon';
import { contact } from '../data';

export const Contact = () => (
  <section className="contact" id="contact">
    <div className="container contact-grid">
      <div>
        <h2>Let’s discuss your project.</h2>
        <p>
          Tell me what you want to build and I’ll reply with next steps and a quote. I’m also open to
          full-time engineering roles.
        </p>
        <a className="btn btn-invert" href={`mailto:${contact.email}`}>
          <Icon name="mail" size={18} /> Email me
        </a>
      </div>
      <ul className="contact-list">
        <li>
          <span>Email</span>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </li>
        <li>
          <span>Phone</span>
          <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
        </li>
        <li>
          <span>WhatsApp</span>
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
            Send a message
          </a>
        </li>
        <li>
          <span>LinkedIn</span>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
            kani-obed
          </a>
        </li>
        <li>
          <span>GitHub</span>
          <a href={contact.github} target="_blank" rel="noopener noreferrer">
            kaniobed28
          </a>
        </li>
      </ul>
    </div>
  </section>
);

export const Footer = () => (
  <footer className="footer">
    <div className="container footer-inner">
      <span>© {new Date().getFullYear()} Obed Kani</span>
      <a href="#top">Back to top</a>
    </div>
  </footer>
);
