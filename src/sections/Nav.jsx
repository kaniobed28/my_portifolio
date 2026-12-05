import React, { useEffect, useState } from 'react';
import Icon from '../components/Icon';
import { contact } from '../data';

const links = [
  { href: '#work', label: 'Work' },
  { href: '#websites', label: 'Websites' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
];

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="brand" aria-label="Obed Kani — home">
          <span className="brand-name">Obed Kani</span>
        </a>

        <nav className="nav-links" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <a className="btn btn-primary btn-sm nav-cta" href="#contact">
          Contact me
        </a>

        <button
          className="nav-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} size={24} />
        </button>
      </div>

      {open && (
        <div className="nav-sheet" onClick={() => setOpen(false)}>
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a className="btn btn-primary" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" /> Chat on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
};

export default Nav;
