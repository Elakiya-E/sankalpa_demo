import Link from 'next/link';
import { Heart, Users, Sparkles } from 'lucide-react';
import { safeFetch } from '@/sanity/lib/client';
import { homePageQuery, servicesQuery } from '@/sanity/lib/queries';
import { BotanicalVine, LotusCurve, KolamPattern, OrganicDivider } from '@/components/Decorations';
import TherapyCarousel from '@/components/TherapyCarousel';
import SacredJourneyPath from '@/components/SacredJourneyPath';
import HeroSanctuary from '@/components/HeroSanctuary';
import PhilosophyCourtyard from '@/components/PhilosophyCourtyard';

export default async function Home() {
  let homeData = null;
  let services = [];

  try {
    const [fetchedHome, fetchedServices] = await Promise.all([
      safeFetch(homePageQuery),
      safeFetch(servicesQuery)
    ]);
    homeData = fetchedHome;
    services = fetchedServices || [];
  } catch (error) {
    console.error("Home page data fetch failed:", error);
  }


  // Fallback Content
  const content = {
    heroTitlePrefix: homeData?.heroTitlePrefix || "Cultivate",
    heroTitleHighlight: homeData?.heroTitleHighlight || "Enduring",
    heroTitleSuffix: homeData?.heroTitleSuffix || "Wellness.",
    heroSubtitle: homeData?.heroSubtitle || "A trust-centered sanctuary in Tamil Nadu, bridging modern clinical excellence with deeply intuitive, human-first emotional support.",
    heroImage: homeData?.heroImage || "/images/hero.png",
    ctaText: homeData?.ctaText || "Begin a Conversation",
    secondaryCtaText: homeData?.secondaryCtaText || "Explore Modalities",
    introTitle: homeData?.introTitle || "Our Core Pillars",
    showcaseTitle: homeData?.showcaseTitle || "We believe therapy is an art of listening to the unspoken.",
  };

  return (
    <>
      {/* ═══ Digital Healing Sanctuary ═══ */}
      <HeroSanctuary
        titlePrefix={content.heroTitlePrefix}
        titleHighlight={content.heroTitleHighlight}
        titleSuffix={content.heroTitleSuffix}
        subtitle={content.heroSubtitle}
        ctaText={content.ctaText}
        secondaryCtaText={content.secondaryCtaText}
      />

      {/* Organic Separator */}
      <div style={{ width: '100%', color: 'var(--surface-ivory)', marginTop: '-1px' }}>
        <OrganicDivider style={{ display: 'block', transform: 'scaleY(-1)' }} />
      </div>

      {/* ═══ Philosophy Courtyard ═══ */}
      <PhilosophyCourtyard 
        showcaseTitle={content.showcaseTitle}
        introTitle={content.introTitle}
      />

      {/* Evolved Care Carousel Section */}
      <section className="section bg-color" style={{ overflow: 'hidden', paddingTop: '2rem', paddingBottom: '2rem' }}>
        <div className="text-center mb-4">
          <span className="section-tag" style={{ color: 'var(--dusty-olive)' }}>Our Modalities</span>
          <h2 className="font-serif" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', color: 'var(--deep-brown)' }}>Evolved Care</h2>
        </div>

        <TherapyCarousel />
      </section>

      {/* Sacred Journey Path Section */}
      <SacredJourneyPath />

      {/* The Ripple Effect Section */}
      <section className="section bg-color" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
        <div className="container">
          <div style={{
            position: 'relative',
            padding: '5rem 4rem',
            backgroundColor: 'var(--surface-ivory)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--paper-beige)'
          }}>
            <span style={{
              position: 'absolute',
              top: '1rem',
              left: '2rem',
              fontSize: '12rem',
              lineHeight: 1,
              color: 'var(--paper-beige)',
              fontFamily: 'var(--font-serif)',
              zIndex: 0
            }}>“</span>

            <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', margin: '0 auto' }}>
              <h2 style={{
                fontSize: 'clamp(1.5rem, 4vw, 2.25rem)',
                lineHeight: 1.6,
                fontWeight: 400,
                color: 'var(--deep-brown)',
                marginBottom: '2.5rem',
                fontStyle: 'italic'
              }}>
                Working with Sankalpa Care was like finally finding a steady anchor in a stormy sea. The warmth, the professionalism, and the genuine care transformed how I view my mental health.
              </h2>
              <div className="flex items-center gap-4">
                <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--muted-terracotta)' }}></div>
                <p style={{ margin: 0, fontWeight: 500, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--muted-terracotta)' }}>Verified Client Testimonial</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unique Mindful Breath Visual */}
      <section className="section gradient-soft-ink paper-texture" style={{ backgroundColor: 'var(--soft-clay)', paddingTop: '2rem', paddingBottom: '2rem' }}>
        <div className="container text-center">
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <span className="section-tag" style={{ borderColor: 'rgba(75, 52, 37, 0.2)' }}>Take a moment</span>
            <h2 className="mb-8" style={{ fontSize: '3rem', color: 'var(--deep-brown)' }}>Pause with Us</h2>
            <div className="animate-pulse-soft" style={{
              width: '180px',
              height: '180px',
              borderRadius: '50%',
              backgroundColor: 'var(--sage-green)',
              margin: '3rem auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 60px rgba(140, 154, 122, 0.5)'
            }}>
              <span style={{ color: 'white', fontWeight: 500, letterSpacing: '0.2em' }}>BREATHE</span>
            </div>
            <p style={{ fontStyle: 'italic', color: 'var(--soft-charcoal)', fontSize: '1.25rem' }}>"In the pause, we find the path."</p>
          </div>
        </div>
      </section>

      {/* Aesthetic CTA Journey Section */}
      <div style={{ width: '100%', color: 'var(--warm-ivory)', marginBottom: '-1px' }}>
        <OrganicDivider style={{ display: 'block' }} />
      </div>
      <section className="section gradient-sunrise paper-texture" style={{
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', bottom: '-40px', left: '-20px', color: 'var(--muted-terracotta)', opacity: 0.2 }}>
          <LotusCurve style={{ transform: 'scale(2)' }} />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <span className="section-tag" style={{ backgroundColor: 'rgba(216, 183, 166, 0.2)', color: 'var(--muted-terracotta)', marginBottom: '1.5rem', border: '1px solid rgba(216, 183, 166, 0.4)' }}>The Final Step</span>
            <h2 style={{ color: 'var(--deep-brown)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', lineHeight: 1.1 }}>Ready to begin?</h2>
            <p style={{
              color: 'var(--soft-charcoal)',
              fontSize: '1.2rem',
              lineHeight: 1.8,
              marginBottom: '3rem',
              fontStyle: 'italic',
              fontWeight: 400
            }}>
              "Healing is not just the discovery of what is broken, but the quiet reclamation of what has always been whole. Your journey back to yourself starts here."
            </p>
            <div className="flex justify-center">
              <Link href="/booking" className="btn btn-primary" style={{ padding: '1.25rem 3.5rem' }}>
                Schedule Your Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

