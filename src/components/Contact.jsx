import React from 'react';

export default function Contact() {
  return (
    <section id="contact" style={{
      background: 'var(--cream)',
      padding: 'var(--section-v, 72px) 0',
    }}>
      <style>{`
        .contact-box {
          background: var(--warm-black);
          border-radius: 20px;
          padding: 40px 24px;
          display: flex;
          flex-direction: column;
          gap: 40px;
          position: relative;
          overflow: hidden;
        }

        .contact-cards {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .contact-card {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          text-decoration: none;
          transition: background 0.25s, border-color 0.25s;
        }

        .contact-card:hover {
          background: rgba(255,255,255,0.09);
          border-color: rgba(143,168,136,0.3);
        }

        .contact-icon {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          flex-shrink: 0;
        }

        .contact-card-label {
          font-size: 10px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.4);
          margin-bottom: 4px;
        }

        .contact-card-number {
          font-family: var(--font-display);
          font-size: 22px;
          font-weight: 400;
          color: var(--white);
          letter-spacing: 0.02em;
        }

        .contact-availability {
          padding: 16px 18px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.06);
          display: flex;
          gap: 12px;
          align-items: flex-start;
        }

        .contact-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--sage);
          flex-shrink: 0;
          margin-top: 4px;
          box-shadow: 0 0 6px rgba(143,168,136,0.6);
        }

        .contact-availability-text {
          font-size: 13px;
          color: rgba(255,255,255,0.4);
          line-height: 1.6;
        }

        /* Tablet */
        @media (min-width: 768px) {
          .contact-box {
            padding: 56px 48px;
            gap: 48px;
          }
          .contact-card-number {
            font-size: 26px;
          }
        }

        /* Desktop */
        @media (min-width: 1024px) {
          .contact-box {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 80px;
            padding: 72px 64px;
            align-items: center;
          }
          .contact-card-number {
            font-size: 28px;
          }
        }
      `}</style>

      <div style={{
        maxWidth: 'var(--container)',
        margin: '0 auto',
        padding: '0 var(--gutter)',
      }}>
        <div className="contact-box">

          {/* Subtle bg glow */}
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            backgroundImage: 'radial-gradient(ellipse at 80% 20%, rgba(143,168,136,0.07) 0%, transparent 60%)',
          }} />

          {/* Left — headline */}
          <div style={{ position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{ width: '24px', height: '1px', background: 'var(--sage-light)' }} />
              <span style={{
                fontSize: '11px', fontWeight: 500, letterSpacing: '0.14em',
                textTransform: 'uppercase', color: 'var(--sage-light)',
              }}>
                Book a Session
              </span>
            </div>

            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(36px, 8vw, 54px)',
              fontWeight: 300, lineHeight: 1.1,
              color: 'var(--white)', marginBottom: '16px',
            }}>
              Ready to restore?<br />
              <em style={{ fontStyle: 'italic', color: 'var(--sage-light)' }}>Text us.</em>
            </h2>

            <p style={{
              fontSize: '15px', color: 'rgba(255,255,255,0.45)',
              lineHeight: 1.7, maxWidth: '380px',
            }}>
              We'll discuss your needs, confirm availability, and get everything arranged. Most bookings confirmed same day.
            </p>
          </div>

          {/* Right — contact cards */}
          <div style={{ position: 'relative' }} className="contact-cards">

            {/* Call */}
            {/* <a href="tel:+13105550100" className="contact-card">
              <div className="contact-icon" style={{ background: 'var(--sage)' }}>
                📞
              </div>
              <div>
                <div className="contact-card-label">Call us</div>
                <div className="contact-card-number">(310) 555-0100</div>
              </div>
            </a> */}

            {/* Text */}
            <a href="sms:+13105550100" className="contact-card">
              <div className="contact-icon" style={{ background: 'rgba(143,168,136,0.2)' }}>
                💬
              </div>
              <div>
                <div className="contact-card-label">Text us</div>
                <div className="contact-card-number">(310) 555-0100</div>
              </div>
            </a>

            {/* Availability */}
            <div className="contact-availability">
              <div className="contact-dot" />
              <p className="contact-availability-text">
                Available 7 days a week · 9am – 9pm · Los Angeles · Hotels & private homes
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}