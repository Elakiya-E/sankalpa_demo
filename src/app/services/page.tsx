import Link from 'next/link';
import { safeFetch } from '@/sanity/lib/client';
import { servicesQuery } from '@/sanity/lib/queries';
import { BotanicalVine, LotusCurve, KolamPattern } from '@/components/Decorations';

// ── Inline decorative micro-components ──────────────────────────────────────

const LotusMarker = () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <ellipse cx="16" cy="16" rx="4" ry="7.5" fill="#C98F6F" opacity="0.65" />
        <ellipse cx="16" cy="16" rx="4" ry="7.5" fill="#C98F6F" opacity="0.4" transform="rotate(60 16 16)" />
        <ellipse cx="16" cy="16" rx="4" ry="7.5" fill="#C98F6F" opacity="0.4" transform="rotate(120 16 16)" />
        <circle cx="16" cy="16" r="3" fill="#C98F6F" opacity="0.9" />
    </svg>
);

const DividerLine = () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '1.75rem 0' }}>
        <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, #C98F6F44)' }} />
        <LotusMarker />
        <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, transparent, #C98F6F44)' }} />
    </div>
);

// Map service index → card personality
const cardThemes = [
    {
        bg: 'linear-gradient(155deg, #F7F2EA 0%, #EFE4D2 100%)',
        accent: '#C98F6F',
        tagBg: 'rgba(201,143,111,0.1)',
        tagColor: '#C98F6F',
        borderTop: '#C98F6F',
        emoji: '🌿',
        journeyLabel: 'Beginning the Path',
    },
    {
        bg: 'linear-gradient(155deg, #EFE4D2 0%, #DCC7AA 100%)',
        accent: '#7D876D',
        tagBg: 'rgba(125,135,109,0.1)',
        tagColor: '#7D876D',
        borderTop: '#7D876D',
        emoji: '🪷',
        journeyLabel: 'Deepening Awareness',
    },
    {
        bg: 'linear-gradient(155deg, #F0EBE3 0%, #E8DFD1 100%)',
        accent: '#C98F6F',
        tagBg: 'rgba(201,143,111,0.08)',
        tagColor: '#C98F6F',
        borderTop: '#DCC7AA',
        emoji: '🌱',
        journeyLabel: 'Healing & Growth',
    },
    {
        bg: 'linear-gradient(155deg, #EAE5DC 0%, #DDD4C4 100%)',
        accent: '#8C9A7A',
        tagBg: 'rgba(140,154,122,0.1)',
        tagColor: '#8C9A7A',
        borderTop: '#8C9A7A',
        emoji: '☀️',
        journeyLabel: 'Reclaiming Your Life',
    },
];

