import React, { useState } from 'react';

const PRESET_AMOUNTS = [150, 200, 250, 300];

export default function GiftCards() {
  const [selected, setSelected] = useState(200);
  const [custom, setCustom] = useState('');
  const [isCustom, setIsCustom] = useState(false);

  const displayAmount = isCustom
    ? (parseInt(custom) || 0)
    : selected;

  const handleCustomChange = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    setCustom(val);
  };

  const handlePreset = (amount) => {
    setSelected(amount);
    setIsCustom(false);
    setCustom('');
  };

  const handleCustomFocus = () => {
    setIsCustom(true);
    setSelected(null);
  };

  const handleSendGift = () => {
    const amount = displayAmount;
    if (!amount || amount < 50) return;
    const msg = `Hi, I'd like to purchase a $${amount} gift card.`;
    window.open(`sms:+13105550100?&body=${encodeURIComponent(msg)}`, '_self');
  };

  return (
    <section id="gift-cards" style={{
      background: 'var(--sand)',
      padding: 'clamp(80px, 10vw, 140px) 0',
      overflow: 'hidden',
      position: 'relative',
    }}>

      {/* Subtle top glow */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `radial-gradient(ellipse 70% 50% at 50% 0%, rgba(143,168,136,0.1) 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: 'var(--container)',
        margin: '0 auto',
        padding: '0 clamp(20px, 5vw, 48px)',
        position: 'relative',
      }}>

        <style>{`
          .gc-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: clamp(48px, 8vw, 100px);
            align-items: center;
          }
          @media (max-width: 860px) {
            .gc-grid {
              grid-template-columns: 1fr;
              gap: 48px;
            }
          }

          .gc-preset-btn {
            font-family: var(--font-display);
            font-size: 22px;
            font-weight: 300;
            border-radius: 12px;
            border: 1px solid rgba(143,168,136,0.3);
            background: transparent;
            color: var(--text-tertiary);
            padding: 18px 12px;
            cursor: pointer;
            transition: all 0.2s ease;
            letter-spacing: 0.01em;
          }
          .gc-preset-btn:hover {
            border-color: var(--sage);
            color: var(--warm-black);
            background: rgba(143,168,136,0.08);
          }
          .gc-preset-btn.active {
            border-color: var(--sage);
            color: var(--warm-black);
            background: rgba(143,168,136,0.12);
          }

          .gc-custom-input {
            width: 100%;
            background: rgba(255,255,255,0.5);
            border: 1px solid rgba(143,168,136,0.3);
            border-radius: 12px;
            padding: 18px 20px;
            font-family: var(--font-display);
            font-size: 22px;
            font-weight: 300;
            color: var(--warm-black);
            outline: none;
            transition: border-color 0.2s, background 0.2s;
            -moz-appearance: textfield;
          }
          .gc-custom-input::placeholder {
            color: var(--text-tertiary);
          }
          .gc-custom-input:focus {
            border-color: var(--sage);
            background: white;
          }
          .gc-custom-input::-webkit-outer-spin-button,
          .gc-custom-input::-webkit-inner-spin-button {
            -webkit-appearance: none;
          }

          .gc-send-btn {
            width: 100%;
            padding: 18px 32px;
            background: var(--warm-black);
            color: white;
            border: none;
            border-radius: 100px;
            font-family: var(--font-body);
            font-size: 15px;
            font-weight: 500;
            letter-spacing: 0.04em;
            cursor: pointer;
            transition: background 0.2s, transform 0.15s;
            margin-top: 8px;
          }
          .gc-send-btn:hover {
            background: var(--sage);
            transform: scale(1.01);
          }
          .gc-send-btn:disabled {
            background: rgba(26,25,23,0.15);
            color: rgba(26,25,23,0.3);
            cursor: not-allowed;
            transform: none;
          }
        `}</style>

        <div className="gc-grid">

          {/* Left — card visual (stays dark) */}
          <div>
            <div style={{
              background: 'linear-gradient(135deg, rgba(26,25,23,0.92) 0%, rgba(40,38,34,0.96) 100%)',
              border: '1px solid rgba(143,168,136,0.25)',
              borderRadius: '24px',
              padding: 'clamp(32px, 5vw, 48px)',
              aspectRatio: '1.586 / 1',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 24px 60px rgba(0,0,0,0.15)',
            }}>

              <div style={{
                position: 'absolute',
                top: '-40%',
                right: '-20%',
                width: '60%',
                aspectRatio: '1',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(143,168,136,0.15) 0%, transparent 70%)',
                pointerEvents: 'none',
              }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '13px',
                    fontWeight: 400,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--sage)',
                    marginBottom: '6px',
                  }}>
                    Gift Card
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '20px',
                    fontWeight: 300,
                    color: 'rgba(255,255,255,0.7)',
                  }}>
                    Massage Near Me
                  </div>
                </div>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  border: '1px solid rgba(143,168,136,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: 'rgba(143,168,136,0.4)',
                  }} />
                </div>
              </div>

              <div>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(52px, 8vw, 72px)',
                  fontWeight: 300,
                  color: 'white',
                  lineHeight: 1,
                  marginBottom: '8px',
                  transition: 'all 0.2s ease',
                }}>
                  {displayAmount >= 50 ? `$${displayAmount}` : '$—'}
                </div>
                <div style={{
                  fontSize: '13px',
                  color: 'rgba(255,255,255,0.3)',
                  letterSpacing: '0.06em',
                }}>
                  Los Angeles · Mobile Massage
                </div>
              </div>
            </div>

            <p style={{
              fontSize: '12px',
              color: 'var(--text-tertiary)',
              lineHeight: 1.7,
              marginTop: '20px',
            }}>
              Gift cards are delivered via text or email. Valid for all services. No expiration date.
            </p>
          </div>

          {/* Right — selector */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{ width: '24px', height: '1px', background: 'var(--sage)' }} />
              <span style={{
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--sage)',
              }}>
                Gift Cards
              </span>
            </div>

            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(32px, 5vw, 52px)',
              fontWeight: 300,
              lineHeight: 1.1,
              color: 'var(--warm-black)',
              marginBottom: '16px',
            }}>
              Give the gift of<br />
              <em style={{ fontStyle: 'italic' }}>genuine healing.</em>
            </h2>

            <p style={{
              fontSize: '15px',
              color: 'var(--text-secondary)',
              lineHeight: 1.7,
              marginBottom: '36px',
              maxWidth: '400px',
            }}>
              Choose an amount below or enter your own. We'll send a gift card directly to you or your recipient via text or email.
            </p>

            {/* Preset amounts */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '10px',
              marginBottom: '12px',
            }}>
              {PRESET_AMOUNTS.map((amt) => (
                <button
                  key={amt}
                  className={`gc-preset-btn${!isCustom && selected === amt ? ' active' : ''}`}
                  onClick={() => handlePreset(amt)}
                >
                  ${amt}
                </button>
              ))}
            </div>

            {/* Custom amount */}
            <div style={{ position: 'relative', marginBottom: '20px' }}>
              <span style={{
                position: 'absolute',
                left: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                fontFamily: 'var(--font-display)',
                fontSize: '22px',
                fontWeight: 300,
                color: isCustom && custom ? 'var(--warm-black)' : 'var(--text-tertiary)',
                pointerEvents: 'none',
                transition: 'color 0.2s',
              }}>
                $
              </span>
              <input
                type="number"
                className="gc-custom-input"
                placeholder="Custom amount"
                value={custom}
                onChange={handleCustomChange}
                onFocus={handleCustomFocus}
                min="50"
                style={{ paddingLeft: '36px' }}
              />
            </div>

            {isCustom && parseInt(custom) > 0 && parseInt(custom) < 50 && (
              <p style={{
                fontSize: '13px',
                color: '#b05555',
                marginBottom: '12px',
                marginTop: '-8px',
              }}>
                Minimum gift card amount is $50.
              </p>
            )}

            <button
              className="gc-send-btn"
              onClick={handleSendGift}
              disabled={!displayAmount || displayAmount < 50}
            >
              Send as a Gift — {displayAmount >= 50 ? `$${displayAmount}` : '$—'}
            </button>

            <p style={{
              fontSize: '12px',
              color: 'var(--text-tertiary)',
              textAlign: 'center',
              marginTop: '14px',
              lineHeight: 1.6,
            }}>
              Tapping the button will open a pre-filled text message. We'll confirm and send the gift card within a few hours.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}