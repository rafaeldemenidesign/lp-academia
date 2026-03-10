'use client';

import { useState, useEffect } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`header ${scrolled ? 'header--solid' : 'header--transparent'}`}>
      <div className="header-inner">
        {/* LOGO — substituir por imagem do cliente */}
        <div className="header-logo">
          {/* <img src="/images/logo.png" alt="Logo" className="header-logo-img" /> */}
          ACADEMIA
        </div>

        {/* NAV CENTER */}
        <nav className={`header-nav ${mobileOpen ? 'open' : ''}`}>
          <a href="#servicos" onClick={(e) => handleNavClick(e, 'servicos')}>Serviços</a>
          <a href="#sobre" onClick={(e) => handleNavClick(e, 'sobre')}>Sobre</a>
          <a href="#precos" onClick={(e) => handleNavClick(e, 'precos')}>Planos</a>
          <a href="#cta" onClick={(e) => handleNavClick(e, 'cta')}>Contato</a>
        </nav>

        {/* CTA RIGHT */}
        <div className="header-cta">
          <a href="#precos" className="btn btn-primary" onClick={(e) => handleNavClick(e, 'precos')}>
            Quero Começar Agora
          </a>
        </div>

        {/* MOBILE TOGGLE */}
        <button
          className="header-mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
