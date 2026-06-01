import React from 'react';

import female from '../assets/pictures/therapists/female.png';
import male from '../assets/pictures/therapists/male.png';

import homeImg from '../assets/pictures/icons/house.png';
import hotelImg from '../assets/pictures/icons/5-stars.png';
import studioImg from '../assets/pictures/icons/studio.png';
import travelsImg from '../assets/pictures/icons/travel.png';

export default function About() {
  return (
    <section id="about" style={{
      background: 'var(--sand)',
      padding: 'clamp(60px, 10vw, 120px) 0',
      overflow: 'hidden',
    }}>
      <div style={{ maxWidth: 'var(--container)', margin: '0 auto', padding: '0 clamp(20px, 5vw, 48px)' }}>

        <style>{`
          .about-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 60px;
            align-items: center;
          }

          /* ── Desktop: side-by-side photos ── */
          .photos-container {
            position: relative;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            height: 580px;
            width: 100%;
          }
          .photo-card {
            border-radius: 12px;
            overflow: hidden;
            height: 100%;
          }
          .photo-card img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: top center;
            filter: saturate(0.75);
          }
          .photo-female {
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            border: 2px solid rgba(255,255,255,0.85);
          }
          .photo-male {
            border: 2px solid rgba(255,255,255,0.85);
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          }
          .years-badge {
            position: absolute;
            bottom: -40px;
            left: 50%;
            transform: translateX(-50%);
            background: var(--sage);
            border-radius: 50%;
            width: 80px;
            height: 80px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            box-shadow: 0 8px 24px rgba(143,168,136,0.4);
            z-index: 2;
          }

          /* ── Mobile: diagonal stacked ── */
          @media (max-width: 991px) {
            .about-grid {
              grid-template-columns: 1fr;
              gap: 40px;
            }
            .photos-container {
              display: block;
              position: relative;
              height: 400px;
              max-width: 500px;
              margin: 0 auto;
            }
            .photo-card {
              position: absolute;
              width: 54%;
              height: 88%;
            }
            .photo-female {
              top: 0;
              left: 0;
            }
            .photo-male {
              top: 44%;
              right: 0;
            }
            .years-badge {
              bottom: auto;
              left: 80%;
              top: 20%;
              transform: translate(-50%, -50%);
              width: 80px;
              height: 80px;
            }
          }

          @media (max-width: 480px) {
            .photos-container {
              height: 320px;
            }
          }

          .where-we-go-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 24px;
          }
          @media (max-width: 991px) {
            .where-we-go-grid {
              grid-template-columns: 1fr 1fr;
            }
          }
          @media (max-width: 480px) {
            .where-we-go-grid {
              grid-template-columns: 1fr;
            }
          }
        `}</style>

        <div className="about-grid">

          {/* Images */}
          <div className="photos-container">

            <div className="photo-card photo-female">
              <img src={female} alt="Professional massage therapist" />
            </div>

            <div className="photo-card photo-male">
              <img src={male} alt="Male massage therapist" />
            </div>

            <div className="years-badge">
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 300, color: 'white', lineHeight: 1 }}>14+</div>
              <div style={{ fontSize: '9px', fontWeight: 600, color: 'rgba(255,255,255,0.9)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Years</div>
            </div>

          </div>

          {/* Text Content */}
          <div style={{ padding: '4rem 10px 0 10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{ width: '24px', height: '1px', background: 'var(--sage)' }} />
              <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--sage)' }}>
                About Us
              </span>
            </div>

            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(32px, 5vw, 52px)',
              fontWeight: 300,
              lineHeight: 1.1,
              color: 'var(--warm-black)',
              marginBottom: '24px',
            }}>
              Two therapists.<br />
              One shared commitment<br />
              to <em style={{ fontStyle: 'italic' }}>genuine healing.</em>
            </h2>

            <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '20px' }}>
              We're two licensed massage therapists with over 14 years of experience each — trained in clinical, medical, and luxury wellness modalities. We've worked with athletes, post-surgical patients, and prenatal clients who need real results.
            </p>

            <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '32px' }}>
              We bring a fully equipped, meticulously prepared luxury setup to your sanctuary—be it a home, hotel suite, or office in Los Angeles.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '12px' }}>
              {[
                'Licensed Massage Therapists (CA)',
                'Certified in Vodder MLD Technique',
                'Brazilian MLD Post-Op Specialists',
                'Prenatal Massage Certified',
                'Advanced Medical Deep Tissue Training',
              ].map((c) => (
                <div key={c} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--sage)', flexShrink: 0 }} />
                  <span style={{ fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 400 }}>{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Where we go */}
        <div style={{
          marginTop: 'clamp(64px, 10vw, 100px)',
          textAlign: 'center',
          padding: '40px 20px',
          background: 'rgba(255,255,255,0.3)',
          borderRadius: '24px',
        }}>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(24px, 4vw, 36px)',
            fontWeight: 300,
            color: 'var(--warm-black)',
            marginBottom: '40px',
          }}>
            We go where <em style={{ fontStyle: 'italic' }}>you are.</em>
          </h3>
          <div className="where-we-go-grid">
            {[
              { icon: homeImg, label: 'You', desc: 'Your sanctuary, elevated' },
              { icon: hotelImg, label: 'Hotels', desc: 'Rooms & suites' },
              { icon: studioImg, label: 'Our Home Studio', desc: 'By appointment only' },
              { icon: travelsImg, label: 'Travels & Tours', desc: 'Custom' },
            ].map((l) => (
              <div key={l.label} style={{ textAlign: 'center' }}>
                <img
                  src={l.icon}
                  alt={l.label}
                  style={{ width: '40px', height: '40px', objectFit: 'contain', margin: '0 auto 12px', display: 'block' }}
                />
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 400, color: 'var(--warm-black)', marginBottom: '4px', lineHeight: 1.2 }}>{l.label}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-tertiary)', lineHeight: 1.4 }}>{l.desc}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}