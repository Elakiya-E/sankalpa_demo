import Link from 'next/link';
import { CreditCard, CalendarX, Info, Heart, Sparkles, Compass } from 'lucide-react';
import { safeFetch } from '@/sanity/lib/client';
import { feesPageQuery } from '@/sanity/lib/queries';
import { PortableText } from '@portabletext/react';
import { LotusCurve, BotanicalVine, KolamPattern, OrganicDivider } from '@/components/Decorations';

const portableTextComponents = {
    block: {
        normal: ({ children }: any) => <p className="mb-4" style={{ color: 'var(--deep-brown)', opacity: 0.9 }}>{children}</p>,
        strong: ({ children }: any) => <strong style={{ color: 'var(--deep-brown)', fontWeight: 600 }}>{children}</strong>,
    }
};

function getEnhancedSessionData(item: any, index: number) {
    const title = item.sessionTitle || "";
    const isConsultation = title.toLowerCase().includes("consultation") || title.toLowerCase().includes("initial") || title.toLowerCase().includes("first") || item.amount?.toLowerCase() === "free";
    const isCouples = title.toLowerCase().includes("couples") || title.toLowerCase().includes("relationship") || title.toLowerCase().includes("partners") || title.toLowerCase().includes("marriage");
    
    let step = String(index + 1).padStart(2, '0');
    let storyTitle = item.sessionTitle;
    let sanskritWord = "";
    let tag = "Healing Offering";
    let outcomes: string[] = [];
    let ctaLabel = "Explore Support";
    
    if (isConsultation) {
        storyTitle = "First Conversation";
        sanskritWord = "Sankalpa • The Intention";
        tag = "Begin Your Healing";
        outcomes = [
            "A safe, warm, and low-pressure space to speak your mind.",
            "Clarity on how psychotherapy can support your specific goals.",
            "A genuine sense of our connection and collaborative alignment."
        ];
        ctaLabel = "Begin a Conversation";
    } else if (isCouples) {
        storyTitle = "Couples Reconnection Space";
        sanskritWord = "Sangama • Relational Union";
        tag = "Couples Reconnection";
        outcomes = [
            "A neutral, emotionally safe container for both partners.",
            "Slowing down repetitive arguments to see the needs beneath.",
            "Practical exercises to rebuild trust, communication, and closeness."
        ];
        ctaLabel = "Explore Relationship Support";
    } else {
        // Individual Session
        storyTitle = "Deep Listening Sessions";
        sanskritWord = "Antaranga • The Sanctuary Within";
        tag = "Individual Support Journey";
        outcomes = [
            "Unpacking deep-seated emotional blocks and relationship patterns.",
            "Developing somatic grounding tools to navigate anxiety and stress.",
            "Strengthening connection to your inner resilience and values."
        ];
        ctaLabel = "Take the First Step";
    }

    // Dynamic color variations for the cards
    const cardStyles = [
        {
            panelBg: "#FAF6F0", // Sandstone Ivory
            accentColor: "var(--sage-green)",
            borderColor: "rgba(140, 154, 122, 0.35)",
            badgeBg: "rgba(140, 154, 122, 0.1)",
            iconBg: "rgba(140, 154, 122, 0.06)",
            radiusClass: "journal-panel-radius-1",
            rotation: "-0.5deg"
        },
        {
            panelBg: "#F6EDE2", // Sand Beige Soft
            accentColor: "var(--muted-terracotta)",
            borderColor: "rgba(201, 143, 111, 0.35)",
            badgeBg: "rgba(201, 143, 111, 0.1)",
            iconBg: "rgba(201, 143, 111, 0.06)",
            radiusClass: "journal-panel-radius-2",
            rotation: "0.5deg"
        },
        {
            panelBg: "#EFEADA", // Sand clay soft
            accentColor: "var(--dusty-olive)",
            borderColor: "rgba(125, 135, 109, 0.35)",
            badgeBg: "rgba(125, 135, 109, 0.1)",
            iconBg: "rgba(125, 135, 109, 0.06)",
            radiusClass: "journal-panel-radius-3",
            rotation: "-0.3deg"
        }
    ];

    const style = cardStyles[index % cardStyles.length];

    return {
        step,
        storyTitle,
        sanskritWord,
        tag,
        outcomes,
        ctaLabel,
        ...style
    };
}

