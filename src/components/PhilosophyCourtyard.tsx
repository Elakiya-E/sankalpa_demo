import React from 'react';
import { KolamPattern, LotusCurve } from './Decorations';

// ── Props ───────────────────────────────────────────────────────

interface Pillar {
    title: string;
    text: string;
}

interface PhilosophyCourtyardProps {
    showcaseTitle: string;
    introTitle: string;
    pillars?: Pillar[];
}

// ── Default Content ─────────────────────────────────────────────

const defaultPillars = [
    { title: 'Confidentiality', text: 'A secure vault for your innermost thoughts and vulnerabilities.' },
    { title: 'Compassion', text: 'Radiating warmth and zero-judgment empathy in every interaction.' },
    { title: 'Competence', text: 'Evidence-based clinical rigor meeting deep therapeutic intuition.' }
];

// ── Styles ──────────────────────────────────────────────────────

const styles = `
/* ═══════════════════════════════════════════
   THE PHILOSOPHY COURTYARD
   ═══════════════════════════════════════════ */

.pc-section {
  position: relative;
  background-color: #F7F2EA; /* Warm Ivory */
  padding: 6rem 0;
  overflow: hidden;
  z-index: 1;
}

/* ── Atmosphere Layers ── */
.pc-grain {
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='0.04'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 1;
}
.pc-sunlight {
  position: absolute;
  top: -20%; left: -10%;
  width: 60%; height: 80%;
  background: radial-gradient(ellipse at center, rgba(239, 228, 210, 0.6) 0%, transparent 60%);
  filter: blur(40px);
  z-index: 0;
  pointer-events: none;
}
.pc-wash {
  position: absolute;
  bottom: 0; right: -10%;
  width: 50%; height: 70%;
  background: radial-gradient(ellipse at center, rgba(140, 154, 122, 0.08) 0%, transparent 60%);
  filter: blur(50px);
  z-index: 0;
  pointer-events: none;
}

/* ── Grid Layout ── */
.pc-grid {
  position: relative;
  z-index: 10;
  max-width: 1300px;
  margin: 0 auto;
  padding: 0 clamp(1.5rem, 5vw, 3rem);
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: clamp(3rem, 6vw, 6rem);
  align-items: center;
}

/* ── Left: Sacred Reflection Space ── */
.pc-reflection {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}

.pc-organic-frame {
  width: 100%;
  max-width: 550px;
  aspect-ratio: 1 / 1.05;
  background: linear-gradient(135deg, rgba(247, 242, 234, 0.9) 0%, rgba(239, 228, 210, 0.7) 100%);
  border: 1px solid rgba(201, 143, 111, 0.15); /* Terracotta tint */
  border-radius: 42% 58% 48% 52% / 53% 42% 58% 47%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(2rem, 5vw, 4.5rem);
  text-align: center;
  position: relative;
  box-shadow: 
    inset 0 0 50px rgba(140, 154, 122, 0.05),
    0 25px 50px -12px rgba(75, 52, 37, 0.06);
  animation: pc-breathe-shape 14s ease-in-out infinite alternate;
  backdrop-filter: blur(8px);
}

/* Watercolor texture inside organic frame */
.pc-organic-frame::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='w'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.02' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23w)' opacity='0.02'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 0;
}

.pc-quote {
  position: relative;
  z-index: 2;
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(2.2rem, 4vw, 3.2rem);
  line-height: 1.25;
  color: #4B3425; /* Deep Brown */
  font-weight: 400;
  letter-spacing: -0.01em;
  text-shadow: 0 4px 20px rgba(247, 242, 234, 0.6);
}

.pc-quote-art {
  font-style: italic;
  color: #C98F6F; /* Terracotta */
  position: relative;
  display: inline-block;
}
.pc-quote-art::after {
  content: '';
  position: absolute;
  left: -5%; bottom: 10%;
  width: 110%; height: 35%;
  background: rgba(201, 143, 111, 0.15);
  border-radius: 10px;
  z-index: -1;
  filter: blur(4px);
}

/* Botanical Silhouettes */
.pc-silhouette {
  position: absolute;
  color: #7D876D; /* Dusty Olive */
  opacity: 0.05;
  z-index: 0;
  pointer-events: none;
}
.pc-silhouette--top {
  top: -10%; left: -5%;
  transform: rotate(-15deg);
  width: 180px;
}
.pc-silhouette--bottom {
  bottom: -5%; right: -5%;
  transform: rotate(15deg) scaleX(-1);
  width: 150px;
}

/* ── Right: Philosophy Pathways ── */
.pc-pathways {
  position: relative;
  padding-top: 2rem;
}

.pc-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: #8C9A7A; /* Sage Green */
  margin-bottom: 3.5rem;
  font-weight: 500;
}
.pc-tag__line {
  width: 30px; height: 1px;
  background: currentColor;
  opacity: 0.5;
}

.pc-pillars-wrapper {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  position: relative;
}

/* Staggered Card Layout */
.pc-card {
  background: #F7F2EA; /* Warm Ivory */
  border: 1px solid rgba(239, 228, 210, 0.6);
  border-radius: 4px 20px 4px 20px;
  padding: 2.25rem 2.5rem;
  position: relative;
  box-shadow: 
    0 10px 30px -10px rgba(75, 52, 37, 0.03),
    inset 0 0 20px rgba(255, 255, 255, 0.5);
  transition: all 0.7s cubic-bezier(0.16, 1, 0.3, 1);
  overflow: hidden;
  max-width: 480px;
}

/* Staggering the cards */
.pc-card:nth-child(1) { align-self: flex-start; }
.pc-card:nth-child(2) { align-self: center; transform: translateX(5%); }
.pc-card:nth-child(3) { align-self: flex-end; }

/* Handcrafted Texture on Cards */
.pc-card::before {
  content: '';
  position: absolute; inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='c'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23c)' opacity='0.03'/%3E%3C/svg%3E");
  pointer-events: none; z-index: 0;
}

/* Left terracotta border accent that acts as a bookmark */
.pc-card::after {
  content: '';
  position: absolute;
  left: 0; top: 20%; bottom: 20%;
  width: 3px;
  background: linear-gradient(to bottom, transparent, #C98F6F, transparent);
  border-radius: 0 3px 3px 0;
  opacity: 0.6;
  transition: all 0.5s ease;
}

.pc-card:hover {
  transform: translateY(-8px) !important; /* overrides nth-child translation if needed, but flex-alignment keeps it mostly safe. Wait, let's just do translateY */
  box-shadow: 
    0 20px 40px -12px rgba(201, 143, 111, 0.12),
    inset 0 0 20px rgba(255, 255, 255, 0.8);
  border-color: rgba(201, 143, 111, 0.2);
}
.pc-card:hover::after {
  top: 10%; bottom: 10%;
  opacity: 1;
}

.pc-card__num {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  letter-spacing: 0.15em;
  color: #C98F6F;
  margin-bottom: 0.75rem;
  display: block;
  font-weight: 500;
  position: relative; z-index: 1;
}

.pc-card__title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.75rem;
  color: #4B3425;
  margin: 0 0 1rem;
  font-weight: 500;
  position: relative; z-index: 1;
}

.pc-card__text {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.95rem;
  line-height: 1.7;
  color: #7D876D; /* Dusty Olive */
  margin: 0;
  position: relative; z-index: 1;
}

/* ── Kolam Background Accent ── */
.pc-kolam-bg {
  position: absolute;
  top: 10%; right: 5%;
  color: #EFE4D2; /* Sand Beige */
  width: 300px; height: 300px;
  opacity: 0.4;
  z-index: 0;
  transform: rotate(15deg);
  pointer-events: none;
}

/* ═══════════════════════════════════
   ANIMATIONS
   ═══════════════════════════════════ */

@keyframes pc-breathe-shape {
  0%, 100% { border-radius: 42% 58% 48% 52% / 53% 42% 58% 47%; transform: scale(1); }
  50% { border-radius: 55% 45% 52% 48% / 45% 55% 45% 55%; transform: scale(1.02); }
}

/* ═══════════════════════════════════
   RESPONSIVE
   ═══════════════════════════════════ */

@media (max-width: 992px) {
  .pc-grid {
    grid-template-columns: 1fr;
    gap: 4rem;
  }
  .pc-organic-frame {
    max-width: 450px;
  }
  .pc-pathways {
    padding-top: 0;
  }
  .pc-card {
    max-width: 100%;
  }
  .pc-card:nth-child(2) { transform: none; }
}

@media (max-width: 768px) {
  .pc-section {
    padding: 4rem 0;
  }
  .pc-quote {
    font-size: clamp(1.8rem, 5vw, 2.4rem);
  }
  .pc-organic-frame {
    padding: 3rem 2rem;
  }
}
`;

