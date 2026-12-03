'use client';

import { assetPath } from './asset-path';
import { useRef, useState } from 'react';

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef(null);

  function handleEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      toggle.current.focus();
    }
  }

  function closeMenu(event) {
    if (!menuOpen) return;

    setMenuOpen(false);
    const destination = event.currentTarget.hash.slice(1);
    document.getElementById(destination)?.focus({ preventScroll: true });
  }

  return (
    <header className="site-header" onKeyDown={handleEscape}>
      <a className="brand" href="#top" aria-label="Classic Mouldings home">
        <img src={assetPath('logo.webp')} width="332" height="130" alt="Classic Mouldings" />
      </a>
      <button
        ref={toggle}
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="site-nav"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? 'Close' : 'Menu'} <span className="menu-icon" aria-hidden="true" />
      </button>
      <nav id="site-nav" className="site-nav" aria-label="Main navigation" data-open={menuOpen}>
        <a href="#collection" onClick={closeMenu}>Products</a>
        <a href="https://classic-mouldings.com/our-services/">Services</a>
        <a href="#projects" onClick={closeMenu}>Projects</a>
        <a href="#showrooms" onClick={closeMenu}>Showrooms</a>
        <a className="mobile-contact" href="#contact" onClick={closeMenu}>Talk to us</a>
      </nav>
      <a className="button button-dark header-action" href="#contact">Talk to us</a>
    </header>
  );
}