export default async function FeesPage() {
    let data = null;
    try {
        data = await safeFetch(feesPageQuery);
    } catch (error) {
        console.error("Fees fetch failed:", error);
    }

    const fallbackFees = [
        {
            sessionTitle: 'Initial Consultation',
            duration: '15 Minutes',
            amount: 'Free',
            description: 'A gentle, low-pressure telephone or video call to share what brings you to therapy and explore how we might work together in trust.',
            bestFor: 'New clients exploring therapy for the first time.'
        },
        {
            sessionTitle: 'Individual Session',
            duration: '50 Minutes',
            amount: '₹2,500',
            description: 'Standard one-on-one session of deep listening and presence focused on your personal goals and emotional integration.',
            bestFor: 'Individuals seeking long-term growth or navigating life transitions.'
        },
        {
            sessionTitle: 'Couples Session',
            duration: '75 Minutes',
            amount: '₹3,500',
            description: 'Specialized session for partners to slow down, build trust, and mend relationship communication dynamics.',
            bestFor: 'Couples looking to improve communication, resolve conflict, and rebuild intimacy.'
        }
    ];

    const fees = data?.feeStructures || fallbackFees;
    const paymentMethods = data?.paymentMethods || [
        "UPI & Direct Bank Transfer (Preferred)",
        "Debit & Credit Cards (Visa, Mastercard, RuPay)",
        "Digital Wallets & Netbanking"
    ];

    const css = `
    .fees-sanctuary {
      font-family: var(--font-sans);
      color: var(--deep-brown);
      background-color: var(--warm-ivory);
      position: relative;
      overflow: hidden;
    }

    /* Floating watercolor background layers */
    .watercolor-wash-1 {
      position: absolute;
      top: 10%;
      left: -10%;
      width: 500px;
      height: 500px;
      border-radius: 50% 30% 60% 40% / 40% 60% 30% 50%;
      background: radial-gradient(circle, rgba(201, 143, 111, 0.08) 0%, rgba(220, 199, 170, 0.04) 55%, transparent 75%);
      filter: blur(50px);
      pointer-events: none;
      animation: float-slow 20s ease-in-out infinite;
      z-index: 0;
    }

    .watercolor-wash-2 {
      position: absolute;
      top: 45%;
      right: -10%;
      width: 600px;
      height: 600px;
      border-radius: 40% 60% 30% 70% / 60% 40% 70% 30%;
      background: radial-gradient(circle, rgba(140, 154, 122, 0.08) 0%, rgba(216, 204, 190, 0.04) 55%, transparent 75%);
      filter: blur(60px);
      pointer-events: none;
      animation: float-slow 24s ease-in-out infinite reverse;
      z-index: 0;
    }

    .watercolor-wash-3 {
      position: absolute;
      bottom: 5%;
      left: 10%;
      width: 500px;
      height: 500px;
      border-radius: 30% 70% 50% 50% / 50% 30% 70% 50%;
      background: radial-gradient(circle, rgba(216, 183, 166, 0.07) 0%, rgba(247, 242, 234, 0.03) 60%, transparent 80%);
      filter: blur(50px);
      pointer-events: none;
      animation: float-slow 28s ease-in-out infinite;
      z-index: 0;
    }

    @keyframes float-slow {
      0%, 100% {
        transform: translate(0, 0) scale(1) rotate(0deg);
      }
      33% {
        transform: translate(40px, -50px) scale(1.08) rotate(4deg);
      }
      66% {
        transform: translate(-30px, 30px) scale(0.92) rotate(-4deg);
      }
    }

    /* Subtle floating grain animation over the entire page */
    .grain-overlay {
      position: absolute;
      inset: 0;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.035'/%3E%3C/svg%3E");
      pointer-events: none;
      z-index: 1;
    }

    /* Hero Title styling */
    .hero-title-main {
      font-family: var(--font-serif);
      font-size: clamp(2.75rem, 6vw, 4.5rem);
      font-weight: 400;
      color: var(--deep-brown);
      line-height: 1.1;
      letter-spacing: -0.01em;
    }

    .hero-subtitle-sanskrit {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: clamp(1.1rem, 2.5vw, 1.4rem);
      color: var(--sage-green);
      letter-spacing: 0.05em;
      margin-bottom: 1rem;
    }

    .hero-quote {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: clamp(1.15rem, 2vw, 1.35rem);
      color: var(--soft-charcoal);
      max-width: 680px;
      margin: 0 auto;
      line-height: 1.6;
    }

    /* Offering Panels - Staggered layout */
    .offerings-flow {
      display: flex;
      flex-direction: column;
      gap: 7rem;
      padding: 4rem 0;
      position: relative;
      z-index: 2;
    }

    .offering-row {
      display: flex;
      align-items: center;
      gap: 5rem;
      width: 100%;
    }

    .offering-row.left-align {
      flex-direction: row;
    }

    .offering-row.right-align {
      flex-direction: row-reverse;
    }

    .offering-illustration-col {
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
    }

    .offering-content-col {
      flex: 1.3;
    }

    /* Handcrafted journal card styling */
    .journal-panel {
      background: #FAF6F0; /* sandalwood warm page */
      border: 1px solid rgba(75, 52, 37, 0.08);
      padding: 3.5rem;
      position: relative;
      box-shadow: 
        0 15px 35px -10px rgba(75, 52, 37, 0.05),
        0 5px 15px -5px rgba(75, 52, 37, 0.02),
        inset 0 0 40px rgba(247, 242, 234, 0.5);
      transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.8s cubic-bezier(0.16, 1, 0.3, 1);
      overflow: hidden;
    }

    /* Custom border radii for handmade paper feeling */
    .journal-panel-radius-1 {
      border-radius: 40px 140px 30px 120px;
    }

    .journal-panel-radius-2 {
      border-radius: 120px 40px 100px 30px;
    }

    .journal-panel-radius-3 {
      border-radius: 70px 60px 120px 40px;
    }

    /* Soft unfolding paper animation on hover */
    .journal-panel:hover {
      transform: translateY(-8px) scale(1.01) rotate(0.4deg);
      box-shadow: 
        0 30px 60px -15px rgba(75, 52, 37, 0.1),
        0 10px 25px -5px rgba(75, 52, 37, 0.04),
        inset 0 0 50px rgba(247, 242, 234, 0.7);
    }

    .journal-panel::before {
      content: '';
      position: absolute;
      inset: 0;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='cardNoise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23cardNoise)' opacity='0.03'/%3E%3C/svg%3E");
      pointer-events: none;
      z-index: 1;
    }

    /* Breathing glow effect for primary offering or first consultation card */
    .breathing-glow-panel {
      position: relative;
    }

    .breathing-glow-panel::after {
      content: '';
      position: absolute;
      inset: -2px;
      border-radius: inherit;
      background: linear-gradient(135deg, var(--muted-terracotta), var(--sage-green), var(--lotus-pink));
      opacity: 0.12;
      z-index: -1;
      filter: blur(8px);
      animation: breathing-glow-anim 7s ease-in-out infinite;
    }

    @keyframes breathing-glow-anim {
      0%, 100% {
        opacity: 0.12;
        filter: blur(6px);
      }
      50% {
        opacity: 0.28;
        filter: blur(12px);
      }
    }

    /* Subtle handwritten underline effect */
    .handwritten-underline-wrapper {
      position: relative;
      display: inline-block;
    }

    /* Clay style button design */
    .btn-clay {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 1.1rem 2.5rem;
      border-radius: var(--radius-md);
      font-family: var(--font-sans);
      font-weight: 500;
      font-size: 1.05rem;
      background: linear-gradient(135deg, var(--muted-terracotta) 0%, #B57F60 100%);
      color: white;
      box-shadow: 
        0 10px 20px -5px rgba(201, 143, 111, 0.35),
        0 4px 6px -2px rgba(201, 143, 111, 0.1),
        inset 0 -3px 0px rgba(0, 0, 0, 0.15);
      transition: all var(--transition-smooth);
      border: none;
      cursor: pointer;
      letter-spacing: 0.03em;
      text-decoration: none;
    }

    .btn-clay:hover {
      transform: translateY(-3px);
      box-shadow: 
        0 18px 30px -8px rgba(201, 143, 111, 0.5),
        0 6px 12px -3px rgba(201, 143, 111, 0.2),
        inset 0 -3px 0px rgba(0, 0, 0, 0.2);
      background: linear-gradient(135deg, #CF9779 0%, #A36D4E 100%);
      color: white;
    }

    .btn-clay:active {
      transform: translateY(-1px);
      box-shadow: 
        0 8px 15px -5px rgba(201, 143, 111, 0.4),
        inset 0 -1px 0px rgba(0, 0, 0, 0.15);
    }

    /* Staggered offsets for cards */
    .stagger-offset-up {
      transform: translateY(-30px);
    }

    .stagger-offset-down {
      transform: translateY(30px);
    }

    /* Offering details spacing and design */
    .offering-step {
      font-family: var(--font-serif);
      font-size: 3.5rem;
      font-weight: 300;
      line-height: 1;
      color: var(--muted-terracotta);
      opacity: 0.35;
      margin-bottom: 0.5rem;
    }

    .offering-title {
      font-family: var(--font-serif);
      font-size: 2.5rem;
      color: var(--deep-brown);
      margin-bottom: 0.25rem;
      font-weight: 400;
      line-height: 1.2;
    }

    .offering-subtitle {
      font-size: 0.75rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--sage-green);
      font-weight: 600;
      margin-bottom: 1.5rem;
    }

    .offering-price-box {
      display: flex;
      align-items: baseline;
      gap: 0.75rem;
      margin-bottom: 1.75rem;
      padding-bottom: 1.5rem;
      border-bottom: 1px solid rgba(75, 52, 37, 0.08);
    }

    .offering-price {
      font-size: 2.75rem;
      font-weight: 600;
      color: var(--deep-brown);
      line-height: 1;
      font-family: var(--font-serif);
    }

    .offering-duration {
      font-size: 0.9rem;
      color: var(--sage-green);
      font-weight: 600;
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }

    .offering-ideal {
      background: rgba(239, 228, 210, 0.4);
      padding: 1.25rem 1.5rem;
      border-radius: var(--radius-sm);
      font-size: 0.95rem;
      margin-bottom: 1.75rem;
      border-left: 3px solid var(--muted-terracotta);
      line-height: 1.6;
    }

    .offering-outcomes-title {
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: var(--soft-charcoal);
      font-weight: 700;
      margin-bottom: 0.75rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .offering-outcomes-list {
      list-style: none;
      padding: 0;
      margin: 0 0 2.25rem 0;
    }

    .offering-outcomes-list li {
      position: relative;
      padding-left: 1.5rem;
      margin-bottom: 0.6rem;
      font-size: 0.98rem;
      color: var(--soft-charcoal);
      line-height: 1.6;
    }

    .offering-outcomes-list li::before {
      content: "✦";
      position: absolute;
      left: 0;
      color: var(--muted-terracotta);
      font-size: 0.85rem;
      top: 1px;
    }

    /* Elegant frame shapes for illustrations */
    .illustration-frame {
      width: 280px;
      height: 380px;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid rgba(75, 52, 37, 0.08);
      background: rgba(239, 228, 210, 0.2);
      box-shadow: inset 0 0 30px rgba(75, 52, 37, 0.03);
      transition: all var(--transition-smooth);
    }

    .illustration-frame-radius-1 {
      border-radius: 140px 140px 24px 24px; /* temple arch */
    }

    .illustration-frame-radius-2 {
      border-radius: 24px 140px 24px 140px; /* leaf/organic */
    }

    .illustration-frame-radius-3 {
      border-radius: 140px 24px 140px 24px; /* inverse leaf */
    }

    .illustration-decor {
      color: var(--muted-terracotta);
      opacity: 0.25;
      width: 180px;
      height: 180px;
      transition: all var(--transition-smooth);
    }

    .offering-row:hover .illustration-decor {
      transform: scale(1.08) rotate(3deg);
      opacity: 0.4;
    }

    .offering-row:hover .illustration-frame {
      border-color: rgba(201, 143, 111, 0.2);
      background: rgba(239, 228, 210, 0.35);
    }

    /* Two-column detailed section styling */
    .details-section-grid {
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      gap: 4rem;
      position: relative;
      z-index: 2;
      align-items: stretch;
    }

    .details-card {
      background: #FAF6F0;
      border: 1px solid rgba(75, 52, 37, 0.07);
      border-radius: var(--radius-lg);
      padding: 3.5rem;
      box-shadow: 0 10px 30px -10px rgba(75, 52, 37, 0.03);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
    }

    .details-card-icon-wrapper {
      width: 54px;
      height: 54px;
      border-radius: 50%;
      background: rgba(201, 143, 111, 0.08);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 1.5rem;
      color: var(--muted-terracotta);
    }

    .details-list-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1rem;
      font-size: 1rem;
      color: var(--soft-charcoal);
    }

    .details-list-item-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: var(--sage-green);
      flex-shrink: 0;
    }

    /* Responsive Overrides */
    @media (max-width: 1024px) {
      .offering-row {
        gap: 3rem;
      }
    }

    @media (max-width: 991px) {
      .offering-row {
        flex-direction: column !important;
        gap: 2rem;
      }
      .stagger-offset-up, .stagger-offset-down {
        transform: none;
      }
      .details-section-grid {
        grid-template-columns: 1fr;
        gap: 3rem;
      }
      .offering-illustration-col {
        order: -1; /* Image/decorative part on top for mobile */
      }
      .illustration-frame {
        width: 100%;
        max-width: 320px;
        height: 240px;
      }
      .illustration-frame-radius-1,
      .illustration-frame-radius-2,
      .illustration-frame-radius-3 {
        border-radius: var(--radius-lg);
      }
      .illustration-decor {
        width: 120px;
        height: 120px;
      }
    }

    @media (max-width: 576px) {
      .journal-panel {
        padding: 2.25rem 1.75rem;
      }
      .offering-price {
        font-size: 2.35rem;
      }
      .offering-title {
        font-size: 2rem;
      }
      .details-card {
        padding: 2.25rem 1.75rem;
      }
    }
    `;

    return (
        <div className="fees-sanctuary paper-texture">
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <div className="grain-overlay" />

            {/* Watercolor Background Washes */}
            <div className="watercolor-wash-1" />
            <div className="watercolor-wash-2" />
            <div className="watercolor-wash-3" />

            {/* HERO SECTION */}
            <section className="section" style={{ paddingTop: '5rem', position: 'relative', zIndex: 2 }}>
                <div className="container text-center" style={{ maxWidth: '900px', position: 'relative' }}>
                    
                    {/* Floating Lotus Icon decoration */}
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--muted-terracotta)' }}>
                        <LotusCurve className="animate-breathe" style={{ width: '60px', height: '60px' }} />
                    </div>

                    <span className="hero-subtitle-sanskrit">
                        “Sankalpa • An intention of the heart; a commitment to your healing journey.”
                    </span>

                    <h1 className="hero-title-main mb-6">
                        {data?.title || "Fees & Financials"}
                    </h1>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
                        <div style={{ height: '1px', width: '50px', background: 'linear-gradient(to right, transparent, var(--muted-terracotta))' }} />
                        <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--muted-terracotta)', fontWeight: 500 }}>
                            Healing Sanctuary
                        </span>
                        <div style={{ height: '1px', width: '50px', background: 'linear-gradient(to left, transparent, var(--muted-terracotta))' }} />
                    </div>

                    <p className="hero-quote">
                        "Transparent conversations rooted in care, trust, and emotional wellbeing. We believe that choosing therapy is a safe, courageous investment in your own wholeness."
                    </p>
                </div>
            </section>

            {/* OFFERING PANELS SECTION (Staggered Asymmetric Layout) */}
            <section className="section" style={{ padding: '2rem 0' }}>
                <div className="container">
                    <div className="offerings-flow">
                        {fees.map((item: any, i: number) => {
                            const details = getEnhancedSessionData(item, i);
                            
                            // Alternate layout classes
                            const isOdd = i % 2 !== 0;
                            const rowAlignClass = isOdd ? 'right-align' : 'left-align';
                            
                            // Apply staggered vertical offsets for desktop
                            let staggerClass = "";
                            if (i === 0) staggerClass = "stagger-offset-up";
                            if (i === 2) staggerClass = "stagger-offset-down";

                            return (
                                <div key={i} className={`offering-row ${rowAlignClass} ${staggerClass}`}>
                                    
                                    {/* Content Column (Journal-inspired Card) */}
                                    <div className="offering-content-col">
                                        <div className={`journal-panel ${details.radiusClass} ${i === 0 ? 'breathing-glow-panel' : ''}`}>
                                            
                                            {/* Corner Kolam Accent on Card (Subtle Watermark) */}
                                            <div style={{ position: 'absolute', top: '-15px', right: '-15px', opacity: 0.08, color: 'var(--deep-brown)' }}>
                                                <KolamPattern style={{ width: '120px', height: '120px' }} />
                                            </div>

                                            <div className="offering-step" style={{ color: details.accentColor }}>
                                                {details.step}
                                            </div>

                                            <span style={{ fontSize: '0.8rem', fontStyle: 'italic', display: 'block', color: 'var(--soft-charcoal)', opacity: 0.8, marginBottom: '0.5rem' }}>
                                                {details.sanskritWord}
                                            </span>

                                            <h3 className="offering-title">
                                                {details.storyTitle}
                                            </h3>

                                            <p className="offering-subtitle" style={{ color: details.accentColor }}>
                                                {details.tag}
                                            </p>

                                            <div className="offering-price-box">
                                                <span className="offering-price">{item.amount}</span>
                                                <span style={{ color: 'var(--paper-beige)' }}>|</span>
                                                <span className="offering-duration">{item.duration}</span>
                                            </div>

                                            <p className="mb-6" style={{ fontSize: '1.05rem', lineHeight: '1.7', color: 'var(--soft-charcoal)' }}>
                                                {item.description}
                                            </p>

                                            <div className="offering-ideal">
                                                <strong style={{ color: 'var(--deep-brown)', display: 'block', marginBottom: '0.25rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                                    Ideal for:
                                                </strong>
                                                {item.bestFor}
                                            </div>

                                            <div className="offering-outcomes-title">
                                                <Sparkles size={14} style={{ color: details.accentColor }} />
                                                <span>Gentle Outcomes</span>
                                            </div>
                                            <ul className="offering-outcomes-list">
                                                {details.outcomes.map((outcome, idx) => (
                                                    <li key={idx}>{outcome}</li>
                                                ))}
                                            </ul>

                                            <div style={{ marginTop: '2rem' }}>
                                                <Link href="/contact" className="btn-clay">
                                                    {details.ctaLabel}
                                                </Link>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Illustration/Decoration Column */}
                                    <div className="offering-illustration-col">
                                        <div className={`illustration-frame ${i % 3 === 0 ? 'illustration-frame-radius-1' : i % 3 === 1 ? 'illustration-frame-radius-2' : 'illustration-frame-radius-3'}`}>
                                            
                                            {/* Overlay floating circles */}
                                            <div style={{ position: 'absolute', width: '90%', height: '90%', border: '1px dashed rgba(75, 52, 37, 0.05)', borderRadius: 'inherit' }} />
                                            
                                            {/* Icon depending on session type */}
                                            {i % 3 === 0 ? (
                                                <LotusCurve className="illustration-decor" style={{ color: details.accentColor }} />
                                            ) : i % 3 === 1 ? (
                                                <BotanicalVine className="illustration-decor" style={{ color: details.accentColor }} />
                                            ) : (
                                                <KolamPattern className="illustration-decor" style={{ color: details.accentColor }} />
                                            )}

                                            {/* Subtitle Badge */}
                                            <div style={{
                                                position: 'absolute',
                                                bottom: '-12px',
                                                backgroundColor: '#FAF6F0',
                                                border: '1px solid rgba(75, 52, 37, 0.08)',
                                                padding: '0.4rem 1.2rem',
                                                borderRadius: '20px',
                                                fontSize: '0.8rem',
                                                letterSpacing: '0.05em',
                                                color: 'var(--deep-brown)',
                                                boxShadow: '0 4px 10px rgba(75, 52, 37, 0.03)'
                                            }}>
                                                {item.duration}
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* DETAILS SECTION (Cancellation & Payments) */}
            <section className="section" style={{ position: 'relative', zIndex: 2 }}>
                <div className="container">
                    
                    {/* Lotus Divider before policy section */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', marginBottom: '5rem' }}>
                        <div style={{ height: '1px', flex: 1, background: 'linear-gradient(to right, transparent, var(--paper-beige))' }} />
                        <LotusCurve style={{ width: '40px', height: '40px', color: 'var(--muted-terracotta)', opacity: 0.5 }} />
                        <div style={{ height: '1px', flex: 1, background: 'linear-gradient(to left, transparent, var(--paper-beige))' }} />
                    </div>

                    <div className="details-section-grid">
                        
                        {/* Payment Information */}
                        <div className="details-card" style={{ borderLeft: '3px solid var(--sage-green)' }}>
                            <div>
                                <div className="details-card-icon-wrapper" style={{ color: 'var(--sage-green)', backgroundColor: 'rgba(140, 154, 122, 0.1)' }}>
                                    <CreditCard size={24} />
                                </div>
                                <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', color: 'var(--deep-brown)', marginBottom: '1rem' }}>
                                    Payment Information
                                </h2>
                                <p className="mb-6" style={{ fontSize: '1.05rem', color: 'var(--soft-charcoal)', lineHeight: '1.7' }}>
                                    Payments are due at the time of each session. We strive to make the financial aspect of your healing process as seamless and transparent as possible.
                                </p>
                                <div style={{ marginTop: '1.5rem' }}>
                                    {paymentMethods.map((method: string, i: number) => (
                                        <div key={i} className="details-list-item">
                                            <div className="details-list-item-dot" style={{ backgroundColor: 'var(--sage-green)' }} />
                                            <span>{method}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div style={{ marginTop: '2.5rem', fontSize: '0.9rem', color: 'var(--soft-charcoal)', opacity: 0.8, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Compass size={16} style={{ color: 'var(--sage-green)' }} />
                                <span>UPI & netbanking transfers are highly appreciated.</span>
                            </div>
                        </div>

                        {/* Cancellation Policy */}
                        <div className="details-card" style={{ borderLeft: '3px solid var(--muted-terracotta)' }}>
                            <div>
                                <div className="details-card-icon-wrapper">
                                    <CalendarX size={24} />
                                </div>
                                <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', color: 'var(--deep-brown)', marginBottom: '1rem' }}>
                                    Cancellation Policy
                                </h2>
                                <p className="mb-6" style={{ fontSize: '1.05rem', color: 'var(--soft-charcoal)', lineHeight: '1.7' }}>
                                    We respect your time and ours. If you need to cancel or reschedule, please provide at least <strong>24 hours&apos; notice</strong>.
                                </p>
                                <div style={{
                                    backgroundColor: 'rgba(201, 143, 111, 0.05)',
                                    border: '1px solid rgba(201, 143, 111, 0.15)',
                                    borderRadius: '12px',
                                    padding: '1.5rem'
                                }}>
                                    {data?.cancellationPolicy ? (
                                        <PortableText value={data.cancellationPolicy} components={portableTextComponents} />
                                    ) : (
                                        <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--soft-charcoal)', lineHeight: '1.6' }}>
                                            Sessions cancelled or rescheduled with less than 24 hours&apos; notice will be charged at the full session rate. Thank you for honoring this space.
                                        </p>
                                    )}
                                </div>
                            </div>
                            <div style={{ marginTop: '2.5rem', fontSize: '0.9rem', color: 'var(--soft-charcoal)', opacity: 0.8, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Heart size={16} style={{ color: 'var(--muted-terracotta)' }} />
                                <span>Thank you for helping us maintain a reliable schedule for all clients.</span>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* INSURANCE NOTE */}
            <section className="section" style={{ position: 'relative', zIndex: 2, paddingBottom: '5rem' }}>
                <div className="container">
                    <div className="details-card" style={{ 
                        flexDirection: 'row', 
                        alignItems: 'center', 
                        gap: '2.5rem', 
                        padding: '3rem', 
                        background: 'linear-gradient(135deg, #FAF6F0 0%, #F5EAE1 100%)', 
                        border: '1px solid rgba(201, 143, 111, 0.12)' 
                    }}>
                        <div style={{
                            width: '64px',
                            height: '64px',
                            borderRadius: '50%',
                            backgroundColor: 'rgba(140, 154, 122, 0.1)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--sage-green)',
                            flexShrink: 0
                        }}>
                            <Info size={32} />
                        </div>
                        <div>
                            <h3 className="mb-2" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: 'var(--deep-brown)' }}>
                                A Note on Insurance
                            </h3>
                            <p style={{ marginBottom: 0, fontSize: '1.02rem', color: 'var(--soft-charcoal)', lineHeight: '1.7' }}>
                                While we do not bill insurance providers directly, we can provide you with a monthly &quot;superbill&quot; (itemized receipt) that you may submit to your insurance company for potential out-of-network reimbursement. Please check with your provider regarding their specific mental health benefits.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Organic bottom transition */}
            <OrganicDivider style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', color: 'var(--surface-sand)' }} />
        </div>
    );
}
