"use client";

interface ArchPortraitProps {
    src: string;
    alt?: string;
}

export default function ArchPortrait({ src, alt = "Therapist Portrait" }: ArchPortraitProps) {
    return (
        <div
            className="arch-frame-img"
            style={{ background: 'linear-gradient(160deg, #DCC7AA, #C9A98A)' }}
        >
            <img
                src={src}
                alt={alt}
                onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = 'none';
                }}
            />
        </div>
    );
}