// ── Component ───────────────────────────────────────────────────

export default function PhilosophyCourtyard({
    showcaseTitle,
    introTitle,
    pillars = defaultPillars,
}: PhilosophyCourtyardProps) {

    // Helper to extract the word "art" for specialized styling, if present
    const renderTitle = (title: string) => {
        if (title.includes("art")) {
            const parts = title.split("art");
            return (
                <>
                    {parts[0]}
                    <span className="pc-quote-art">art</span>
                    {parts[1]}
                </>
            );
        }
        return title;
    };

    return (
        <>
            <style dangerouslySetInnerHTML={{ __html: styles }} />
            <section className="pc-section">
                
                {/* Background Atmospherics */}
                <div className="pc-grain" />
                <div className="pc-sunlight" />
                <div className="pc-wash" />
                
                <div className="pc-kolam-bg">
                    <KolamPattern style={{ width: '100%', height: '100%' }} />
                </div>

                <div className="pc-grid">
                    
                    {/* Left: Sacred Reflection Space */}
                    <div className="pc-reflection">
                        <div className="pc-organic-frame">
                            <h2 className="pc-quote">
                                {renderTitle(showcaseTitle)}
                            </h2>
                            
                            {/* Decorative Subtleties inside frame */}
                            <svg className="pc-silhouette pc-silhouette--top" viewBox="0 0 100 100" fill="currentColor">
                                <path d="M10,90 Q30,40 90,10 Q60,60 10,90 Z" />
                                <circle cx="30" cy="50" r="4" />
                            </svg>
                            <svg className="pc-silhouette pc-silhouette--bottom" viewBox="0 0 100 100" fill="currentColor">
                                <path d="M10,90 Q30,40 90,10 Q60,60 10,90 Z" />
                                <circle cx="70" cy="50" r="3" />
                            </svg>
                        </div>
                    </div>

                    {/* Right: Philosophy Pathways */}
                    <div className="pc-pathways">
                        <div className="pc-tag">
                            <span className="pc-tag__line" />
                            <span>{introTitle}</span>
                        </div>

                        <div className="pc-pillars-wrapper">
                            {pillars.map((pillar, i) => (
                                <div key={i} className="pc-card">
                                    <span className="pc-card__num">0{i + 1}</span>
                                    <h3 className="pc-card__title">{pillar.title}</h3>
                                    <p className="pc-card__text">{pillar.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                </div>
            </section>
        </>
    );
}
