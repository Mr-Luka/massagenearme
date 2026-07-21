import React, { useEffect, useState } from 'react';

import heroImage from '../assets/pictures/hero/2.png';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden',
      background: 'var(--cream)',
    }}>
      {/* Background image */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `url(${heroImage}) center/cover no-repeat`,
        opacity: 0.18,
        transform: 'scale(1.03)',
      }} />

      {/* Grain overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
        opacity: 0.6,
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'relative',
        maxWidth: 'var(--container)',
        margin: '0 auto',
        padding: '0 clamp(20px, 4vw, 48px)',
        width: '100%',
        paddingTop: 'calc(var(--nav-height) + 40px)',
      }}>
        {/* Pre-headline */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '32px',
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}>
          <div style={{
            width: '32px',
            height: '1px',
            background: 'var(--sage)',
          }} />
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: '12px',
            fontWeight: 500,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--sage)',
          }}>
            Mobile Massage · Los Angeles
          </span>
        </div>

        {/* Main headline */}
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(42px, 10vw, 108px)',
          fontWeight: 300,
          lineHeight: 1.02,
          letterSpacing: '-0.01em',
          color: 'var(--warm-black)',
          maxWidth: '820px',
          marginBottom: '32px',
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 0.9s ease 0.1s, transform 0.9s ease 0.1s',
        }}>
          Healing brought<br />
          <em style={{ fontStyle: 'italic', color: 'var(--sage)' }}>to your door.</em>
        </h1>

        {/* Sub-headline */}
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '18px',
          fontWeight: 300,
          lineHeight: 1.7,
          color: 'var(--text-secondary)',
          maxWidth: '480px',
          marginBottom: '52px',
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s',
        }}>
          14+ years of clinical expertise. I come to your home, your hotel, wherever you need me — with everything included.
        </p>

        {/* CTAs */}
        <div style={{
          display: 'flex',
          gap: '16px',
          alignItems: 'center',
          flexWrap: 'wrap',
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 0.9s ease 0.3s, transform 0.9s ease 0.3s',
        }}>
          <a
            href="tel:+13105550100"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '15px',
              fontWeight: 500,
              letterSpacing: '0.04em',
              color: 'var(--white)',
              background: 'var(--warm-black)',
              padding: '16px 36px',
              borderRadius: '100px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              transition: 'background 0.25s, transform 0.2s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'var(--sage)';
              e.currentTarget.style.transform = 'scale(1.02)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'var(--warm-black)';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            Text to Book
          </a>
          <button
            onClick={() => document.querySelector('#services').scrollIntoView({ behavior: 'smooth' })}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '15px',
              fontWeight: 400,
              color: 'var(--text-secondary)',
              padding: '16px 24px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--warm-black)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
          >
            Explore services
            <span style={{ fontSize: '18px' }}>↓</span>
          </button>
        </div>

        {/* Stats strip */}
        {/* <div style={{
          display: 'flex',
          gap: '48px',
          marginTop: '80px',
          paddingTop: '48px',
          borderTop: '1px solid var(--border)',
          flexWrap: 'wrap',
          opacity: loaded ? 1 : 0,
          transition: 'opacity 1s ease 0.5s',
        }}>
          {[
            { num: '14+', label: 'Years experience each' },
            { num: '2', label: 'Licensed therapists' },
            { num: '100%', label: 'Mobile & in-home' },
            { num: '∞', label: 'Complimentary amenities' },
          ].map((s) => (
            <div key={s.label}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '36px',
                fontWeight: 300,
                color: 'var(--warm-black)',
                lineHeight: 1,
                marginBottom: '4px',
              }}>
                {s.num}
              </div>
              <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                color: 'var(--text-tertiary)',
                fontWeight: 400,
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </div> */}
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute',
        bottom: '40px',
        right: '48px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        opacity: loaded ? 0.5 : 0,
        transition: 'opacity 1s ease 0.8s',
      }}>
        <div style={{
          width: '1px',
          height: '60px',
          background: 'linear-gradient(to bottom, transparent, var(--stone))',
          animation: 'pulse 2s ease infinite',
        }} />
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; transform: scaleY(1); }
          50% { opacity: 1; transform: scaleY(1.1); }
        }
      `}</style>
    </section>
  );
}
