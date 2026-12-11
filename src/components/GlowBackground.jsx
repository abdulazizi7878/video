import React from 'react';
import { useCurrentFrame } from 'remotion';
import { THEME } from '../styles/theme';

// Minimal subtle particles — just 8
const PARTICLES = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    x: ((i * 37 + 15) % 100),
    speed: 0.2 + ((i * 19) % 50) / 100,
    size: 2 + ((i * 13) % 3),
    initialY: ((i * 47 + 10) % 100),
    opacity: 0.08 + ((i * 11) % 30) / 100,
}));

export const GlowBackground = ({
    accentColor = THEME.colors.jsYellow,
    intensity = 1,
}) => {
    const frame = useCurrentFrame();

    const driftX = Math.sin(frame * 0.015) * 30;
    const driftY = Math.cos(frame * 0.012) * 25;

    return (
        <div
            style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: THEME.colors.bgPrimary,
                overflow: 'hidden',
                pointerEvents: 'none',
            }}
        >
            {/* Primary ambient aura — top center */}
            <div
                style={{
                    position: 'absolute',
                    top: '20%',
                    left: '50%',
                    width: 700,
                    height: 700,
                    borderRadius: '50%',
                    transform: `translate(calc(-50% + ${driftX}px), ${driftY}px)`,
                    background: `radial-gradient(circle, ${accentColor}30 0%, transparent 65%)`,
                    opacity: 0.35 * intensity,
                    filter: 'blur(60px)',
                }}
            />

            {/* Secondary ambient aura — bottom */}
            <div
                style={{
                    position: 'absolute',
                    bottom: '15%',
                    left: '50%',
                    width: 600,
                    height: 600,
                    borderRadius: '50%',
                    transform: `translate(calc(-50% - ${driftX * 0.6}px), ${-driftY * 0.6}px)`,
                    background: `radial-gradient(circle, ${accentColor}22 0%, transparent 70%)`,
                    opacity: 0.3 * intensity,
                    filter: 'blur(70px)',
                }}
            />

            {/* Sparse floating particles */}
            {PARTICLES.map((p) => {
                const yPercent = (p.initialY - (frame * p.speed * 0.08)) % 100;
                const normalizedY = yPercent < 0 ? yPercent + 100 : yPercent;
                const waveX = Math.sin((frame * 0.02) + p.id) * 8;

                return (
                    <div
                        key={p.id}
                        style={{
                            position: 'absolute',
                            left: `calc(${p.x}% + ${waveX}px)`,
                            top: `${normalizedY}%`,
                            width: p.size,
                            height: p.size,
                            borderRadius: '50%',
                            backgroundColor: accentColor,
                            opacity: p.opacity * 0.5,
                        }}
                    />
                );
            })}
        </div>
    );
};
