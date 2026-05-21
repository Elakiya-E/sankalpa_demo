"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, Users, Sparkles, Sprout } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TherapyCarousel() {
    const [isHovered, setIsHovered] = useState(false);

    const globalCardStyle = {
        flexShrink: 0,
        width: '380px', // Uniform identical sizing
        height: '450px',
        display: 'flex',
        flexDirection: 'column' as const,
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center' as const,
        borderRadius: 'var(--radius-xl, 24px)',
        transition: 'all 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)',
        padding: '3rem',
        position: 'relative' as const,
        border: '1px solid var(--paper-beige)',
        boxShadow: 'var(--shadow-sm)'
    };

    // Smooth infinite CSS Marquee
    const marqueeStyle = `
        @keyframes scrollMarquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(calc(-50% - 1.25rem)); } /* Shifts exactly half the total width including gap */
        }
        
        .marquee-track {
            display: flex;
            gap: 2.5rem;
            width: fit-content;
            animation: scrollMarquee 25s linear infinite;
        }
        
        .marquee-track.paused {
            animation-play-state: paused;
        }

        @media (max-width: 768px) {
            .therapy-carousel > div.card {
                width: 85vw !important;
                height: 400px !important;
            }
        }
    `;

    // Extracting the cards into an array so we can duplicate them perfectly for the seamless loop
    const cards = [
        <div key="c1" className="card paper-texture" style={{ ...globalCardStyle, backgroundColor: 'var(--sage-green)', color: 'white' }}>
            <Heart size={48} style={{ marginBottom: '1.5rem', opacity: 0.9 }} />
            <h3 style={{ color: 'white', fontSize: '2rem', fontFamily: 'var(--font-serif)', marginBottom: '1rem' }}>Individual</h3>
            <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '2rem' }}>
                Deep one-on-one sessions designed to untangle complex emotions and build lasting resilience.
            </p>
            <Link href="/services#individual" className="btn" style={{ backgroundColor: 'white', color: 'var(--sage-green)', border: 'none', padding: '0.75rem 1.5rem', fontSize: '0.9rem' }}>
                Explore Care
            </Link>
        </div>,
        <div key="c2" className="card paper-texture" style={{ ...globalCardStyle, backgroundColor: 'var(--surface-clay)' }}>
            <Users color="var(--deep-brown)" size={48} style={{ marginBottom: '1.5rem', opacity: 0.9 }} />
            <h3 style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', color: 'var(--deep-brown)', marginBottom: '1rem' }}>Couples</h3>
            <p style={{ fontSize: '1rem', color: 'var(--soft-charcoal)', lineHeight: 1.6, marginBottom: '2rem' }}>
                Restoring communication and intimacy through guided collaborative therapeutic work.
            </p>
            <Link href="/services#couples" className="btn" style={{ backgroundColor: 'var(--deep-brown)', color: 'white', border: 'none', padding: '0.75rem 1.5rem', fontSize: '0.9rem' }}>
                Explore Care
            </Link>
        </div>,
        <div key="c3" className="card paper-texture" style={{ ...globalCardStyle, backgroundColor: 'var(--surface-sand)' }}>
            <Sparkles color="var(--muted-terracotta)" size={48} style={{ marginBottom: '1.5rem', opacity: 0.9 }} />
            <h3 style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', color: 'var(--deep-brown)', marginBottom: '1rem' }}>Trauma</h3>
            <p style={{ fontSize: '1rem', color: 'var(--soft-charcoal)', lineHeight: 1.6, marginBottom: '2rem' }}>
                A gentle, paced approach to processing painful memories and reclaiming your narrative safely.
            </p>
            <Link href="/services#trauma" className="btn" style={{ backgroundColor: 'var(--muted-terracotta)', color: 'white', border: 'none', padding: '0.75rem 1.5rem', fontSize: '0.9rem' }}>
                Explore Care
            </Link>
        </div>,
        <div key="c4" className="card paper-texture" style={{ ...globalCardStyle, backgroundColor: 'var(--surface-ivory)' }}>
            <Sprout color="var(--dusty-olive)" size={48} style={{ marginBottom: '1.5rem', opacity: 0.9 }} />
            <h3 style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', color: 'var(--deep-brown)', marginBottom: '1rem' }}>Adolescent</h3>
            <p style={{ fontSize: '1rem', color: 'var(--soft-charcoal)', lineHeight: 1.6, marginBottom: '2rem' }}>
                Navigating the complex emotional landscape of growth with specialized youth-centered counseling.
            </p>
            <Link href="/services#adolescent" className="btn btn-outline" style={{ borderColor: 'var(--dusty-olive)', color: 'var(--dusty-olive)', padding: '0.75rem 1.5rem', fontSize: '0.9rem' }}>
                Explore Care
            </Link>
        </div>
    ];

    return (
        <div
            style={{ width: '100%', overflow: 'hidden', position: 'relative' }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={() => setIsHovered(true)}
            onTouchEnd={() => setIsHovered(false)}
        >
            <style dangerouslySetInnerHTML={{ __html: marqueeStyle }} />

            {/* Fade overlays for the edges to blend smoothly */}
            <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '10vw', background: 'linear-gradient(to right, var(--bg-color), transparent)', zIndex: 2, pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '10vw', background: 'linear-gradient(to left, var(--bg-color), transparent)', zIndex: 2, pointerEvents: 'none' }} />

            {/* Continuous Marquee Track */}
            <div className={`marquee-track ${isHovered ? 'paused' : ''}`}>
                {/* Original Set */}
                {cards}
                {/* Duplicated Set for infinite seamless scrolling */}
                {cards}
            </div>
        </div>
    );
}
