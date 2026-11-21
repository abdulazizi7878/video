import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { THEME } from '../styles/theme';

// Pre-calculated deterministic floating particles
const PARTICLES = Array.from({ length: 28 }, (_, i) => ({
    id: i,
    x: ((i * 37) % 100),
    speed: 0.3 + ((i * 19) % 70) / 100,
    size: 2 + ((i * 13) % 4),
    initialY: ((i * 47) % 100),
    opacity: 0.15 + ((i * 23) % 50) / 100,
}));

export const GlowBackground = ({
    accentColor = THEME.colors.jsYellow,
    intensity = 1,
    showHud = false,
    showProgressBar = false,
}) => {
    const frame = useCurrentFrame();

    // Subtle ambient aura drift
    const driftX = Math.sin(frame * 0.02) * 40;
    const driftY = Math.cos(frame * 0.015) * 35;
    const gridOffset = (frame * 0.35) % 64;

    const overallProgress = Math.min(100, Math.max(0, (frame / 1800) * 100));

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
            {/* Architectural grid */}
            <div
                style={{
                    position: 'absolute',
                    inset: -120,
                    backgroundImage: `
                        linear-gradient(to right, rgba(255, 255, 255, 0.035) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(255, 255, 255, 0.035) 1px, transparent 1px)
                    `,
                    backgroundSize: '64px 64px',
                    transform: `translate(${gridOffset}px, ${gridOffset}px)`,
                }}
            />

            {/* Glowing top ambient aura */}
            <div
                style={{
                    position: 'absolute',
                    top: '15%',
                    left: '50%',
                    width: 850,
                    height: 850,
                    borderRadius: '50%',
                    transform: `translate(calc(-50% + ${driftX}px), ${driftY}px)`,
                    background: `radial-gradient(circle, ${THEME.colors.jsYellowGlow} 0%, rgba(247,223,30,0) 65%)`,
                    opacity: 0.38 * intensity,
                    filter: 'blur(55px)',
                }}
            />

            {/* Lower scene accent aura */}
            <div
                style={{
                    position: 'absolute',
                    bottom: '10%',
                    left: '50%',
                    width: 800,
                    height: 800,
                    borderRadius: '50%',
                    transform: `translate(calc(-50% - ${driftX * 0.8}px), ${-driftY * 0.8}px)`,
                    background: `radial-gradient(circle, ${accentColor}44 0%, transparent 70%)`,
                    opacity: 0.52 * intensity,
                    filter: 'blur(60px)',
                }}
            />

            {/* Floating micro particles */}
            {PARTICLES.map((p) => {
                const yPercent = (p.initialY - (frame * p.speed * 0.12)) % 100;
                const normalizedY = yPercent < 0 ? yPercent + 100 : yPercent;
                const waveX = Math.sin((frame * 0.03) + p.id) * 12;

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
                            backgroundColor: p.id % 3 === 0 ? THEME.colors.jsYellow : accentColor,
                            opacity: p.opacity * 0.7,
                            boxShadow: `0 0 10px ${accentColor}`,
                        }}
                    />
                );
            })}

            {/* Optional Standalone Top HUD */}
            {showHud && (
                <div
                    style={{
                        position: 'absolute',
                        top: 24,
                        left: 48,
                        right: 48,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontFamily: THEME.fonts.mono,
                        fontSize: 16,
                        letterSpacing: 2,
                        color: 'rgba(255, 255, 255, 0.45)',
                        zIndex: 20,
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div
                            style={{
                                width: 9,
                                height: 9,
                                borderRadius: '50%',
                                backgroundColor: accentColor,
                                boxShadow: `0 0 12px ${accentColor}`,
                            }}
                        />
                        <span>JAVASCRIPT ECOSYSTEM</span>
                    </div>
                    <div style={{ color: THEME.colors.jsYellow, fontWeight: 700 }}>
                        60 FPS • 4K READY
                    </div>
                </div>
            )}

            {/* Optional Standalone Bottom Progress Bar */}
            {showProgressBar && (
                <div
                    style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: 5,
                        backgroundColor: 'rgba(255, 255, 255, 0.08)',
                        zIndex: 30,
                    }}
                >
                    <div
                        style={{
                            width: `${overallProgress}%`,
                            height: '100%',
                            background: `linear-gradient(90deg, ${THEME.colors.jsYellow} 0%, ${accentColor} 100%)`,
                            boxShadow: `0 0 14px ${accentColor}`,
                        }}
                    />
                </div>
            )}
        </div>
    );
};
