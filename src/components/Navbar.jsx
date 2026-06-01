import React, { useState, useEffect } from 'react';

const styles = {
  nav: (scrolled) => ({
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    height: 'var(--nav-height)',
    display: 'flex',
    alignItems: 'center',
    padding: '0 clamp(20px, 4vw, 48px)',
    justifyContent: 'space-between',
    background: scrolled ? 'rgba(247, 244, 239, 0.92)' : 'transparent',
    backdropFilter: scrolled ? 'blur(20px)' : 'none',
    borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
    transition: 'all 0.4s ease',
  }),
  logo: {
    fontFamily: 'var(--font-display)',
    fontSize: '22px',
    fontWeight: 400,
    letterSpacing: '0.02em',
    color: 'var(--warm-black)',
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'opacity 0.2s',
  },
  logoAccent: {
    color: 'var(--sage)',
  },
  links: {
    display: 'flex',
    gap: '36px',
    alignItems: 'center',
    listStyle: 'none',
  },
  link: {
    fontFamily: 'var(--font-body)',
    fontSize: '14px',
    fontWeight: 400,
    letterSpacing: '0.04em',
    color: 'var(--text-secondary)',
    transition: 'color 0.2s',
    cursor: 'pointer',
  },
  cta: {
    fontFamily: 'var(--font-body)',
    fontSize: '13px',
    fontWeight: 500,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    color: 'var(--white)',
    background: 'var(--warm-black)',
    padding: '10px 24px',
    borderRadius: '100px',
    transition: 'background 0.2s, transform 0.2s',
    cursor: 'pointer',
    border: 'none',
  },
  bar: {
    width: '24px',
    height: '1.5px',
    background: 'var(--warm-black)',
    transition: 'all 0.3s',
  },
};

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#experience' },
  { label: 'Add-ons', href: '#addons' },
  { label: 'About', href: '#about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [ctaHover, setCtaHover] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('scroll', onScroll);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const scrollTo = (href) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const goHome = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav style={styles.nav(scrolled)}>

      {/* Logo — clicks back to top / home */}
      <a
        href="/"
        style={styles.logo}
        onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        onClick={(e) => {
          if (window.location.pathname === '/' || window.location.pathname === '') {
            e.preventDefault();
            goHome();
          }
        }}
      >
        Massage<span style={styles.logoAccent}> Near Me</span>
      </a>

      {/* Hamburger — mobile only */}
      {isMobile && (
        <div
          style={{ display: 'flex', flexDirection: 'column', gap: '4px', cursor: 'pointer' }}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <div style={styles.bar} />
          <div style={styles.bar} />
          <div style={styles.bar} />
        </div>
      )}

      {/* Nav links */}
      <ul style={{
        ...styles.links,
        display: isMobile ? (mobileMenuOpen ? 'flex' : 'none') : 'flex',
        position: isMobile ? 'absolute' : 'static',
        top: isMobile ? 'var(--nav-height)' : 'auto',
        left: 0,
        right: 0,
        background: isMobile ? 'rgba(247,244,239,0.98)' : 'transparent',
        flexDirection: isMobile ? 'column' : 'row',
        padding: isMobile ? '24px clamp(20px, 4vw, 48px) 32px' : '0',
        borderBottom: isMobile && mobileMenuOpen ? '1px solid var(--border)' : 'none',
        backdropFilter: isMobile ? 'blur(16px)' : 'none',
      }}>
        {navLinks.map((l) => (
          <li key={l.label}>
            <span
              style={{
                ...styles.link,
                color: hovered === l.label ? 'var(--warm-black)' : 'var(--text-secondary)',
                fontSize: isMobile ? '18px' : '14px',
                fontFamily: isMobile ? 'var(--font-display)' : 'var(--font-body)',
                padding: isMobile ? '10px 0' : '0',
                display: isMobile ? 'block' : 'inline',
                borderBottom: isMobile ? '1px solid var(--border)' : 'none',
              }}
              onMouseEnter={() => setHovered(l.label)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => scrollTo(l.href)}
            >
              {l.label}
            </span>
          </li>
        ))}
        <li>
          <button
            style={{
              ...styles.cta,
              background: ctaHover ? 'var(--sage)' : 'var(--warm-black)',
              transform: ctaHover ? 'scale(1.02)' : 'scale(1)',
              marginTop: isMobile ? '8px' : '0',
              width: isMobile ? '100%' : 'auto',
            }}
            onMouseEnter={() => setCtaHover(true)}
            onMouseLeave={() => setCtaHover(false)}
            onClick={() => scrollTo('#contact')}
          >
            Book Now
          </button>
        </li>
      </ul>
    </nav>
  );
}