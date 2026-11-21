import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../styles/theme';
import { SceneTransition } from '../components/SceneTransition';
import { AnimatedText } from '../components/AnimatedText';
import { TechIcon } from '../components/TechBadge';

const MAIN_HUBS = [
    {
        name: 'Web Apps',
        tech: 'React & Next.js',
        icon: 'nextjs',
        color: THEME.colors.cyanAccent,
        x: -270,
        y: -140,
    },
    {
        name: 'Mobile Apps',
        tech: 'React Native & Expo',
        icon: 'expo',
        color: THEME.colors.emeraldAccent,
        x: 270,
        y: -140,
    },
    {
        name: 'Cloud & APIs',
        tech: 'Node.js & Express',
        icon: 'nodejs',
        color: THEME.colors.jsYellow,
        x: -270,
        y: 150,
    },
    {
        name: 'Video & Desktop',
        tech: 'Remotion & Electron',
        icon: 'remotion',
        color: THEME.colors.violetAccent,
        x: 270,
        y: 150,
    },
];

const OUTER_SATELLITES = [
    { label: 'TypeScript', color: '#3178C6', x: -360, y: 0 },
    { label: 'npm Registry', color: '#CB3837', x: 0, y: -260 },
    { label: 'Vite Engine', color: '#BD34FE', x: 360, y: 0 },
    { label: 'Bun Runtime', color: '#FBF0DF', x: 0, y: 260 },
];

