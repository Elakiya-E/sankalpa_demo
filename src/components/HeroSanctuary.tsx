// Using standard anchor tags for navigation


/* ═══════════════════════════════════════════════════════════════════
   HeroSanctuary — "A Digital Healing Sanctuary"

   Cinematic, Indian-inspired editorial hero for Sankalpa Care.
   Temple-arch framing · kolam geometry · breathing lotus ·
   editorial typography · floating journal card · meditative motion.
   ═══════════════════════════════════════════════════════════════════ */

// ── Inline SVG Decorations ──────────────────────────────────────

const LotusPetal = ({ size = 80 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
        {[0, 30, 60, 90, 120, 150].map((angle) => (
            <ellipse
                key={angle}
                cx="60" cy="60" rx="10" ry="26"
                fill="currentColor"
                opacity={angle === 0 ? 0.65 : 0.4}
                transform={`rotate(${angle} 60 60)`}
            />
        ))}
        <circle cx="60" cy="60" r="7" fill="currentColor" opacity="0.85" />
    </svg>
);

const KolamFlowLine = () => (
    <svg viewBox="0 0 1200 36" fill="none" aria-hidden="true" style={{ width: '100%', display: 'block' }}>
        <path
            d="M0 18 Q75 4 150 18 T300 18 T450 18 T600 18 T750 18 T900 18 T1050 18 T1200 18"
            stroke="currentColor" strokeWidth="0.6" fill="none" strokeDasharray="5 4" opacity="0.3"
        />
        {[150, 300, 450, 600, 750, 900, 1050].map((x) => (
            <circle key={x} cx={x} cy="18" r={x === 600 ? 3.5 : 2} fill="currentColor" opacity={x === 600 ? 0.5 : 0.25} />
        ))}
    </svg>
);

const VineShadow = () => (
    <svg viewBox="0 0 100 500" fill="none" aria-hidden="true" style={{ width: '100%', height: '100%' }}>
        <path
            d="M50 0 Q40 55 62 110 Q84 165 45 230 Q6 295 55 365 Q104 435 50 500"
            stroke="currentColor" strokeWidth="1" fill="none"
        />
        <ellipse cx="64" cy="75" rx="15" ry="7" fill="currentColor" opacity="0.55" transform="rotate(-28 64 75)" />
        <ellipse cx="38" cy="170" rx="13" ry="6" fill="currentColor" opacity="0.45" transform="rotate(22 38 170)" />
        <ellipse cx="68" cy="290" rx="16" ry="7" fill="currentColor" opacity="0.5" transform="rotate(-18 68 290)" />
        <ellipse cx="40" cy="410" rx="13" ry="6" fill="currentColor" opacity="0.4" transform="rotate(24 40 410)" />
    </svg>
);

// ── Props ───────────────────────────────────────────────────────

interface HeroSanctuaryProps {
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    subtitle: string;
    ctaText?: string;
    secondaryCtaText?: string;
}


// ── Styles ──────────────────────────────────────────────────────

const heroStyles = `
/* ═══════════════════════════════════════════
   SANCTUARY HERO
   ═══════════════════════════════════════════ */

/* ── Base ── */
.sh {
  position: relative;
  /* Reduced height for a tighter hero section */
  min-height: clamp(400px, 70vh, 600px);
  overflow: hidden;
  display: flex;
  align-items: center;
  background: #F7F2EA;
  /* Slightly less top and bottom padding */
  padding: 2rem 0 1rem;
}

.sh::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    165deg,
    #F7F2EA 0%,
    rgba(239,228,210,0.7) 28%,
    rgba(247,242,234,0.85) 52%,
    rgba(239,228,210,0.5) 78%,
    #F7F2EA 100%
  );
  z-index: 0;
}

/* ── Sanctuary Background Image ── */
.sh-bg-image {
  position: absolute;
  inset: 0;
  background-image: url('/images/san.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  opacity: 0.4;
  z-index: 1;
  pointer-events: none;
}
.sh-bg-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to right,
    rgba(247, 242, 234, 0.25) 0%,
    rgba(247, 242, 234, 0.1) 50%,
    rgba(247, 242, 234, 0.02) 100%
  );
  backdrop-filter: blur(2px);
  z-index: 2;
  pointer-events: none;
}

/* ── Grain Texture ── */
.sh-grain {
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='0.035'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 3;
}

/* ── Watercolor Washes ── */
.sh-wash {
  position: absolute;
  filter: blur(80px);
  pointer-events: none;
  z-index: 1;
}
.sh-wash--terra {
  top: -15%; left: -10%;
  width: 55%; height: 55%;
  border-radius: 42% 58% 48% 52% / 53% 42% 58% 47%;
  background: radial-gradient(ellipse, rgba(201,143,111,0.14) 0%, transparent 70%);
  animation: sh-drift 28s ease-in-out infinite;
}
.sh-wash--sage {
  bottom: -15%; right: -8%;
  width: 48%; height: 48%;
  border-radius: 35% 65% 45% 55% / 58% 32% 68% 42%;
  background: radial-gradient(ellipse, rgba(140,154,122,0.1) 0%, transparent 70%);
  animation: sh-drift 34s ease-in-out infinite reverse;
}
.sh-wash--lotus {
  top: 25%; right: 20%;
  width: 30%; height: 30%;
  border-radius: 55% 45% 52% 48% / 45% 55% 45% 55%;
  background: radial-gradient(ellipse, rgba(216,183,166,0.1) 0%, transparent 65%);
  animation: sh-drift 22s ease-in-out infinite 4s;
}

/* ── Botanical Vine Shadows ── */
.sh-vine {
  position: absolute;
  pointer-events: none;
  z-index: 2;
}
.sh-vine--left {
  bottom: 0; left: -10px;
  width: 120px; height: 450px;
  color: #7D876D;
  opacity: 0.08;
}
.sh-vine--right {
  top: 0; right: -5px;
  width: 100px; height: 400px;
  color: #C98F6F;
  opacity: 0.06;
  transform: scaleX(-1);
}

/* ── Kolam Threshold ── */
.sh-kolam-top {
  position: absolute;
  top: clamp(15px, 3vh, 50px);
  left: 5%; width: 90%;
  color: #C98F6F;
  z-index: 3;
  opacity: 0;
  animation: sh-fade 2s ease 0.5s both;
}

/* ── Main Layout ── */
.sh-layout {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 clamp(1.5rem, 5vw, 3rem);
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: clamp(0.5rem, 2vw, 2rem);
  align-items: center;
}


/* ── Editorial Column ── */
.sh-editorial { position: relative; z-index: 2; }

/* Eyebrow */
.sh-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.7rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: #C98F6F;
  font-weight: 500;
  margin-bottom: 1.5rem;
  opacity: 0;
  animation: sh-up 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both;
}
.sh-eyebrow__line {
  display: block;
  width: 40px; height: 1px;
  background: linear-gradient(to right, transparent, currentColor);
  opacity: 0.5;
}
.sh-eyebrow__line--rev {
  background: linear-gradient(to left, transparent, currentColor);
}

/* ── Title ── */
.sh-title {
  font-family: 'Cormorant Garamond', serif;
  margin: 0 0 0.5rem;
  line-height: 1;
  display: flex;
  flex-direction: column;
}
.sh-title__w { display: block; opacity: 0; }

.sh-title__w--1 {
  font-size: clamp(2.8rem, 7vw, 5.5rem);
  font-weight: 300;
  color: #35281F; /* Darker for better contrast */
  letter-spacing: -0.02em;
  animation: sh-up 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.5s both;
}
.sh-title__w--2 {
  font-size: clamp(3.2rem, 8vw, 6rem);
  font-weight: 400;
  font-style: italic;
  color: #C98F6F;
  letter-spacing: -0.01em;
  padding-left: clamp(1rem, 4vw, 3.5rem);
  position: relative;
  animation: sh-up 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.7s both;
}
/* Watercolor wash behind highlight word */
.sh-title__w--2::before {
  content: '';
  position: absolute;
  left: clamp(1rem, 4vw, 3.5rem);
  top: 12%;
  width: 105%; height: 72%;
  background: linear-gradient(
    100deg,
    rgba(201,143,111,0.05) 0%,
    rgba(201,143,111,0.12) 35%,
    rgba(216,183,166,0.08) 65%,
    rgba(201,143,111,0.02) 100%
  );
  border-radius: 45% 55% 35% 65% / 55% 40% 60% 45%;
  z-index: -1;
  filter: blur(3px);
}
.sh-title__w--3 {
  font-size: clamp(2.8rem, 7vw, 5.5rem);
  font-weight: 500;
  color: #35281F; /* Darker for better contrast */
  letter-spacing: -0.02em;
  padding-left: clamp(0.5rem, 2vw, 1.5rem);
  animation: sh-up 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.9s both;
}

/* ── Lotus Divider ── */
.sh-divider {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.25rem 0;
  color: #C98F6F;
  opacity: 0;
  animation: sh-fade 1.5s ease 1.1s both;
}
.sh-divider__line {
  width: 50px; height: 1px;
  background: linear-gradient(to right, transparent, currentColor);
  opacity: 0.4;
}
.sh-divider__line--rev {
  background: linear-gradient(to left, transparent, currentColor);
}

/* ── Subtitle ── */
.sh-subtitle {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(0.9rem, 1.4vw, 1.05rem);
  color: #3C332C; /* Darker for contrast */
  line-height: 1.6;
  max-width: 500px;
  margin: 0;
  padding-left: 1.25rem;
  border-left: 2px solid rgba(201,143,111,0.25);
  opacity: 0;
  animation: sh-up 1.4s cubic-bezier(0.16, 1, 0.3, 1) 1.2s both;
}

/* ── CTAs ── */
.sh-ctas {
  display: flex;
  gap: 1.25rem;
  margin-top: 2rem;
  flex-wrap: wrap;
  opacity: 0;
  animation: sh-up 1.4s cubic-bezier(0.16, 1, 0.3, 1) 1.4s both;
}

/* Clay CTA */
.sh-cta--clay {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1.1rem 2.5rem;
  border-radius: 20px;
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 0.95rem;
  letter-spacing: 0.03em;
  text-decoration: none;
  background: linear-gradient(135deg, #C98F6F 0%, #B57F60 100%);
  color: white;
  border: none;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  box-shadow:
    0 8px 24px -6px rgba(201,143,111,0.45),
    0 4px 8px -2px rgba(75,52,37,0.06),
    inset 0 -2px 0 rgba(0,0,0,0.1);
  transition: all 0.7s cubic-bezier(0.16, 1, 0.3, 1);
}
/* Paper grain on clay button */
.sh-cta--clay::before {
  content: '';
  position: absolute; inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='c'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23c)' opacity='0.08'/%3E%3C/svg%3E");
  pointer-events: none;
}
.sh-cta--clay:hover {
  transform: translateY(-3px);
  box-shadow:
    0 16px 36px -8px rgba(201,143,111,0.55),
    0 6px 12px -3px rgba(75,52,37,0.08),
    inset 0 -2px 0 rgba(0,0,0,0.15);
  background: linear-gradient(135deg, #D49E7E 0%, #C98F6F 100%);
}

/* Paper CTA */
.sh-cta--paper {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1.1rem 2rem;
  border-radius: 20px;
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 0.95rem;
  letter-spacing: 0.03em;
  text-decoration: none;
  background: rgba(247,242,234,0.6);
  color: #35281F; /* Darker text for contrast */
  border: 1px solid rgba(216,204,190,0.6);
  cursor: pointer;
  transition: all 0.6s ease;
}
.sh-cta--paper:hover {
  border-color: #C98F6F;
  color: #C98F6F;
  background: rgba(201,143,111,0.05);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px -6px rgba(201,143,111,0.15);
}

/* ── Visual Sanctuary Column ── */
.sh-sanctuary {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: clamp(320px, 40vh, 460px);
}


/* ── Floating Journal Card ── */
.sh-journal {
  position: absolute;
  left: -45%;
  bottom: 8%;
  width: clamp(200px, 17vw, 260px);
  opacity: 0;
  animation: sh-fade 1.8s ease 1s both;
}
.sh-journal__card {
  background: rgba(250,246,240,0.95);
  border: 1px solid rgba(75,52,37,0.05);
  border-radius: 4px 18px 4px 18px;
  padding: 1.75rem 1.5rem;
  transform: rotate(-2deg);
  position: relative;
  overflow: hidden;
  box-shadow:
    0 10px 35px -8px rgba(75,52,37,0.08),
    0 4px 12px -4px rgba(75,52,37,0.04),
    inset 0 0 25px rgba(247,242,234,0.4);
  animation: sh-journal-float 18s ease-in-out 3s infinite;
}
/* Paper texture on card */
.sh-journal__card::before {
  content: '';
  position: absolute; inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='j'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23j)' opacity='0.04'/%3E%3C/svg%3E");
  pointer-events: none; z-index: 0;
}
.sh-journal__mark {
  display: block;
  font-family: 'Cormorant Garamond', serif;
  font-size: 3.5rem;
  line-height: 0.6;
  color: #C98F6F;
  opacity: 0.25;
  margin-bottom: 0.5rem;
  position: relative; z-index: 1;
}
.sh-journal__text {
  font-family: 'Cormorant Garamond', serif;
  font-size: 0.95rem;
  font-style: italic;
  color: #4B3425;
  line-height: 1.7;
  margin: 0;
  position: relative; z-index: 1;
}
.sh-journal__attr {
  display: block;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #C98F6F;
  margin-top: 0.75rem;
  opacity: 0.7;
  position: relative; z-index: 1;
}

/* ── Vertical Text ── */
.sh-vertical {
  position: absolute;
  right: clamp(15px, 2.5vw, 45px);
  top: 50%;
  transform: translateY(-50%);
  writing-mode: vertical-rl;
  text-orientation: mixed;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6rem;
  letter-spacing: 0.55em;
  text-transform: uppercase;
  color: #7D876D;
  opacity: 0;
  z-index: 10;
  border-right: 1px solid rgba(125,135,109,0.15);
  padding-right: 10px;
  animation: sh-fade 2s ease 1.8s both;
}

/* ── Bottom Breathing Indicator ── */
.sh-breath {
  position: absolute;
  bottom: clamp(1.5rem, 3vh, 3rem);
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 0.75rem;
  z-index: 10;
  opacity: 0;
  animation: sh-fade 2s ease 2s both;
}
.sh-breath__line {
  width: clamp(30px, 6vw, 70px);
  height: 1px;
  background: linear-gradient(to right, transparent, rgba(201,143,111,0.25));
}
.sh-breath__line--rev {
  background: linear-gradient(to left, transparent, rgba(201,143,111,0.25));
}
.sh-breath__lotus {
  color: #C98F6F;
  display: flex;
  animation: sh-breathe 8s ease-in-out infinite;
}
.sh-breath__word {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.55rem;
  letter-spacing: 0.4em;
  text-transform: uppercase;
  color: #C98F6F;
  opacity: 0.5;
}

/* ═══════════════════════════════════
   ANIMATIONS — meditative, slow, intentional
   ═══════════════════════════════════ */

@keyframes sh-up {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes sh-fade {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes sh-drift {
  0%, 100% { transform: translate(0, 0) scale(1) rotate(0deg); }
  33%      { transform: translate(25px, -35px) scale(1.04) rotate(2deg); }
  66%      { transform: translate(-18px, 20px) scale(0.96) rotate(-2deg); }
}
@keyframes sh-breathe {
  0%, 100% { transform: scale(1);    opacity: 0.75; }
  50%      { transform: scale(1.08); opacity: 1; }
}
@keyframes sh-journal-float {
  0%, 100% { transform: rotate(-2deg) translateY(0); }
  50%      { transform: rotate(-1.5deg) translateY(-10px); }
}

/* ═══════════════════════════════════
   RESPONSIVE
   ═══════════════════════════════════ */

@media (max-width: 1100px) {
  .sh-layout { grid-template-columns: 1fr 0.7fr; gap: 2rem; }
  .sh-journal { left: -30%; width: 190px; }
}

@media (max-width: 768px) {
  .sh { padding: 1.5rem 0 3rem; min-height: auto; }
  .sh-layout {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  .sh-bg-image {
    background-position: center center;
    opacity: 0.11;
  }
  .sh-bg-overlay {
    background: linear-gradient(
      to bottom,
      #F7F2EA 0%,
      rgba(247, 242, 234, 0.85) 50%,
      #F7F2EA 100%
    );
  }
  .sh-sanctuary {
    order: -1;
    min-height: 260px;
    margin-bottom: 0.5rem;
  }

  .sh-journal {
    position: relative;
    left: auto; bottom: auto;
    width: 100%; max-width: 280px;
    margin: -20px auto 0;
  }
  .sh-journal__card { transform: rotate(-1deg); }
  .sh-title__w--2 { padding-left: 1.5rem; }
  .sh-title__w--3 { padding-left: 0.5rem; }
  .sh-subtitle { max-width: 100%; }
  .sh-ctas { justify-content: flex-start; }
  .sh-vertical { display: none; }
  .sh-vine--right { display: none; }
}

@media (max-width: 480px) {
  .sh { padding: 1.5rem 0 3.5rem; }
  .sh-title__w--1, .sh-title__w--3 { font-size: 2.8rem; }
  .sh-title__w--2 { font-size: 3rem; padding-left: 1rem; }

  .sh-ctas { flex-direction: column; width: 100%; }
  .sh-cta--clay, .sh-cta--paper { width: 100%; text-align: center; justify-content: center; }
  .sh-eyebrow { margin-bottom: 1.5rem; }
  .sh-kolam-top { display: none; }
}
`;

// ── Component ───────────────────────────────────────────────────

export default function HeroSanctuary({
    titlePrefix,
    titleHighlight,
    titleSuffix,
    subtitle,
    ctaText = 'Book Now',
    secondaryCtaText = 'Learn More',
}: HeroSanctuaryProps) {
    return (
        <>
            <style dangerouslySetInnerHTML={{ __html: heroStyles }} />

            <section className="sh">
                {/* ── Background Sanctuary Image & Overlay ── */}
                <div className="sh-bg-image" />
                <div className="sh-bg-overlay" />

                {/* ── Background Atmosphere ── */}
                <div className="sh-grain" />
                <div className="sh-wash sh-wash--terra" />
                <div className="sh-wash sh-wash--sage" />
                <div className="sh-wash sh-wash--lotus" />

                {/* ── Botanical Vine Shadows ── */}
                <div className="sh-vine sh-vine--left"><VineShadow /></div>
                <div className="sh-vine sh-vine--right"><VineShadow /></div>

                {/* ── Kolam Threshold Line ── */}
                <div className="sh-kolam-top">
                    <KolamFlowLine />
                </div>

                {/* ── Main Content Grid ── */}
                <div className="sh-layout">

                    {/* Left: Editorial Typography */}
                    <div className="sh-editorial">
                        {/* Eyebrow */}
                        <div className="sh-eyebrow">
                            <span className="sh-eyebrow__line" />
                            <span>A Healing Sanctuary</span>
                            <span className="sh-eyebrow__line sh-eyebrow__line--rev" />
                        </div>

                        {/* Cascading Title */}
                        <h1 className="sh-title">
                            <span className="sh-title__w sh-title__w--1">{titlePrefix}</span>
                            <span className="sh-title__w sh-title__w--2">{titleHighlight}</span>
                            <span className="sh-title__w sh-title__w--3">{titleSuffix}</span>
                        </h1>

                        {/* Lotus Divider */}
                        <div className="sh-divider">
                            <div className="sh-divider__line" />
                            <LotusPetal size={28} />
                            <div className="sh-divider__line sh-divider__line--rev" />
                        </div>

                        {/* Subtitle */}
                        <p className="sh-subtitle">{subtitle}</p>

                        {/* CTAs */}
                        <div className="sh-ctas">
                            <a href="/booking" className="sh-cta sh-cta--clay">
                                {ctaText}
                            </a>
                            <a href="/services" className="sh-cta sh-cta--paper">
                                {secondaryCtaText}
                            </a>
                        </div>
                    </div>

                    {/* Right: Visual Sanctuary */}
                    <div className="sh-sanctuary">

                        {/* Floating Journal Card */}
                        <div className="sh-journal">
                            <div className="sh-journal__card">
                                <span className="sh-journal__mark">&ldquo;</span>
                                <p className="sh-journal__text">
                                    Healing begins when we allow ourselves to be held — in safety, in warmth, in understanding.
                                </p>
                                <span className="sh-journal__attr">— A Sankalpa reflection</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Vertical Sanskrit Text ── */}
                <div className="sh-vertical">
                    SANKALPA · AN INTENTION OF THE HEART
                </div>

                {/* ── Bottom Breathing Indicator ── */}
                <div className="sh-breath">
                    <div className="sh-breath__line" />
                    <div className="sh-breath__lotus">
                        <LotusPetal size={32} />
                    </div>
                    <span className="sh-breath__word">breathe</span>
                    <div className="sh-breath__line sh-breath__line--rev" />
                </div>
            </section>
        </>
    );
}

// Defaults are already provided via function parameters; remove redundant defaultProps

