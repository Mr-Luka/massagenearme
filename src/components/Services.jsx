import React, { useState } from 'react';

import deepTissue from '../assets/pictures/deeptissue.jpg';
import medical from '../assets/pictures/medical.jpg';
import mld from '../assets/pictures/mld.jpg';
import pregnancy from '../assets/pictures/pregnancy.jpg';
import fourhands from '../assets/pictures/fourhands.jpg';
import couples from '../assets/pictures/couples.jpg';

const services = [
  {
    id: 'swedish',
    title: 'The Drift',
    category: 'Relaxation',
    description: 'A full-body therapeutic massage using long gliding strokes to relax muscles, improve circulation, and calm the nervous system. The foundation of all massage therapy.',
    durations: ['60 min', '90 min'],
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&q=80&fit=crop',
    learnMore: '/drift/index.html',           
    learnMoreLabel: 'What is Drift?',
  },
  {
    id: 'deep-tissue',
    title: 'Stone & Sinew',
    category: 'Therapeutic',
    description: 'Targets the deeper layers of muscle and connective tissue to release chronic tension and knots. Ideal for athletes, desk workers, or anyone with persistent pain.',
    durations: ['60 min', '90 min'],
    image: deepTissue,
    learnMore: '/stone&sinew/stone-and-sinew.html',
    learnMoreLabel: 'What is Stone & Sinew?',
  },
  {
    id: 'medical-deep-tissue',
    title: 'Advanced Medical Deep Tissue',
    category: 'Clinical',
    description: 'A clinical-grade protocol combining deep tissue techniques with injury assessment and targeted treatment. Designed for complex muscular dysfunction, post-injury recovery, and chronic pain management.',
    durations: ['60 min', '90 min'],
    image: medical,
    learnMore: '/medicaldeeptissue/medical-deep-tissue.html',
    learnMoreLabel: 'What is Advanced Medical deep tissue?',
  },
  {
    id: 'mld',
    title: 'Manual Lymphatic Drainage',
    category: 'Specialty',
    description: 'The most precise and therapeutic touch in massage — almost imperceptible, yet profoundly effective. Using authentic Vodder and Brazilian techniques, this session moves excess fluid, reduces inflammation, and resets your immune system. Equally transformative for post-surgical recovery, chronic swelling, or simply feeling lighter in your body..',
    durations: ['60 min', '90 min'],
    image: mld,
    learnMore: '/lymphatic/lymphatic.html',           
    learnMoreLabel: 'What is lymphatic therapy?',
  },
  {
    id: 'prenatal',
    title: 'The Bloom',
    category: 'Prenatal',
    description: 'Specially adapted massage for expectant mothers. Relieves pregnancy-related discomfort including back pain, swelling, and fatigue using safe, nurturing techniques.',
    durations: ['60 min', '90 min'],
    image: pregnancy,
    learnMore: '/bloom/bloom.html',
    learnMoreLabel: 'What is The Bloom?',
  },

// {
//   id: 'four-hands',
//   title: 'Four Hands Ritual',
//   category: 'Luxury',
//   description: 'A deeply immersive massage experience performed by two licensed therapists working in synchronized flow. Designed to create full-body relaxation, nervous system reset, and a true luxury spa experience in your own space.',
//   durations: ['60 min', '90 min'],
//   image: fourhands,
//   learnMore: '/fourhands/four-hands.html',
//   learnMoreLabel: 'What is Four Hands Ritual?',
// },

//   {
//     id: 'couples',
//     title: 'The Shared Ritual',
//     category: 'Couples',
//     description: 'Side-by-side sessions with two licensed therapists, perfectly synchronized. A shared moment of restoration — ideal for partners, friends, or a luxury gift.',
//     durations: ['60 min', '90 min'],
//     image: couples,
//     learnMore: '/couples/couples.html',
//     learnMoreLabel: 'What The Shared Ritual?',
//   },
];

