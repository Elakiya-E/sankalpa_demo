import { Heart, Award, BookOpen, Leaf } from 'lucide-react';
import ArchPortrait from '@/components/ArchPortrait';
import { safeFetch } from '@/sanity/lib/client';
import { aboutPageQuery } from '@/sanity/lib/queries';
import { PortableText } from '@portabletext/react';
import Link from 'next/link';

const portableTextComponents = {
    block: {
        normal: ({ children }: any) => <p className="mb-4">{children}</p>,
        h2: ({ children }: any) => <h2 className="mb-6">{children}</h2>,
    }
};

// Inline lotus petal SVG
const LotusLine = () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '1.5rem 0' }}>
        <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, #C98F6F55)' }} />
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <ellipse cx="14" cy="14" rx="3.5" ry="6.5" fill="#C98F6F" opacity="0.6" />
            <ellipse cx="14" cy="14" rx="3.5" ry="6.5" fill="#C98F6F" opacity="0.4" transform="rotate(60 14 14)" />
            <ellipse cx="14" cy="14" rx="3.5" ry="6.5" fill="#C98F6F" opacity="0.4" transform="rotate(120 14 14)" />
            <circle cx="14" cy="14" r="2.5" fill="#C98F6F" opacity="0.85" />
        </svg>
        <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, transparent, #C98F6F55)' }} />
    </div>
);

// Botanical vine accent SVG
const LeafAccent = () => (
    <svg width="80" height="40" viewBox="0 0 80 40" fill="none" aria-hidden="true" style={{ opacity: 0.3 }}>
        <path d="M2 20 Q20 5 40 20 Q60 35 78 20" stroke="#7D876D" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <ellipse cx="15" cy="13" rx="6" ry="3.5" fill="#7D876D" transform="rotate(-30 15 13)" />
        <ellipse cx="40" cy="26" rx="6" ry="3.5" fill="#7D876D" transform="rotate(20 40 26)" />
        <ellipse cx="65" cy="13" rx="6" ry="3.5" fill="#7D876D" transform="rotate(-20 65 13)" />
    </svg>
);