export const RevealScene = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const localFrame = Math.max(0, frame - THEME.scenes.reveal.start);

    // Dynamic spring convergence from outer galaxy into orbital positions
    const converge = spring({
        frame: localFrame,
        fps,
        config: { damping: 16, stiffness: 100 },
    });

    const pulse = 1 + Math.sin(localFrame * 0.12) * 0.05;
    const rotateAngle = localFrame * 0.8;
    const photonT = ((localFrame * 2.2) % 100) / 100;

    return (
        <SceneTransition
            startFrame={THEME.scenes.reveal.start}
            endFrame={THEME.scenes.reveal.end}
        >
            <AnimatedText
                tag="06 // THE UNIVERSE"
                tagColor={THEME.colors.jsYellow}
                text="ይህ ማለት JavaScript ሁሉንም በቀጥታ ያደርጋል ማለት አይደለም። ግን ትልቅ የቴክኖሎጂ ኢኮሲስተም አለው።"
                highlightWords={[
                    { word: 'JavaScript', color: THEME.colors.jsYellow },
                    { word: 'ትልቅ የቴክኖሎጂ ኢኮሲስተም', color: THEME.colors.emeraldAccent },
                ]}
                fontSize={38}
                fontWeight={700}
                style={{ marginBottom: 28 }}
            />

            {/* Galaxy Tech Constellation */}
            <div
                style={{
                    position: 'relative',
                    width: 940,
                    height: 680,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                {/* SVG Neural Mesh & Constellation Links */}
                <svg
                    width="940"
                    height="680"
                    viewBox="0 0 940 680"
                    style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
                >
                    <defs>
                        <filter id="revealGlow" x="-20%" y="-20%" width="140%" height="140%">
                            <feGaussianBlur stdDeviation="4" result="blur" />
                            <feMerge>
                                <feMergeNode in="blur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>

                    {/* Concentric gravitational rings */}
                    <circle cx="470" cy="340" r="150" fill="none" stroke="rgba(247, 223, 30, 0.2)" strokeWidth="1.5" strokeDasharray="8 6" />
                    <circle cx="470" cy="340" r="260" fill="none" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1.2" strokeDasharray="5 5" />

                    {/* Connecting lines from Core to Main Hubs */}
                    {MAIN_HUBS.map((hub, idx) => {
                        const targetX = 470 + hub.x;
                        const targetY = 340 + hub.y;
                        const curX = interpolate(converge, [0, 1], [470 + hub.x * 1.5, targetX]);
                        const curY = interpolate(converge, [0, 1], [340 + hub.y * 1.5, targetY]);

                        return (
                            <g key={idx}>
                                <line
                                    x1="470"
                                    y1="340"
                                    x2={curX}
                                    y2={curY}
                                    stroke={`${hub.color}55`}
                                    strokeWidth="2.5"
                                    strokeDasharray="6 6"
                                />
                                <circle
                                    cx={interpolate(photonT, [0, 1], [470, curX])}
                                    cy={interpolate(photonT, [0, 1], [340, curY])}
                                    r="5"
                                    fill={hub.color}
                                    filter="url(#revealGlow)"
                                />
                            </g>
                        );
                    })}
                </svg>

                {/* Center JS Sun Core */}
                <div
                    style={{
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 5,
                    }}
                >
                    <div
                        style={{
                            position: 'absolute',
                            width: 250,
                            height: 250,
                            borderRadius: '50%',
                            border: `2px dashed ${THEME.colors.jsYellowSoft}`,
                            transform: `rotate(${rotateAngle}deg)`,
                        }}
                    />

                    <div
                        style={{
                            width: 170,
                            height: 170,
                            borderRadius: 36,
                            background: 'linear-gradient(145deg, #FFE438 0%, #E6C600 100%)',
                            color: '#07080C',
                            fontFamily: THEME.fonts.display,
                            fontSize: 84,
                            fontWeight: 900,
                            display: 'flex',
                            alignItems: 'flex-end',
                            justifyContent: 'flex-end',
                            padding: 20,
                            boxShadow: `0 0 80px ${THEME.colors.jsYellowGlow}, 0 20px 45px rgba(0, 0, 0, 0.7)`,
                            transform: `scale(${interpolate(converge, [0, 1], [0.6, 1]) * pulse})`,
                            zIndex: 4,
                            boxSizing: 'border-box',
                        }}
                    >
                        JS
                    </div>
                </div>

                {/* 4 Main Ecosystem Planetary Hubs */}
                {MAIN_HUBS.map((hub, idx) => {
                    const tx = interpolate(converge, [0, 1], [hub.x * 1.5, hub.x]);
                    const ty = interpolate(converge, [0, 1], [hub.y * 1.5, hub.y]);
                    const hubFloat = Math.sin(frame * 0.06 + idx * 1.2) * 5;

                    return (
                        <div
                            key={hub.name}
                            style={{
                                position: 'absolute',
                                transform: `translate(${tx}px, ${ty + hubFloat}px)`,
                                padding: '14px 20px',
                                borderRadius: 18,
                                backgroundColor: 'rgba(15, 20, 32, 0.95)',
                                border: `2px solid ${hub.color}`,
                                display: 'flex',
                                alignItems: 'center',
                                gap: 12,
                                boxShadow: `0 16px 40px rgba(0, 0, 0, 0.65), 0 0 24px ${hub.color}33`,
                                backdropFilter: 'blur(16px)',
                                zIndex: 6,
                            }}
                        >
                            <div
                                style={{
                                    width: 36,
                                    height: 36,
                                    borderRadius: 12,
                                    backgroundColor: `${hub.color}22`,
                                    border: `1px solid ${hub.color}66`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                <TechIcon name={hub.icon} size={22} color={hub.color} />
                            </div>
                            <div>
                                <div style={{ fontFamily: THEME.fonts.mono, fontSize: 11, color: hub.color, fontWeight: 700, textTransform: 'uppercase' }}>
                                    {hub.name}
                                </div>
                                <div style={{ fontFamily: THEME.fonts.display, fontSize: 17, fontWeight: 800, color: THEME.colors.textPrimary, marginTop: 2 }}>
                                    {hub.tech}
                                </div>
                            </div>
                        </div>
                    );
                })}

                {/* Outer Orbit Micro Satellites */}
                {OUTER_SATELLITES.map((sat, idx) => {
                    const stx = interpolate(converge, [0, 1], [sat.x * 1.3, sat.x]);
                    const sty = interpolate(converge, [0, 1], [sat.y * 1.3, sat.y]);

                    return (
                        <div
                            key={sat.label}
                            style={{
                                position: 'absolute',
                                transform: `translate(${stx}px, ${sty}px)`,
                                padding: '6px 14px',
                                borderRadius: 999,
                                backgroundColor: 'rgba(12, 16, 26, 0.85)',
                                border: `1px solid ${sat.color}55`,
                                fontFamily: THEME.fonts.mono,
                                fontSize: 13,
                                fontWeight: 700,
                                color: sat.color,
                                boxShadow: `0 8px 20px rgba(0, 0, 0, 0.5), 0 0 14px ${sat.color}22`,
                                zIndex: 5,
                            }}
                        >
                            {sat.label}
                        </div>
                    );
                })}
            </div>
        </SceneTransition>
    );
};
