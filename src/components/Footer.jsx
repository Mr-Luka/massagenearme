import React from 'react';

const links = ['Services', 'Experience', 'Add-ons', 'About'];

const socials = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/massageneArme',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com/massageneArme',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: 'https://tiktok.com/@massageneArme',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
      </svg>
    ),
  },
];

const scrollTo = (label) => {
  const id = label.toLowerCase().replace('-', '');
  const el = document.querySelector(`#${id}`);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{
      background: 'var(--warm-black)',
      borderTop: '1px solid rgba(255,255,255,0.06)',
    }}>
      <style>{`
        .footer-inner {
          max-width: var(--container);
          margin: 0 auto;
          padding: 48px var(--gutter) 36px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 36px;
          text-align: center;
        }

        .footer-logo {
          font-family: var(--font-display);
          font-size: 22px;
          font-weight: 400;
          color: rgba(255,255,255,0.6);
          letter-spacing: 0.02em;
        }

        .footer-nav {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 12px 28px;
        }

        .footer-link {
          font-size: 13px;
          color: rgba(255,255,255,0.35);
          cursor: pointer;
          transition: color 0.2s;
          letter-spacing: 0.04em;
          background: none;
          border: none;
          font-family: var(--font-body);
          padding: 4px 0;
        }

        .footer-link:hover { color: rgba(255,255,255,0.7); }

        .footer-socials-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
        }

        .footer-socials-label {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.25);
        }

        .footer-socials {
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .footer-social-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: 100px;
          border: 1px solid rgba(255,255,255,0.1);
          color: rgba(255,255,255,0.45);
          font-size: 13px;
          font-family: var(--font-body);
          font-weight: 400;
          letter-spacing: 0.03em;
          text-decoration: none;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
          background: transparent;
        }

        .footer-social-btn:hover {
          border-color: rgba(143,168,136,0.4);
          color: var(--sage-light);
          background: rgba(143,168,136,0.06);
        }

        .footer-divider {
          width: 100%;
          height: 1px;
          background: rgba(255,255,255,0.05);
        }

        .footer-copy {
          font-size: 12px;
          color: rgba(255,255,255,0.2);
          letter-spacing: 0.04em;
        }

        /* Tablet */
        @media (min-width: 768px) {
          .footer-inner {
            padding: 52px var(--gutter) 40px;
            gap: 32px;
          }
          .footer-nav { gap: 12px 36px; }
        }

        /* Desktop */
        @media (min-width: 1100px) {
          .footer-inner {
            display: grid;
            grid-template-columns: 1fr auto 1fr;
            grid-template-rows: auto auto;
            align-items: start;
            text-align: left;
            padding: 48px var(--gutter) 40px;
            gap: 0;
            row-gap: 32px;
          }
          .footer-logo {
            grid-column: 1;
            grid-row: 1;
          }
          .footer-nav {
            grid-column: 2;
            grid-row: 1;
            justify-content: center;
            gap: 32px;
            flex-wrap: nowrap;
          }
          .footer-socials-wrap {
            grid-column: 3;
            grid-row: 1;
            align-items: flex-end;
          }
          .footer-divider {
            grid-column: 1 / -1;
            grid-row: 2;
          }
          .footer-copy {
            grid-column: 1 / -1;
            grid-row: 3;
            text-align: center;
          }
        }
      `}</style>

      <div className="footer-inner">

        {/* Logo */}
        <div className="footer-logo">
          Massage <span style={{ color: 'var(--sage)' }}>Near Me</span>
        </div>

        {/* Nav links */}
        <nav className="footer-nav">
          {links.map((l) => (
            <button key={l} className="footer-link" onClick={() => scrollTo(l)}>
              {l}
            </button>
          ))}
        </nav>

        {/* Socials */}
        <div className="footer-socials-wrap">
          <span className="footer-socials-label">Follow us</span>
          <div className="footer-socials">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label={s.name}
              >
                {s.icon}
                <span>{s.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider" />

        {/* Copyright */}
        <div className="footer-copy">
          © {year} Massage Near Me · Los Angeles, CA
        </div>

      </div>
    </footer>
  );
}