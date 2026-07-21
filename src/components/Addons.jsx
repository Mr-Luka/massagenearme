import React, { useState } from 'react';

import facelift from '../assets/pictures/addons/facelift.jpg';
import tmj from '../assets/pictures/addons/tmj.jpg';
import bowel from '../assets/pictures/addons/bowel.png'

const addons = [
  {
    id: 'facelift',
    title: 'Face Lift MLD / Contouring',
    tagline: 'Sculpt and define naturally',
    description:
      'Manual lymphatic drainage techniques applied to the face and neck to reduce puffiness, define the jawline, lift contours, and promote skin luminosity.',
    duration: '+$60',
    ideal: 'Pre-event · Anti-aging · Post-procedure',
    image: facelift,
  },
  {
    id: 'tmj',
    title: 'TMJ Release',
    tagline: 'Jaw tension dissolved',
    description:
      'Targeted intraoral and extraoral work to release the temporomandibular joint. Relieves jaw clenching, headaches, facial tension, and TMD discomfort.',
    duration: '+$40',
    ideal: 'Jaw pain · Headaches · Teeth grinders',
    image: tmj,
  },
  {
    id: 'bowel',
    title: 'Bowel Movement MLD',
    tagline: 'Digestive harmony restored',
    description:
      'Specialized abdominal MLD protocol that stimulates peristalsis and lymphatic flow in the digestive tract.',
    duration: '+$40',
    ideal: 'Bloating · IBS · Post-op recovery',
    image: bowel,
  },
];

export default function Addons() {
  const [hovered, setHovered] = useState(null);

return (
    <section
      id="addons"
      style={{
        background: 'var(--warm-black)',
        padding: 'clamp(80px, 10vw, 140px) 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(ellipse at 30% 50%, rgba(143,168,136,0.06) 0%, transparent 60%), radial-gradient(ellipse at 70% 20%, rgba(200,191,176,0.04) 0%, transparent 50%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          maxWidth: 'var(--container)',
          margin: '0 auto',
          padding: '0 clamp(20px, 5vw, 48px)',
          position: 'relative',
        }}
      >

        {/* Header */}
        <div
          style={{
            marginBottom: 'clamp(48px, 8vw, 72px)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '28px',
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '20px',
              }}
            >
              <div
                style={{
                  width: '24px',
                  height: '1px',
                  background: 'var(--sage-light)',
                }}
              />

              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 500,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--sage-light)',
                }}
              >
                Specialty Add-ons
              </span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(38px, 10vw, 64px)',
                fontWeight: 300,
                lineHeight: 1.05,
                color: 'var(--white)',
              }}
            >
              Go deeper.
              <br />
              <em
                style={{
                  fontStyle: 'italic',
                  color: 'var(--sage-light)',
                }}
              >
                Add to any session.
              </em>
            </h2>
          </div>

          <p
            style={{
              fontSize: 'clamp(14px, 3.5vw, 15px)',
              color: 'rgba(255,255,255,0.5)',
              maxWidth: '340px',
              lineHeight: 1.8,
            }}
          >
            Each add-on is a specialized clinical technique. Functional,
            precise, and results driven.
          </p>
        </div>

        {/* Cards */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          {addons.map((a, i) => (
            <div
              key={a.id}
              onMouseEnter={() => setHovered(a.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                padding: 'clamp(24px, 6vw, 40px)',
                background:
                  hovered === a.id
                    ? 'rgba(255,255,255,0.05)'
                    : 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '16px',
                transition: 'all 0.3s ease',
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '24px',
              }}
            >

              {/* Top row */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '18px',
                }}
              >

                {/* IMAGE REPLACING NUMBER - SQUARE DESIGN */}
                <div
                  style={{
                    width: 'clamp(60px, 12vw, 100px)',
                    height: 'clamp(60px, 12vw, 100px)',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    flexShrink: 0,
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <img
                    src={a.image}
                    alt={a.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      opacity: hovered === a.id ? 1 : 0.7,
                      transition: 'opacity 0.3s ease',
                    }}
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/200?text=MLD'; }}
                  />
                </div>

                {/* Title */}
                <div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(24px, 6vw, 30px)',
                      fontWeight: 400,
                      color: 'var(--white)',
                      marginBottom: '6px',
                      lineHeight: 1.1,
                    }}
                  >
                    {a.title}
                  </h3>

                  <p
                    style={{
                      fontSize: '13px',
                      color: 'var(--sage-light)',
                      lineHeight: 1.5,
                    }}
                  >
                    {a.tagline}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p
                style={{
                  fontSize: '14px',
                  color: 'rgba(255,255,255,0.55)',
                  lineHeight: 1.8,
                  maxWidth: '760px',
                }}
              >
                {a.description}
              </p>

              {/* Bottom Meta */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '16px',
                  paddingTop: '6px',
                }}
              >

                {/* Duration */}
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    letterSpacing: '0.06em',
                    color: 'var(--sage-light)',
                    textTransform: 'uppercase',
                  }}
                >
                  {a.duration}
                </div>

                {/* Ideal */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'flex-start',
                    gap: '8px',
                  }}
                >
                  {a.ideal.split(' · ').map((tag, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: '11px',
                        color: 'rgba(255,255,255,0.45)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        padding: '8px 12px',
                        borderRadius: '999px',
                        background: 'rgba(255,255,255,0.02)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        {/* <div
          style={{
            marginTop: '28px',
            padding: '24px',
            border: '1px solid rgba(143,168,136,0.2)',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '16px',
            background: 'rgba(255,255,255,0.02)',
          }}
        >
          <div
            style={{
              width: '4px',
              minHeight: '48px',
              background: 'var(--sage)',
              borderRadius: '999px',
              flexShrink: 0,
            }}
          />

          <p
            style={{
              fontSize: '14px',
              color: 'rgba(255,255,255,0.55)',
              lineHeight: 1.8,
            }}
          >
            <strong
              style={{
                color: 'rgba(255,255,255,0.9)',
                fontWeight: 500,
              }}
            >
              Also offering MLD post-operative care
            </strong>{' '}
            — coordinated recovery support following cosmetic surgery,
            orthopedic procedures, or surgeries requiring lymphatic drainage
            for optimal healing.
          </p>
        </div> */}
      </div>
    </section>
  );
}
