import React from 'react';

export const LotusCurve = ({ className = '', style = {} }) => (
    <svg className={className} style={style} width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 90C50 90 20 70 20 40C20 20 40 10 50 25C60 10 80 20 80 40C80 70 50 90 50 90Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M50 90C50 90 35 65 35 45C35 30 45 25 50 35C55 25 65 30 65 45C65 65 50 90 50 90Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M50 90V45" stroke="currentColor" strokeWidth="1.5" />
    </svg>
);

export const BotanicalVine = ({ className = '', style = {} }) => (
    <svg className={className} style={style} width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 10C50 50 150 20 180 180" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M30 40C25 25 40 20 50 30C45 45 35 50 30 40Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1" />
        <path d="M90 70C75 55 95 40 110 60C105 80 85 80 90 70Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1" />
        <path d="M150 120C130 110 160 90 170 110C165 135 140 135 150 120Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1" />
        <path d="M130 150C150 140 170 160 150 175C125 180 120 165 130 150Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1" />
    </svg>
);

export const KolamPattern = ({ className = '', style = {} }) => (
    <svg className={className} style={style} width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="3" fill="currentColor" />
        <circle cx="30" cy="30" r="3" fill="currentColor" />
        <circle cx="70" cy="30" r="3" fill="currentColor" />
        <circle cx="30" cy="70" r="3" fill="currentColor" />
        <circle cx="70" cy="70" r="3" fill="currentColor" />
        <circle cx="50" cy="15" r="3" fill="currentColor" />
        <circle cx="50" cy="85" r="3" fill="currentColor" />
        <circle cx="15" cy="50" r="3" fill="currentColor" />
        <circle cx="85" cy="50" r="3" fill="currentColor" />

        <path d="M 50 15 C 30 15, 30 30, 15 50 C 30 70, 30 85, 50 85 C 70 85, 70 70, 85 50 C 70 30, 70 15, 50 15 Z" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
        <path d="M 30 30 C 50 30, 50 15, 70 30 C 70 50, 85 50, 70 70 C 50 70, 50 85, 30 70 C 30 50, 15 50, 30 30 Z" stroke="currentColor" strokeWidth="0.5" />
    </svg>
);

export const OrganicDivider = ({ className = '', style = {} }) => (
    <svg className={className} style={style} width="100%" height="40" viewBox="0 0 1440 40" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 20C240 -10 480 30 720 20C960 10 1200 -10 1440 20V40H0V20Z" fill="currentColor" opacity="0.1" />
        <path d="M0 25C240 -5 480 35 720 25C960 15 1200 -5 1440 25V40H0V25Z" fill="currentColor" opacity="0.3" />
    </svg>
);