export default async function ServicesPage() {
    let cmsServices = [];
    try {
        cmsServices = await safeFetch(servicesQuery);
    } catch (error) {
        console.error("Services fetch failed:", error);
    }

    const fallbackServices = [
        {
            _id: 'individual',
            title: 'Individual Therapy',
            shortDescription: 'Dedicated 50-minute sessions focused entirely on your personal growth, healing, and skill-building in a deeply confidential and compassionate environment.',
            outcomes: ['Deeper self-awareness', 'Healthier coping mechanisms', 'Reduced anxiety & depression', 'Improved self-esteem'],
            concerns: 'Anxiety, depression, life transitions, burnout, identity exploration.'
        },
        {
            _id: 'couples',
            title: 'Couples Therapy',
            shortDescription: 'Collaborative sessions designed to improve communication, foster intimacy, and navigate conflict safely — honoring both partners with cultural sensitivity.',
            outcomes: ['Enhanced communication', 'Reignited intimacy', 'Conflict resolution skills', 'Stronger partnership'],
            concerns: 'Frequent arguments, emotional distance, infidelity recovery, pre-marital counseling.'
        },
        {
            _id: 'adolescent',
            title: 'Adolescent Counseling',
            shortDescription: 'Specialized support for teenagers navigating the complex emotional and social challenges of adolescence with warmth and without judgment.',
            outcomes: ['Emotional regulation', 'Improved academic focus', 'Healthier relationships', 'Stronger self-identity'],
            concerns: 'Academic stress, social anxiety, low self-esteem, behavioral changes.'
        },
        {
            _id: 'trauma',
            title: 'Trauma Recovery',
            shortDescription: 'A gentle, paced approach to processing painful past experiences, helping you reclaim your sense of safety and return to yourself.',
            outcomes: ['Decreased hyperarousal', 'Improved sense of safety', 'Integration of past memories', 'Nervous system regulation'],
            concerns: 'PTSD, childhood trauma, acute distress, emotional numbness.'
        }
    ];

    const services = cmsServices?.length > 0 ? cmsServices : fallbackServices;

    return (
        <>
            <style dangerouslySetInnerHTML={{
                __html: `
                /* ── HERO ── */
                .srv-hero {
                    background: linear-gradient(160deg, #F7F2EA 0%, #EFE4D2 55%, #F7F2EA 100%);
                    padding-top: 5rem;
                    padding-bottom: 4rem;
                    position: relative;
                    overflow: hidden;
                }
                .srv-hero::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background:
                        radial-gradient(ellipse at 80% 30%, rgba(201,143,111,0.09) 0%, transparent 55%),
                        radial-gradient(ellipse at 10% 70%, rgba(140,154,122,0.07) 0%, transparent 45%);
                    pointer-events: none;
                }
                .srv-hero-eyebrow {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.6rem;
                    font-size: 0.72rem;
                    letter-spacing: 0.28em;
                    text-transform: uppercase;
                    color: #C98F6F;
                    font-weight: 500;
                    margin-bottom: 1.5rem;
                }
                .srv-hero-eyebrow::before, .srv-hero-eyebrow::after {
                    content: '';
                    display: block;
                    width: 28px;
                    height: 1px;
                    background: #C98F6F;
                    opacity: 0.55;
                }
                .srv-hero-title {
                    font-family: 'Cormorant Garamond', serif;
                    font-size: clamp(2.5rem, 5.5vw, 4rem);
                    font-weight: 400;
                    line-height: 1.18;
                    color: #4B3425;
                    margin-bottom: 1.5rem;
                    font-style: italic;
                }
                .srv-hero-sub {
                    font-size: 1.1rem;
                    color: #5A5148;
                    line-height: 1.85;
                    max-width: 620px;
                    margin: 0 auto;
                }

                /* ── SERVICE CARDS ── */
                .srv-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 2.5rem;
                    padding: 4rem 0;
                }
                .srv-card {
                    border-radius: 28px 28px 20px 20px;
                    padding: 3rem 2.75rem;
                    border: 1px solid rgba(220, 199, 170, 0.55);
                    box-shadow: 0 12px 48px rgba(75, 52, 37, 0.06), 0 2px 8px rgba(75,52,37, 0.03);
                    position: relative;
                    overflow: hidden;
                    transition: transform 0.6s cubic-bezier(0.23,1,0.32,1), box-shadow 0.6s cubic-bezier(0.23,1,0.32,1);
                    display: flex;
                    flex-direction: column;
                }
                .srv-card:hover {
                    transform: translateY(-8px);
                    box-shadow: 0 32px 72px rgba(75, 52, 37, 0.11), 0 4px 16px rgba(75,52,37,0.05);
                }
                /* Arch top accent */
                .srv-card::before {
                    content: '';
                    position: absolute;
                    top: 0; left: 0; right: 0;
                    height: 4px;
                    border-radius: 28px 28px 0 0;
                }
                /* Subtle paper grain overlay */
                .srv-card::after {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
                    pointer-events: none;
                    z-index: 0;
                }
                .srv-card > * { position: relative; z-index: 1; }

                /* Odd cards shift slightly for stagger */
                .srv-card:nth-child(odd) { margin-top: 0; }
                .srv-card:nth-child(even) { margin-top: 2.5rem; }

                /* Journey label tag */
                .srv-journey-tag {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.4rem;
                    padding: 0.3rem 0.9rem;
                    border-radius: 999px;
                    font-size: 0.7rem;
                    letter-spacing: 0.18em;
                    text-transform: uppercase;
                    font-weight: 500;
                    margin-bottom: 1.5rem;
                }
                .srv-card-title {
                    font-family: 'Cormorant Garamond', serif;
                    font-size: clamp(1.6rem, 2.5vw, 2.1rem);
                    font-weight: 400;
                    color: #4B3425;
                    line-height: 1.2;
                    margin-bottom: 1rem;
                }
                .srv-card-desc {
                    font-size: 1rem;
                    color: #5A5148;
                    line-height: 1.85;
                    margin-bottom: 0;
                }
                .srv-ideal-label {
                    font-size: 0.72rem;
                    letter-spacing: 0.18em;
                    text-transform: uppercase;
                    font-weight: 600;
                    margin-bottom: 0.4rem;
                }
                .srv-ideal-text {
                    font-size: 0.92rem;
                    color: #6A6158;
                    line-height: 1.6;
                    font-style: italic;
                }
                .srv-outcome-item {
                    display: flex;
                    align-items: center;
                    gap: 0.65rem;
                    margin-bottom: 0.55rem;
                    font-size: 0.93rem;
                    color: #5A5148;
                }
                .srv-outcome-dot {
                    width: 6px;
                    height: 6px;
                    border-radius: 50%;
                    flex-shrink: 0;
                }
                .srv-cta-btn {
                    display: inline-block;
                    margin-top: auto;
                    padding: 0.95rem 2.25rem;
                    border-radius: 999px;
                    font-size: 0.85rem;
                    letter-spacing: 0.1em;
                    text-transform: uppercase;
                    text-decoration: none;
                    font-weight: 500;
                    border: 1.5px solid;
                    transition: all 0.4s ease;
                    text-align: center;
                }
                .srv-cta-btn:hover {
                    transform: scale(1.03);
                }

                /* ── SANCTUARY BANNER ── */
                .srv-sanctuary {
                    background: linear-gradient(160deg, #EFE4D2 0%, #DCC7AA 45%, #E8DAC8 80%, #EFE4D2 100%);
                    padding: 6rem 0;
                    position: relative;
                    overflow: hidden;
                    text-align: center;
                    border-top: 1px solid rgba(216,199,170,0.6);
                }
                .srv-sanctuary::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background:
                        radial-gradient(ellipse at 30% 50%, rgba(201,143,111,0.12) 0%, transparent 55%),
                        radial-gradient(ellipse at 75% 30%, rgba(140,154,122,0.08) 0%, transparent 45%);
                    pointer-events: none;
                }

                /* ── MIDDLE DIVIDER BAND ── */
                .srv-divider-band {
                    background: linear-gradient(to right, #F7F2EA, #EFE4D2, #F7F2EA);
                    padding: 2.5rem 0;
                    text-align: center;
                    position: relative;
                    overflow: hidden;
                }

                /* ── RESPONSIVE ── */
                @media (max-width: 860px) {
                    .srv-grid {
                        grid-template-columns: 1fr;
                        gap: 2rem;
                    }
                    .srv-card:nth-child(even) { margin-top: 0; }
                    .srv-hero-title { text-align: center; }
                    .srv-hero-eyebrow { justify-content: center; width: 100%; }
                }
                @media (max-width: 540px) {
                    .srv-card { padding: 2.25rem 1.75rem; }
                }
            `}} />

            {/* ── HERO ─────────────────────────────────────────────────── */}
            <section className="srv-hero paper-texture">
                {/* Background botanical accents */}
                <div style={{ position: 'absolute', top: '-5%', right: '-2%', opacity: 0.06, color: '#C98F6F', zIndex: 0, pointerEvents: 'none' }}>
                    <BotanicalVine style={{ transform: 'scale(2.5) rotate(-20deg)' }} />
                </div>
                <div style={{ position: 'absolute', bottom: '-5%', left: '-2%', opacity: 0.05, color: '#7D876D', zIndex: 0, pointerEvents: 'none' }}>
                    <KolamPattern style={{ transform: 'scale(3)' }} />
                </div>

                <div className="container text-center" style={{ maxWidth: '750px', position: 'relative', zIndex: 1 }}>
                    <div className="srv-hero-eyebrow" style={{ justifyContent: 'center' }}>Our Offerings</div>

                    <h1 className="srv-hero-title">
                        Therapeutic Services,<br />
                        <em style={{ color: '#C98F6F' }}>crafted for your healing.</em>
                    </h1>

                    <DividerLine />

                    <p className="srv-hero-sub">
                        We offer comprehensive mental health support tailored to your unique journey — grounded in evidence-based practices, cultural compassion, and profound human understanding.
                    </p>
                </div>
            </section>

            {/* ── SERVICES GRID ─────────────────────────────────────────── */}
            <section className="paper-texture" style={{ background: 'linear-gradient(180deg, #F7F2EA 0%, #EFE4D2 50%, #F7F2EA 100%)', position: 'relative', overflow: 'hidden' }}>
                {/* Ghost Kolam background */}
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', opacity: 0.03, color: '#C98F6F', pointerEvents: 'none' }}>
                    <KolamPattern style={{ transform: 'scale(8)' }} />
                </div>

                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    {/* Journey flow label */}
                    <div style={{ textAlign: 'center', paddingTop: '1rem' }}>
                        <p style={{ fontSize: '0.72rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#7D876D', margin: 0 }}>
                            A Guided Healing Journey
                        </p>
                    </div>

                    <div className="srv-grid">
                        {services.map((service: any, index: number) => {
                            const theme = cardThemes[index % cardThemes.length];
                            return (
                                <div
                                    key={service._id}
                                    id={service.slug?.current || service._id}
                                    className="srv-card"
                                    style={{
                                        background: theme.bg,
                                        ['--card-accent' as any]: theme.accent,
                                    }}
                                >
                                    {/* Top accent bar */}
                                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: `linear-gradient(to right, ${theme.borderTop}, transparent)`, borderRadius: '28px 28px 0 0' }} />

                                    {/* Journey stage tag */}
                                    <div className="srv-journey-tag" style={{ background: theme.tagBg, color: theme.tagColor }}>
                                        <span>{theme.emoji}</span>
                                        <span>{theme.journeyLabel}</span>
                                    </div>

                                    {/* Title */}
                                    <h2 className="srv-card-title">{service.title}</h2>

                                    {/* Description */}
                                    <p className="srv-card-desc" style={{ marginBottom: '1.5rem' }}>{service.shortDescription}</p>

                                    {/* Lotus mini divider */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0.5rem 0 1.25rem' }}>
                                        <div style={{ flex: 1, height: '1px', background: `linear-gradient(to right, ${theme.accent}44, transparent)` }} />
                                        <svg width="16" height="16" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                                            <ellipse cx="16" cy="16" rx="4" ry="7.5" fill={theme.accent} opacity="0.6" />
                                            <ellipse cx="16" cy="16" rx="4" ry="7.5" fill={theme.accent} opacity="0.35" transform="rotate(60 16 16)" />
                                            <ellipse cx="16" cy="16" rx="4" ry="7.5" fill={theme.accent} opacity="0.35" transform="rotate(120 16 16)" />
                                            <circle cx="16" cy="16" r="3" fill={theme.accent} opacity="0.85" />
                                        </svg>
                                        <div style={{ flex: 1, height: '1px', background: `linear-gradient(to left, ${theme.accent}44, transparent)` }} />
                                    </div>

                                    {/* Ideal for */}
                                    {service.concerns && (
                                        <div style={{ marginBottom: '1.25rem' }}>
                                            <p className="srv-ideal-label" style={{ color: theme.accent }}>Ideal for</p>
                                            <p className="srv-ideal-text">{service.concerns}</p>
                                        </div>
                                    )}

                                    {/* Outcomes */}
                                    {service.outcomes && service.outcomes.length > 0 && (
                                        <div style={{ marginBottom: '2rem' }}>
                                            <p className="srv-ideal-label" style={{ color: theme.accent, marginBottom: '0.75rem' }}>What you may experience</p>
                                            {service.outcomes.map((outcome: string, i: number) => (
                                                <div key={i} className="srv-outcome-item">
                                                    <div className="srv-outcome-dot" style={{ background: theme.accent, opacity: 0.75 }} />
                                                    {outcome}
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* CTA */}
                                    <div style={{ marginTop: 'auto', paddingTop: '1.5rem' }}>
                                        <Link
                                            href="/booking"
                                            className="srv-cta-btn"
                                            style={{
                                                borderColor: theme.accent,
                                                color: theme.accent,
                                                background: `${theme.tagBg}`,
                                                width: '100%',
                                            }}
                                        >
                                            {service.ctaText || 'Begin This Journey'}
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── SANCTUARY BANNER ─────────────────────────────────────── */}
            <section className="srv-sanctuary paper-texture">
                {/* Faint botanical background decoration */}
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.04, color: '#C98F6F', pointerEvents: 'none' }}>
                    <LotusCurve style={{ transform: 'scale(8)' }} />
                </div>

                <div className="container" style={{ maxWidth: '700px', position: 'relative', zIndex: 1 }}>
                    {/* Lotus marker */}
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                        <LotusMarker />
                    </div>

                    <p style={{ fontSize: '0.72rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#C98F6F', marginBottom: '1.25rem' }}>
                        Find Your Path
                    </p>

                    <h2 style={{
                        fontFamily: 'Cormorant Garamond, serif',
                        fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
                        fontWeight: 400,
                        color: '#F7F2EA',
                        lineHeight: 1.35,
                        marginBottom: '1.5rem',
                        fontStyle: 'italic',
                    }}>
                        Not sure which service is right for you?
                    </h2>

                    <p style={{ fontSize: '1.05rem', color: 'rgba(247,242,234,0.72)', lineHeight: 1.8, marginBottom: '2.5rem', maxWidth: '560px', margin: '0 auto 2.5rem' }}>
                        Finding the right support can feel overwhelming. We offer a gentle 15-minute consultation to listen, understand, and guide you toward the right path — at no cost.
                    </p>

                    {/* Dual CTAs */}
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link
                            href="/contact"
                            style={{
                                display: 'inline-block',
                                padding: '1.1rem 2.75rem',
                                borderRadius: '999px',
                                background: 'rgba(201,143,111,0.85)',
                                color: '#fff',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                letterSpacing: '0.08em',
                                fontWeight: 500,
                                border: '1px solid rgba(201,143,111,0.5)',
                                transition: 'all 0.4s ease',
                            }}
                        >
                            Free Consultation
                        </Link>
                        <Link
                            href="/booking"
                            style={{
                                display: 'inline-block',
                                padding: '1.1rem 2.75rem',
                                borderRadius: '999px',
                                background: 'transparent',
                                color: '#F7F2EA',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                letterSpacing: '0.08em',
                                fontWeight: 500,
                                border: '1px solid rgba(247,242,234,0.3)',
                                transition: 'all 0.4s ease',
                            }}
                        >
                            Book a Session
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
