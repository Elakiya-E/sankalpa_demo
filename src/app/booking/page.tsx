"use client";

import { useState } from 'react';
import { Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { LotusCurve, OrganicDivider } from '@/components/Decorations';

export default function BookingPage() {
    const [step, setStep] = useState(1);
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);

    const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"];

    const dates = Array.from({ length: 28 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() + i);
        return d;
    });

    const handleDateSelect = (date: Date) => {
        setSelectedDate(date.toDateString());
        setStep(2);
    };

    const handleTimeSelect = (time: string) => {
        setSelectedTime(time);
        setStep(3);
    };

    return (
        <div className="section gradient-sunrise paper-texture" style={{ minHeight: '100vh', paddingTop: '4rem', position: 'relative' }}>
            {/* Subtle decorative curve */}
            <div style={{ position: 'absolute', bottom: '0', right: '0', color: 'var(--muted-terracotta)', opacity: 0.15, transform: 'scale(1.5)', zIndex: 0 }}>
                <LotusCurve />
            </div>

            <div className="container" style={{ maxWidth: '800px', position: 'relative', zIndex: 1 }}>
                <div className="text-center mb-10">
                    <span className="section-tag" style={{ backgroundColor: 'transparent', border: 'none', color: 'var(--dusty-olive)' }}>Scheduling</span>
                    <h1 className="font-serif" style={{ color: 'var(--deep-brown)', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', marginBottom: '1rem' }}>Book a Consultation</h1>
                    <p style={{ color: 'var(--soft-charcoal)', fontSize: '1.25rem', maxWidth: '500px', margin: '0 auto' }}>Select a time that works best for you. All sessions are strictly confidential.</p>
                </div>

                <div className="card" style={{ padding: '3rem', minHeight: '500px', backgroundColor: 'var(--surface-ivory)', border: '1px solid var(--paper-beige)', boxShadow: 'var(--shadow-soft)' }}>
                    {/* Progress Bar */}
                    <div className="flex justify-between mb-12" style={{ position: 'relative', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
                        <div style={{ position: 'absolute', top: '50%', left: '0', width: '100%', height: '1px', backgroundColor: 'var(--paper-beige)', zIndex: 0 }}></div>
                        <div style={{ position: 'absolute', top: '50%', left: '0', width: step === 1 ? '0%' : step === 2 ? '50%' : '100%', height: '2px', backgroundColor: 'var(--muted-terracotta)', zIndex: 0, transition: 'width 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)' }}></div>

                        {[1, 2, 3].map((s) => (
                            <div key={s} style={{
                                width: '36px',
                                height: '36px',
                                borderRadius: '50%',
                                backgroundColor: step >= s ? 'var(--surface-sand)' : 'var(--warm-ivory)',
                                border: `1px solid ${step >= s ? 'var(--muted-terracotta)' : 'var(--paper-beige)'}`,
                                color: step >= s ? 'var(--muted-terracotta)' : 'var(--paper-beige)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: 500,
                                zIndex: 1,
                                fontSize: '0.875rem',
                                transition: 'all 0.4s ease'
                            }}>
                                {s}
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center justify-between mb-8">
                        <h2 className="font-serif" style={{ fontSize: '1.75rem', margin: 0, color: 'var(--deep-brown)', fontWeight: 500 }}>
                            {step === 1 ? "Select Appointment Date" : step === 2 ? "Select Preferred Time" : "Confirm Your Details"}
                        </h2>
                        {step > 1 && (
                            <button onClick={() => setStep(step - 1)} className="btn" style={{ padding: '0.5rem 0', fontSize: '0.95rem', backgroundColor: 'transparent', color: 'var(--dusty-olive)', fontWeight: 400, boxShadow: 'none' }}>
                                <ChevronLeft size={16} style={{ marginRight: '4px' }} /> Return
                            </button>
                        )}
                    </div>

                    <div style={{ minHeight: '300px' }}>
                        {step === 1 && (
                            <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">
                                {dates.map((date, i) => (
                                    <button
                                        key={i}
                                        onClick={() => handleDateSelect(date)}
                                        style={{
                                            border: `1px solid ${selectedDate === date.toDateString() ? 'var(--muted-terracotta)' : 'var(--paper-beige)'}`,
                                            backgroundColor: selectedDate === date.toDateString() ? 'var(--muted-terracotta)' : 'var(--warm-ivory)',
                                            color: selectedDate === date.toDateString() ? 'white' : 'var(--soft-charcoal)',
                                            padding: '1rem 0.5rem',
                                            borderRadius: '16px',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            gap: '0.25rem',
                                            cursor: 'pointer',
                                            transition: 'all 0.3s ease',
                                        }}
                                        onMouseEnter={(e) => {
                                            if (selectedDate !== date.toDateString()) {
                                                e.currentTarget.style.backgroundColor = 'var(--surface-sand)';
                                                e.currentTarget.style.borderColor = 'var(--muted-terracotta)';
                                            }
                                        }}
                                        onMouseLeave={(e) => {
                                            if (selectedDate !== date.toDateString()) {
                                                e.currentTarget.style.backgroundColor = 'var(--warm-ivory)';
                                                e.currentTarget.style.borderColor = 'var(--paper-beige)';
                                            }
                                        }}
                                    >
                                        <span style={{ fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.05em' }}>{date.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                                        <span style={{ fontSize: '1.25rem', fontFamily: 'var(--font-serif)', fontWeight: 600 }}>{date.getDate()}</span>
                                        <span style={{ fontSize: '0.75rem', opacity: selectedDate === date.toDateString() ? 0.9 : 0.6 }}>{date.toLocaleDateString('en-US', { month: 'short' })}</span>
                                    </button>
                                ))}
                            </div>
                        )}

                        {step === 2 && (
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {timeSlots.map(time => (
                                    <button
                                        key={time}
                                        onClick={() => handleTimeSelect(time)}
                                        style={{
                                            backgroundColor: selectedTime === time ? 'var(--dusty-olive)' : 'var(--warm-ivory)',
                                            color: selectedTime === time ? 'white' : 'var(--soft-charcoal)',
                                            border: `1px solid ${selectedTime === time ? 'var(--dusty-olive)' : 'var(--paper-beige)'}`,
                                            padding: '1.25rem',
                                            borderRadius: '16px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '0.5rem',
                                            cursor: 'pointer',
                                            fontSize: '1rem',
                                            transition: 'all 0.3s ease',
                                        }}
                                        onMouseEnter={(e) => {
                                            if (selectedTime !== time) {
                                                e.currentTarget.style.backgroundColor = 'var(--surface-sand)';
                                                e.currentTarget.style.color = 'var(--deep-brown)';
                                            }
                                        }}
                                        onMouseLeave={(e) => {
                                            if (selectedTime !== time) {
                                                e.currentTarget.style.backgroundColor = 'var(--warm-ivory)';
                                                e.currentTarget.style.color = 'var(--soft-charcoal)';
                                            }
                                        }}
                                    >
                                        <Clock size={16} /> {time}
                                    </button>
                                ))}
                            </div>
                        )}

                        {step === 3 && (
                            <div className="text-center py-4">
                                <div style={{ marginBottom: '2.5rem' }}>
                                    <CheckCircle2 color="var(--muted-terracotta)" size={56} style={{ margin: '0 auto 1.5rem auto', opacity: 0.8 }} />
                                    <h3 className="font-serif" style={{ color: 'var(--deep-brown)', fontSize: '1.5rem', marginBottom: '1rem' }}>Session Details</h3>
                                    <div style={{ backgroundColor: 'var(--surface-sand)', padding: '1.5rem', borderRadius: '16px', display: 'inline-block', textAlign: 'left', minWidth: '280px', border: '1px solid var(--paper-beige)' }}>
                                        <p style={{ margin: '0 0 0.5rem 0', color: 'var(--soft-charcoal)' }}>
                                            <strong style={{ color: 'var(--deep-brown)', fontWeight: 500 }}>Date:</strong> <span style={{ float: 'right' }}>{selectedDate}</span>
                                        </p>
                                        <p style={{ margin: '0 0 0.5rem 0', color: 'var(--soft-charcoal)' }}>
                                            <strong style={{ color: 'var(--deep-brown)', fontWeight: 500 }}>Time:</strong> <span style={{ float: 'right' }}>{selectedTime}</span>
                                        </p>
                                        <p style={{ margin: 0, color: 'var(--soft-charcoal)' }}>
                                            <strong style={{ color: 'var(--deep-brown)', fontWeight: 500 }}>Location:</strong> <span style={{ float: 'right' }}>Secure Online Portal</span>
                                        </p>
                                    </div>
                                </div>

                                <form className="flex" style={{ flexDirection: 'column', gap: '1rem', maxWidth: '400px', margin: '0 auto' }} onSubmit={(e) => {
                                    e.preventDefault();
                                    alert('Booking Request Received!');
                                }}>
                                    <input type="text" placeholder="Your Full Name" style={{ padding: '1rem 1.25rem', borderRadius: '12px', border: '1px solid var(--paper-beige)', backgroundColor: 'var(--warm-ivory)', outline: 'none', color: 'var(--deep-brown)', fontSize: '1rem' }} required />
                                    <input type="email" placeholder="Your Email Address" style={{ padding: '1rem 1.25rem', borderRadius: '12px', border: '1px solid var(--paper-beige)', backgroundColor: 'var(--warm-ivory)', outline: 'none', color: 'var(--deep-brown)', fontSize: '1rem' }} required />

                                    <div className="flex gap-4 mt-6">
                                        <button type="submit" className="btn btn-primary" style={{ flex: 1, padding: '1rem', boxShadow: 'none' }}>
                                            Confirm Appointment
                                        </button>

                                        {/* Google Calendar Link Strategy */}
                                        <a
                                            href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=Therapy+Session+with+Sankalpa+Care&details=Confidential+Therapy+Consultation&dates=${new Date(selectedDate || '').toISOString().replace(/-|:|\.\d\d\d/g, "")}/${new Date(selectedDate || '').toISOString().replace(/-|:|\.\d\d\d/g, "")}`}
                                            target="_blank"
                                            className="btn btn-outline"
                                            style={{ flex: 1, display: 'flex', gap: '0.5rem', backgroundColor: 'var(--warm-ivory)' }}
                                        >
                                            <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" fill="currentColor" /></svg>
                                            Add to GCal
                                        </a>
                                    </div>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
