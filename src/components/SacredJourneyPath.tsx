"use client";

import React, { useState } from 'react';
import Link from 'next/link';

// Inline SVG: Lotus petal divider
const LotusMarker = ({ color = '#C98F6F' }: { color?: string }) => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="16" cy="16" rx="4" ry="7" fill={color} opacity="0.7" transform="rotate(0 16 16)" />
        <ellipse cx="16" cy="16" rx="4" ry="7" fill={color} opacity="0.5" transform="rotate(45 16 16)" />
        <ellipse cx="16" cy="16" rx="4" ry="7" fill={color} opacity="0.5" transform="rotate(90 16 16)" />
        <ellipse cx="16" cy="16" rx="4" ry="7" fill={color} opacity="0.5" transform="rotate(135 16 16)" />
        <circle cx="16" cy="16" r="3" fill={color} opacity="0.9" />
    </svg>
);

// Inline SVG: Kolam connector (simple symmetrical dot pattern)
const KolamConnector = () => (
    <svg width="80" height="24" viewBox="0 0 80 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="4" cy="12" r="2" fill="#C98F6F" opacity="0.4" />
        <circle cx="16" cy="6" r="1.5" fill="#C98F6F" opacity="0.3" />
        <circle cx="16" cy="18" r="1.5" fill="#C98F6F" opacity="0.3" />
        <circle cx="28" cy="12" r="2.5" fill="#C98F6F" opacity="0.5" />
        <circle cx="40" cy="4" r="1.5" fill="#C98F6F" opacity="0.25" />
        <circle cx="40" cy="20" r="1.5" fill="#C98F6F" opacity="0.25" />
        <circle cx="40" cy="12" r="3" fill="#C98F6F" opacity="0.6" />
        <circle cx="52" cy="4" r="1.5" fill="#C98F6F" opacity="0.25" />
        <circle cx="52" cy="20" r="1.5" fill="#C98F6F" opacity="0.25" />
        <circle cx="52" cy="12" r="2.5" fill="#C98F6F" opacity="0.5" />
        <circle cx="64" cy="6" r="1.5" fill="#C98F6F" opacity="0.3" />
        <circle cx="64" cy="18" r="1.5" fill="#C98F6F" opacity="0.3" />
        <circle cx="76" cy="12" r="2" fill="#C98F6F" opacity="0.4" />
        <line x1="4" y1="12" x2="76" y2="12" stroke="#C98F6F" strokeWidth="0.5" strokeDasharray="3 4" opacity="0.3" />
    </svg>
);

const stages = [
    {
        step: '01',
        title: 'Sacred Beginning',
        subtitle: 'Free Consultation',
        desc: 'A gentle 15-minute conversation — no pressure, no expectations. Simply the first breath of your healing journey.',
        quote: 'Every sacred path begins with a single, courageous step.',
        bg: 'linear-gradient(160deg, #DCC7AA 0%, #C9A98A 100%)',
        accentColor: '#7D876D',
        textColor: '#4B3425',
        verticalOffset: '-30px',
    },
    {
        step: '02',
        title: 'The Opening',
        subtitle: 'First Session',
        desc: 'We listen deeply — to your history, your concerns, your silences. Together we shape the contours of your healing.',
        quote: 'To be truly heard is the beginning of being truly healed.',
        bg: 'linear-gradient(160deg, #A5B09B 0%, #8C9A7A 100%)',
        accentColor: '#F2E7D8',
        textColor: '#F7F2EA',
        verticalOffset: '30px',
    },
    {
        step: '03',
        title: 'The Inner Work',
        subtitle: 'Ongoing Therapy',
        desc: 'Regular sacred sessions where emotions are explored with compassion — building resilience, clarity, and inner strength.',
        quote: 'Healing is not linear. It spirals, deepens, and always moves forward.',
        bg: 'linear-gradient(160deg, #EFE4D2 0%, #DCC7AA 100%)',
        accentColor: '#C98F6F',
        textColor: '#4B3425',
        verticalOffset: '-20px',
    },
    {
        step: '04',
        title: 'Blossoming',
        subtitle: 'Growth & Wholeness',
        desc: 'You emerge renewed — not because the pain disappears, but because you now carry it with grace, wisdom, and light.',
        quote: 'You do not have to navigate healing alone. We walk beside you.',
        bg: 'linear-gradient(160deg, #D6A98C 0%, #C98F6F 100%)',
        accentColor: '#F7F2EA',
        textColor: '#F7F2EA',
        verticalOffset: '20px',
    },
];