export default async function AboutPage() {
    let data = null;
    try {
        data = await safeFetch(aboutPageQuery);
    } catch (error) {
        console.error("About page data fetch failed:", error);
    }

    const content = {
        title: data?.title || "Compassionate care grounded in professional excellence.",
        biography: data?.biography,
        aboutImage: data?.aboutImage || "/images/portrait.png",
        credentials: data?.credentials || [
            "Master of Science in Psychology",
            "Registered Counselor with [Local Board]",
            "Certified in Trauma-Informed Care",
            "10+ Years of Clinical Experience"
        ],
        philosophy: data?.philosophy,
    };

    return (
        <>
            <style dangerouslySetInnerHTML={{
                __html: `
                /* Hero Section */
                .about-hero {
                    background: linear-gradient(160deg, #F7F2EA 0%, #EFE4D2 55%, #F7F2EA 100%);
                    position: relative;
                    overflow: hidden;
                    padding-top: 5rem;
                    padding-bottom: 5rem;
                }
                .about-hero::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background-image:
                        radial-gradient(ellipse at 70% 40%, rgba(201,143,111,0.08) 0%, transparent 55%),
                        radial-gradient(ellipse at 15% 70%, rgba(140,154,122,0.07) 0%, transparent 45%);
                    pointer-events: none;
                }

                /* Arch portrait frame */
                .arch-frame-outer {
                    position: relative;
                    width: 100%;
                    max-width: 400px;
                    margin: 0 auto;
                }
                .arch-frame-bg-layer {
                    position: absolute;
                    top: 16px; left: 16px; right: -16px; bottom: -16px;
                    background: linear-gradient(135deg, #DCC7AA, #C9A98A);
                    border-radius: 160px 160px 32px 32px;
                    z-index: 0;
                    opacity: 0.55;
                }
                .arch-frame-mid-layer {
                    position: absolute;
                    top: 8px; left: 8px; right: -8px; bottom: -8px;
                    background: linear-gradient(160deg, #EFE4D2, #DCC7AA);
                    border-radius: 160px 160px 28px 28px;
                    z-index: 1;
                    opacity: 0.7;
                    border: 1px solid rgba(216,204,190,0.5);
                }
                .arch-frame-img {
                    position: relative;
                    z-index: 2;
                    width: 100%;
                    aspect-ratio: 3/4;
                    border-radius: 155px 155px 24px 24px;
                    overflow: hidden;
                    border: 1.5px solid rgba(216,204,190,0.6);
                    box-shadow: 0 20px 60px rgba(75,52,37,0.12), 0 4px 16px rgba(75,52,37,0.06);
                }
                .arch-frame-img img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: center top;
                }
                /* Botanical vine decorations around frame */
                .vine-top-left {
                    position: absolute;
                    top: -20px; left: -30px;
                    z-index: 3;
                    transform: rotate(-15deg);
                }
                .vine-bottom-right {
                    position: absolute;
                    bottom: -15px; right: -25px;
                    z-index: 3;
                    transform: rotate(160deg);
                }

                /* Name signature treatment */
                .therapist-name-sig {
                    font-family: 'Cormorant Garamond', serif;
                    font-size: 1.75rem;
                    font-weight: 400;
                    color: #4B3425;
                    letter-spacing: 0.04em;
                    margin-top: 1.5rem;
                    text-align: center;
                    font-style: italic;
                }
                .therapist-name-sig span {
                    display: block;
                    font-size: 0.75rem;
                    font-family: 'DM Sans', sans-serif;
                    font-style: normal;
                    letter-spacing: 0.2em;
                    text-transform: uppercase;
                    color: #C98F6F;
                    margin-top: 0.25rem;
                }

                /* Left content */
                .about-left-eyebrow {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.6rem;
                    font-size: 0.75rem;
                    letter-spacing: 0.25em;
                    text-transform: uppercase;
                    color: #C98F6F;
                    font-weight: 500;
                    margin-bottom: 1.5rem;
                }
                .about-left-eyebrow::before {
                    content: '';
                    display: block;
                    width: 28px;
                    height: 1px;
                    background: #C98F6F;
                    opacity: 0.6;
                }

                .about-main-title {
                    font-family: 'Cormorant Garamond', serif;
                    font-size: clamp(2rem, 4vw, 3rem);
                    font-weight: 400;
                    line-height: 1.2;
                    color: #4B3425;
                    margin-bottom: 0;
                }
                .about-main-title em {
                    color: #C98F6F;
                    font-style: italic;
                }

                .about-bio-text {
                    font-size: 1.05rem;
                    color: #5A5148;
                    line-height: 1.9;
                    margin-bottom: 1rem;
                }

                /* Sanskrit/healing quote accent */
                .healing-quote-accent {
                    padding: 1.25rem 1.75rem;
                    border-left: 2px solid #C98F6F;
                    background: linear-gradient(to right, rgba(201,143,111,0.06), transparent);
                    border-radius: 0 12px 12px 0;
                    margin: 1.5rem 0;
                }
                .healing-quote-accent p {
                    font-family: 'Cormorant Garamond', serif;
                    font-size: 1.15rem;
                    font-style: italic;
                    color: #4B3425;
                    margin: 0;
                    line-height: 1.7;
                    opacity: 0.85;
                }
                .healing-quote-accent small {
                    display: block;
                    font-size: 0.7rem;
                    letter-spacing: 0.18em;
                    text-transform: uppercase;
                    color: #C98F6F;
                    margin-top: 0.4rem;
                    opacity: 0.8;
                }

                /* Philosophy section */
                .philosophy-section {
                    background: linear-gradient(180deg, #F7F2EA 0%, #EFE4D2 50%, #F7F2EA 100%);
                    position: relative;
                    overflow: hidden;
                }
                .philosophy-section::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background-image: radial-gradient(circle at 80% 20%, rgba(140,154,122,0.07) 0%, transparent 50%);
                    pointer-events: none;
                }

                /* Credential cards - sanctuary style */
                .credential-sanctuary {
                    border-radius: 20px;
                    padding: 2rem;
                    border: 1px solid rgba(216,204,190,0.6);
                    box-shadow: 0 8px 32px rgba(75,52,37,0.05);
                    transition: transform 0.5s ease, box-shadow 0.5s ease;
                    position: relative;
                    overflow: hidden;
                }
                .credential-sanctuary:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 16px 48px rgba(75,52,37,0.09);
                }
                .credential-sanctuary::before {
                    content: '';
                    position: absolute;
                    top: 0; left: 0; right: 0;
                    height: 3px;
                    background: linear-gradient(to right, #C98F6F, #7D876D);
                    opacity: 0.6;
                }

                .cred-icon-wrap {
                    width: 44px;
                    height: 44px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, rgba(201,143,111,0.15), rgba(140,154,122,0.1));
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-bottom: 1rem;
                    border: 1px solid rgba(201,143,111,0.2);
                }

                .cred-item {
                    display: flex;
                    align-items: baseline;
                    gap: 0.5rem;
                    margin-bottom: 0.6rem;
                    font-size: 0.95rem;
                    color: #5A5148;
                    line-height: 1.5;
                }
                .cred-item::before {
                    content: '◈';
                    color: #C98F6F;
                    font-size: 0.6rem;
                    flex-shrink: 0;
                    margin-top: 3px;
                }

                /* Value banner */
                .value-banner {
                    background: linear-gradient(135deg, #F7F2EA 0%, #EFE4D2 60%, #F7F2EA 100%);
                    position: relative;
                    overflow: hidden;
                    border-top: 1px solid rgba(216,204,190,0.4);
                }
                .value-banner::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E");
                    pointer-events: none;
                }
                .value-banner::after {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background: radial-gradient(ellipse at center, rgba(201,143,111,0.12) 0%, transparent 70%);
                    pointer-events: none;
                }

                /* Responsive */
                @media (max-width: 768px) {
                    .about-hero { padding-top: 4rem; }
                    .about-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
                    .arch-frame-outer { max-width: 280px; }
                    .about-right { order: -1; }
                }
            `}} />

            {/* ── HERO ───────────────────────────────────── */}
            <section className="about-hero paper-texture">
                <div className="container about-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }}>

                    {/* LEFT: Content */}
                    <div style={{ animation: 'fadeInUp 1s ease-out 0.2s both' }}>
                        <div className="about-left-eyebrow">Meet the Therapist</div>

                        <h1 className="about-main-title">
                            {content.title.split("professional")[0]}
                            <em>professional</em>
                            {content.title.split("professional")[1] || " excellence."}
                        </h1>

                        <LotusLine />



                        <div style={{ marginTop: '1.5rem' }}>
                            {content.biography ? (
                                <PortableText value={content.biography} components={portableTextComponents} />
                            ) : (
                                <>
                                    <p className="about-bio-text">
                                        I am dedicated to helping individuals and couples navigate their most challenging seasons with clarity, compassion, and deep cultural sensitivity. My practice is built on the belief that everyone deserves a sacred space to be truly heard.
                                    </p>
                                    <p className="about-bio-text">
                                        Drawing from both modern evidence-based therapy and the timeless wisdom of Eastern healing traditions, I offer a uniquely integrative approach to emotional well-being.
                                    </p>
                                </>
                            )}
                        </div>

                        <LotusLine />

                        <Link href="/booking" className="btn btn-primary" style={{ marginTop: '0.5rem', padding: '1.1rem 2.75rem', fontSize: '0.95rem', letterSpacing: '0.04em' }}>
                            Begin Your Journey
                        </Link>
                    </div>

                    {/* RIGHT: Arched Portrait Frame */}
                    <div className="about-right" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', animation: 'fadeIn 1.2s ease-out 0.4s both' }}>
                        <div className="arch-frame-outer">
                            {/* Layered background depth */}
                            <div className="arch-frame-bg-layer" />
                            <div className="arch-frame-mid-layer" />

                            {/* Botanical vine decorations */}
                            <div className="vine-top-left">
                                <LeafAccent />
                            </div>
                            <div className="vine-bottom-right">
                                <LeafAccent />
                            </div>

                            {/* Main image in arch */}
                            <ArchPortrait src={content.aboutImage} alt="Your Therapist" />
                        </div>

                        {/* Signature-style name treatment */}
                        <div className="therapist-name-sig animate-breathe">
                            Dr. Priya Krishnamurthy
                            <span>Licensed Therapist · Sankalpa Care</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── PHILOSOPHY + CREDENTIALS ───────────────── */}
            <section className="philosophy-section paper-texture" style={{ padding: '5rem 0' }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>

                    {/* Approach */}
                    <div>
                        <div className="about-left-eyebrow">My Approach</div>
                        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: '#4B3425', fontWeight: 400, lineHeight: 1.25, marginBottom: '1.5rem' }}>
                            Where modern science meets<br /><em style={{ color: '#C98F6F' }}>ancient wisdom</em>
                        </h2>

                        {content.philosophy ? (
                            <PortableText value={content.philosophy} components={portableTextComponents} />
                        ) : (
                            <>
                                <p style={{ fontSize: '1.05rem', color: '#5A5148', lineHeight: 1.85, marginBottom: '1rem' }}>
                                    My therapeutic philosophy is integrative — I draw from Cognitive Behavioral Therapy, Psychodynamic therapy, Mindfulness-based techniques, and Indian healing traditions to tailor every journey to your unique needs.
                                </p>
                                <p style={{ fontSize: '1.05rem', color: '#5A5148', lineHeight: 1.85, marginBottom: '1rem' }}>
                                    I believe the therapeutic relationship is the most important factor in healing. I strive to create an environment of radical empathy — a space where you feel safe enough to explore the depths of your experience without judgment.
                                </p>
                            </>
                        )}

                        {/* Three pillars */}
                        <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {[
                                { icon: '🌿', label: 'Integrative', text: 'Blending evidence-based and holistic Eastern modalities' },
                                { icon: '🪷', label: 'Culturally Rooted', text: 'Honoring your South Asian identity and lived experience' },
                                { icon: '🌱', label: 'Trauma-Informed', text: 'Pacing your healing with safety, choice, and deep respect' },
                            ].map((p, i) => (
                                <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', padding: '1rem 1.25rem', background: 'linear-gradient(to right, rgba(201,143,111,0.05), transparent)', borderRadius: '12px', border: '1px solid rgba(216,204,190,0.5)' }}>
                                    <span style={{ fontSize: '1.4rem', lineHeight: 1 }}>{p.icon}</span>
                                    <div>
                                        <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: '#4B3425', fontWeight: 500, margin: 0, marginBottom: '0.2rem' }}>{p.label}</p>
                                        <p style={{ fontSize: '0.9rem', color: '#7D7268', margin: 0, lineHeight: 1.5 }}>{p.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Credentials stack */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div className="credential-sanctuary" style={{ background: 'linear-gradient(160deg, #F7F2EA, #EFE4D2)' }}>
                            <div className="cred-icon-wrap">
                                <Award size={20} color="#C98F6F" />
                            </div>
                            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: '#4B3425', fontWeight: 400, marginBottom: '1rem' }}>Education & Credentials</h3>
                            <div>
                                {content.credentials.map((cred: string, i: number) => (
                                    <div key={i} className="cred-item">{cred}</div>
                                ))}
                            </div>
                        </div>

                        <div className="credential-sanctuary" style={{ background: 'linear-gradient(160deg, #EFE4D2, #DCC7AA)' }}>
                            <div className="cred-icon-wrap">
                                <BookOpen size={20} color="#7D876D" />
                            </div>
                            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: '#4B3425', fontWeight: 400, marginBottom: '1rem' }}>Areas of Specialization</h3>
                            <div>
                                {['Complex Trauma & PTSD', 'Anxiety & Mood Disorders', 'Relationship & Couples Dynamics', 'Adolescent Mental Health', 'South Asian Identity & Cultural Stress'].map((s, i) => (
                                    <div key={i} className="cred-item">{s}</div>
                                ))}
                            </div>
                        </div>

                        <div className="credential-sanctuary" style={{ background: 'linear-gradient(160deg, rgba(140,154,122,0.12), rgba(125,135,109,0.06))' }}>
                            <div className="cred-icon-wrap" style={{ background: 'rgba(140,154,122,0.15)' }}>
                                <Leaf size={20} color="#7D876D" />
                            </div>
                            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: '#4B3425', fontWeight: 400, marginBottom: '0.5rem' }}>Languages</h3>
                            <p style={{ fontSize: '0.95rem', color: '#5A5148', margin: 0, lineHeight: 1.6 }}>
                                Sessions available in <strong style={{ color: '#4B3425' }}>English, Tamil</strong>, and <strong style={{ color: '#4B3425' }}>Hindi</strong>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── VALUE STATEMENT ────────────────────────── */}
            <section className="value-banner paper-texture" style={{ padding: '6rem 0', textAlign: 'center' }}>
                {/* Ambient glow circle */}
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '600px', height: '300px', background: 'radial-gradient(ellipse, rgba(201,143,111,0.1) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />

                <div className="container" style={{ maxWidth: '760px', position: 'relative', zIndex: 1 }}>
                    {/* Lotus marker */}
                    <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                        <svg width="40" height="40" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                            <ellipse cx="14" cy="14" rx="3.5" ry="6.5" fill="#C98F6F" opacity="0.7" />
                            <ellipse cx="14" cy="14" rx="3.5" ry="6.5" fill="#C98F6F" opacity="0.4" transform="rotate(60 14 14)" />
                            <ellipse cx="14" cy="14" rx="3.5" ry="6.5" fill="#C98F6F" opacity="0.4" transform="rotate(120 14 14)" />
                            <circle cx="14" cy="14" r="2.5" fill="#C98F6F" opacity="0.9" />
                        </svg>
                    </div>

                    <p style={{ fontSize: '0.72rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#C98F6F', marginBottom: '1.5rem', opacity: 0.9 }}>A Personal Commitment</p>

                    <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 400, color: '#4B3425', lineHeight: 1.35, marginBottom: '1.75rem', fontStyle: 'italic' }}>
                        "Healing is not about becoming someone else — it is about returning to who you were always meant to be, before the world told you otherwise."
                    </h2>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
                        <div style={{ height: '1px', width: '40px', background: 'linear-gradient(to right, transparent, #C98F6F)' }} />
                        <p style={{ margin: 0, fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C98F6F', opacity: 0.85 }}>Dr. Priya Krishnamurthy</p>
                        <div style={{ height: '1px', width: '40px', background: 'linear-gradient(to left, transparent, #C98F6F)' }} />
                    </div>

                    <Link href="/booking" className="btn" style={{ backgroundColor: 'rgba(201,143,111,0.9)', color: 'white', border: '1px solid rgba(201,143,111,0.5)', padding: '1.1rem 3rem', fontSize: '0.95rem', letterSpacing: '0.06em' }}>
                        Begin Your Sacred Journey
                    </Link>
                </div>
            </section>
        </>
    );
}