export default function Services() {
  const [active, setActive] = useState(null);

  return (
    <section id="services" style={{
      background: 'var(--white)',
      padding: 'var(--section-pad) 0',
    }}>
      <div style={{ maxWidth: 'var(--container)', margin: '0 auto', padding: '0 clamp(20px, 4vw, 48px)' }}>

        {/* Section header */}
        <div style={{ marginBottom: '72px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px',
          }}>
            <div style={{ width: '24px', height: '1px', background: 'var(--sage)' }} />
            <span style={{
              fontSize: '11px', fontWeight: 500, letterSpacing: '0.14em',
              textTransform: 'uppercase', color: 'var(--sage)',
            }}>Our Services</span>
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(40px, 5vw, 64px)',
            fontWeight: 300,
            lineHeight: 1.1,
            color: 'var(--warm-black)',
            maxWidth: '600px',
          }}>
            Every session,<br /><em style={{ fontStyle: 'italic' }}>deeply intentional.</em>
          </h2>
        </div>

        {/* Service grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '2px',
        }}>
          {services.map((s) => (
            <div
              key={s.id}
              style={{
                position: 'relative',
                overflow: 'hidden',
                background: active === s.id ? 'var(--cream)' : 'var(--white)',
                border: '1px solid var(--border)',
                borderRadius: '4px',
                transition: 'background 0.3s, transform 0.3s',
                cursor: 'default',
              }}
              onMouseEnter={() => setActive(s.id)}
              onMouseLeave={() => setActive(null)}
            >
              {/* Image */}
              <div style={{
                height: '220px',
                overflow: 'hidden',
                position: 'relative',
              }}>
                <img
                  src={s.image}
                  alt={s.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: active === s.id ? 'scale(1.04)' : 'scale(1)',
                    transition: 'transform 0.6s ease',
                    filter: 'brightness(0.92) saturate(0.85)',
                  }}
                />
                <div style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  background: 'rgba(247, 244, 239, 0.9)',
                  backdropFilter: 'blur(8px)',
                  padding: '4px 12px',
                  borderRadius: '100px',
                  fontSize: '11px',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--text-secondary)',
                }}>
                  {s.category}
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '28px 28px 32px' }}>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '26px',
                  fontWeight: 400,
                  color: 'var(--warm-black)',
                  marginBottom: '12px',
                  lineHeight: 1.2,
                }}>
                  {s.title}
                </h3>
                <p style={{
                  fontSize: '14px',
                  lineHeight: 1.7,
                  color: 'var(--text-secondary)',
                  marginBottom: '20px',
                }}>
                  {s.description}
                </p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {s.durations.map((d) => (
                    <span key={d} style={{
                      fontSize: '12px',
                      fontWeight: 500,
                      letterSpacing: '0.04em',
                      color: 'var(--sage)',
                      background: 'rgba(143, 168, 136, 0.1)',
                      padding: '4px 12px',
                      borderRadius: '100px',
                      border: '1px solid rgba(143, 168, 136, 0.2)',
                    }}>
                      {d}
                    </span>
                  ))}
                </div>
                {/* Learn more link — only shows if defined */}
                  {s.learnMore && (
                  <a
                    href={s.learnMore}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '6px',
                      marginTop: '16px', fontSize: '13px', fontWeight: 500,
                      color: 'var(--sage)', letterSpacing: '0.02em',
                      textDecoration: 'none', transition: 'gap 0.2s',
                      borderBottom: '1px solid rgba(143,168,136,0.3)',
                      paddingBottom: '2px',
                    }}
                    onMouseEnter={e => e.currentTarget.style.gap = '10px'}
                    onMouseLeave={e => e.currentTarget.style.gap = '6px'}
                  >
                    {s.learnMoreLabel} →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Injury note */}
        <div style={{
          marginTop: '48px',
          padding: '32px 40px',
          background: 'var(--cream)',
          borderRadius: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '24px',
          flexWrap: 'wrap',
        }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'rgba(143, 168, 136, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <span style={{ fontSize: '22px' }}>✦</span>
          </div>
          <div>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: '20px',
              fontWeight: 400,
              color: 'var(--warm-black)',
              marginBottom: '4px',
            }}>
              I specialize in injury rehabilitation.
            </p>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Whether you're recovering from a sports injury, surgery, or chronic pain — My clinical background means that I treat you like a whole person, not a symptom.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