export default function SacredJourneyPath() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    const css = `
    .sacred-section {
      background: linear-gradient(180deg, #F7F2EA 0%, #EFE4D2 60%, #F7F2EA 100%);
      position: relative;
      overflow: hidden;
      padding: 5rem 0 6rem;
    }

    /* Faint kolam background watermark */
    .sacred-section::before {
      content: '';
      position: absolute;
      inset: 0;
      background-image: radial-gradient(circle at 20% 50%, rgba(201,143,111,0.06) 0%, transparent 60%),
                        radial-gradient(circle at 80% 30%, rgba(140,154,122,0.06) 0%, transparent 50%);
      pointer-events: none;
    }

    .sacred-header {
      text-align: center;
      margin-bottom: 3rem;
    }

    .sacred-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      font-size: 0.8rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #C98F6F;
      font-weight: 500;
      margin-bottom: 1.25rem;
    }

    .sacred-eyebrow::before,
    .sacred-eyebrow::after {
      content: '';
      display: block;
      width: 40px;
      height: 1px;
      background: currentColor;
      opacity: 0.5;
    }

    .sacred-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(2.5rem, 5vw, 3.75rem);
      font-weight: 400;
      color: #4B3425;
      line-height: 1.15;
      margin-bottom: 1rem;
    }

    .sacred-subtitle-text {
      color: #5A5148;
      font-size: 1.05rem;
      max-width: 560px;
      margin: 0 auto;
      line-height: 1.8;
      font-style: italic;
    }

    /* Desktop path layout */
    .sacred-path {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0;
      position: relative;
      padding: 4rem 0 2rem;
    }

    .sacred-card-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      flex: 1;
      max-width: 260px;
      transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .sacred-card-wrap.even { margin-top: -60px; }
    .sacred-card-wrap.odd  { margin-top:  60px; }

    .sacred-card {
      width: 100%;
      border-radius: 120px 120px 24px 24px;
      padding: 2.5rem 1.75rem 2rem;
      position: relative;
      overflow: hidden;
      cursor: default;
      border: 1px solid rgba(255,255,255,0.3);
      box-shadow: 0 12px 40px rgba(75,52,37,0.08), 0 2px 8px rgba(75,52,37,0.04);
      transition: transform 0.5s cubic-bezier(0.2,0.8,0.2,1), box-shadow 0.5s ease;
      text-align: center;
    }

    .sacred-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 24px 60px rgba(75,52,37,0.12), 0 4px 16px rgba(75,52,37,0.06);
    }

    /* Paper texture overlay on each card */
    .sacred-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
      pointer-events: none;
      z-index: 0;
    }

    .sacred-card-inner { position: relative; z-index: 1; }

    .sacred-step-num {
      font-family: 'Cormorant Garamond', serif;
      font-size: 3.5rem;
      font-weight: 300;
      line-height: 1;
      margin-bottom: 0.5rem;
      opacity: 0.55;
    }

    .sacred-card-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.6rem;
      font-weight: 500;
      line-height: 1.2;
      margin-bottom: 0.25rem;
    }

    .sacred-card-subtitle {
      font-size: 0.75rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      opacity: 0.7;
      margin-bottom: 1.25rem;
    }

    .sacred-card-desc {
      font-size: 0.9rem;
      line-height: 1.75;
      opacity: 0.85;
      margin: 0;
    }

    /* Quote reveal on hover */
    .sacred-quote {
      margin-top: 1rem;
      font-style: italic;
      font-size: 0.85rem;
      line-height: 1.6;
      opacity: 0;
      transform: translateY(8px);
      transition: opacity 0.4s ease, transform 0.4s ease;
      border-top: 1px solid rgba(255,255,255,0.2);
      padding-top: 1rem;
    }

    .sacred-card:hover .sacred-quote {
      opacity: 1;
      transform: translateY(0);
    }

    /* Connector between cards */
    .sacred-connector {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      width: 60px;
      margin-top: 0;
    }

    /* Mobile vertical layout */
    @media (max-width: 900px) {
      .sacred-path {
        flex-direction: column;
        align-items: center;
        gap: 0;
        padding: 2rem 1rem;
      }

      .sacred-card-wrap {
        max-width: 88vw;
        width: 88vw;
        margin-top: 0 !important;
        margin-bottom: 0;
      }

      .sacred-connector {
        width: 24px;
        height: 50px;
        transform: rotate(90deg);
        margin: 0.25rem 0;
      }
    }

    @media (max-width: 480px) {
      .sacred-card-wrap { max-width: 92vw; width: 92vw; }
      .sacred-section { padding: 3rem 0 4rem; }
    }

    /* Glow animation */
    @keyframes sacredGlow {
      0%, 100% { box-shadow: 0 12px 40px rgba(75,52,37,0.08); }
      50%       { box-shadow: 0 12px 60px rgba(201,143,111,0.18); }
    }
  `;

    return (
        <section className="sacred-section">
            <style dangerouslySetInnerHTML={{ __html: css }} />

            {/* Decorative background circle glows */}
            <div style={{ position: 'absolute', top: '10%', left: '-8%', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,143,111,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: '10%', right: '-5%', width: '350px', height: '350px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(140,154,122,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                {/* Header */}
                <div className="sacred-header">
                    <div className="sacred-eyebrow">The Journey</div>
                    <h2 className="sacred-title">
                        Your Path to<br />
                        <span style={{ fontStyle: 'italic', color: '#C98F6F' }}>Wellness</span>
                    </h2>
                    <p className="sacred-subtitle-text">
                        "Starting therapy is an act of profound self-love. We have designed every step to feel as gentle, safe, and sacred as possible."
                    </p>
                    {/* Lotus divider under header */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginTop: '1.75rem' }}>
                        <div style={{ height: '1px', width: '60px', background: 'linear-gradient(to right, transparent, #C98F6F)' }} />
                        <LotusMarker />
                        <div style={{ height: '1px', width: '60px', background: 'linear-gradient(to left, transparent, #C98F6F)' }} />
                    </div>
                </div>

                {/* Sacred Journey Path */}
                <div className="sacred-path">
                    {stages.map((stage, i) => (
                        <React.Fragment key={i}>
                            {/* Card */}
                            <div
                                className={`sacred-card-wrap ${i % 2 === 0 ? 'even' : 'odd'}`}
                                onMouseEnter={() => setHoveredIndex(i)}
                                onMouseLeave={() => setHoveredIndex(null)}
                            >
                                <div
                                    className="sacred-card"
                                    style={{
                                        background: stage.bg,
                                        color: stage.textColor,
                                        animation: hoveredIndex === i ? 'none' : undefined,
                                    }}
                                >
                                    <div className="sacred-card-inner">
                                        {/* Lotus marker at top */}
                                        <div style={{ marginBottom: '0.5rem', display: 'flex', justifyContent: 'center' }}>
                                            <LotusMarker color={stage.accentColor} />
                                        </div>

                                        <div className="sacred-step-num" style={{ color: stage.accentColor }}>
                                            {stage.step}
                                        </div>

                                        <h3 className="sacred-card-title" style={{ color: stage.textColor }}>
                                            {stage.title}
                                        </h3>
                                        <p className="sacred-card-subtitle" style={{ color: stage.accentColor }}>
                                            {stage.subtitle}
                                        </p>

                                        {/* Thin decorative line */}
                                        <div style={{ width: '40px', height: '1px', background: stage.accentColor, opacity: 0.4, margin: '0 auto 1.25rem' }} />

                                        <p className="sacred-card-desc" style={{ color: stage.textColor }}>
                                            {stage.desc}
                                        </p>

                                        {/* Hover quote */}
                                        <div className="sacred-quote" style={{ color: stage.accentColor, borderTopColor: stage.accentColor + '44' }}>
                                            "{stage.quote}"
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Kolam connector between cards */}
                            {i < stages.length - 1 && (
                                <div className="sacred-connector">
                                    <KolamConnector />
                                </div>
                            )}
                        </React.Fragment>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
                        <div style={{ height: '1px', width: '50px', background: 'linear-gradient(to right, transparent, #C98F6F)' }} />
                        <LotusMarker color="#8C9A7A" />
                        <div style={{ height: '1px', width: '50px', background: 'linear-gradient(to left, transparent, #C98F6F)' }} />
                    </div>
                    <Link
                        href="/booking"
                        className="btn btn-primary"
                        style={{ padding: '1.1rem 3rem', fontSize: '1rem', letterSpacing: '0.05em' }}
                    >
                        Begin Your Sacred Journey
                    </Link>
                </div>
            </div>
        </section>
    );
}
