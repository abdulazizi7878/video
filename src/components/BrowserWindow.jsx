import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { THEME } from '../styles/theme';
import { TechIcon } from './TechBadge';

export const BrowserWindow = ({
    width = 920,
    height = 680,
    url = 'universe.nextjs.org',
    morphProgress = 1,
    style = {},
}) => {
    const frame = useCurrentFrame();

    // Floating subtle bob
    const floatY = Math.sin(frame * 0.05) * 6;

    // Interactive chart animation
    const chartProgress = interpolate(morphProgress, [0.3, 1], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    // Coordinates for smooth SVG sparkline curve
    // Points across 500px width: (0, 90), (100, 75), (200, 30), (300, 50), (400, 15), (500, 20)
    const curvePath = 'M 0 90 Q 60 85, 120 70 T 240 30 T 360 45 T 480 15 L 560 22';
    const areaPath = `${curvePath} L 560 120 L 0 120 Z`;

    return (
        <div
            style={{
                width,
                height,
                borderRadius: 28,
                backgroundColor: 'rgba(15, 20, 32, 0.95)',
                border: '1.5px solid rgba(56, 189, 248, 0.3)',
                boxShadow: '0 30px 90px rgba(0, 0, 0, 0.7), 0 0 40px rgba(56, 189, 248, 0.15)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                transform: `translateY(${floatY}px)`,
                backdropFilter: 'blur(16px)',
                ...style,
            }}
        >
            {/* Browser Window Chrome */}
            <div
                style={{
                    height: 56,
                    padding: '0 24px',
                    backgroundColor: '#090D15',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                }}
            >
                {/* Traffic lights */}
                <div style={{ display: 'flex', gap: 8 }}>
                    <span style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
                    <span style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
                    <span style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#27C93F' }} />
                </div>

                {/* URL Bar */}
                <div
                    style={{
                        marginLeft: 16,
                        flex: 1,
                        height: 34,
                        borderRadius: 10,
                        backgroundColor: 'rgba(255, 255, 255, 0.06)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0 16px',
                        fontFamily: THEME.fonts.mono,
                        fontSize: 16,
                        color: THEME.colors.textSecondary,
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ color: THEME.colors.emeraldAccent, fontSize: 13 }}>🔒</span>
                        <span>https://{url}</span>
                    </div>
                    <span style={{ fontSize: 13, color: THEME.colors.cyanAccent, fontWeight: 700 }}>
                        ⚡ 14ms
                    </span>
                </div>
            </div>

            {/* Webpage Content */}
            <div
                style={{
                    flex: 1,
                    padding: '28px 36px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 24,
                    background: 'linear-gradient(165deg, rgba(56, 189, 248, 0.06) 0%, rgba(247, 223, 30, 0.03) 100%)',
                }}
            >
                {/* Navbar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <TechIcon name="nextjs" size={32} />
                        <span
                            style={{
                                fontFamily: THEME.fonts.display,
                                fontSize: 24,
                                fontWeight: 900,
                                color: THEME.colors.textPrimary,
                                letterSpacing: -0.5,
                            }}
                        >
                            NextApp
                        </span>
                    </div>

                    <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
                        {['Components', 'Performance', 'Deploy'].map((item) => (
                            <span
                                key={item}
                                style={{
                                    fontFamily: THEME.fonts.display,
                                    fontSize: 16,
                                    color: THEME.colors.textSecondary,
                                    fontWeight: 600,
                                }}
                            >
                                {item}
                            </span>
                        ))}
                        <div
                            style={{
                                padding: '6px 18px',
                                borderRadius: 8,
                                backgroundColor: THEME.colors.jsYellow,
                                color: '#07080C',
                                fontFamily: THEME.fonts.display,
                                fontSize: 15,
                                fontWeight: 800,
                            }}
                        >
                            Sign In
                        </div>
                    </div>
                </div>

                {/* Hero Banner with Code-to-UI feel */}
                <div
                    style={{
                        padding: '24px 28px',
                        borderRadius: 20,
                        backgroundColor: 'rgba(255, 255, 255, 0.035)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                    }}
                >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <TechIcon name="react" size={24} color={THEME.colors.cyanAccent} />
                            <span
                                style={{
                                    fontFamily: THEME.fonts.mono,
                                    fontSize: 15,
                                    color: THEME.colors.cyanAccent,
                                    fontWeight: 700,
                                }}
                            >
                                REACT 19 • SERVER ACTIONS
                            </span>
                        </div>
                        <div
                            style={{
                                fontFamily: THEME.fonts.display,
                                fontSize: 32,
                                fontWeight: 900,
                                color: THEME.colors.textPrimary,
                                letterSpacing: -0.5,
                            }}
                        >
                            Ultra-Fast Modern Web Experience
                        </div>
                        <div
                            style={{
                                fontFamily: THEME.fonts.display,
                                fontSize: 16,
                                color: THEME.colors.textSecondary,
                            }}
                        >
                            Zero client-bundle overhead with streaming server rendering
                        </div>
                    </div>

                    {/* Performance Score Badge */}
                    <div
                        style={{
                            width: 90,
                            height: 90,
                            borderRadius: '50%',
                            border: `4px solid ${THEME.colors.emeraldAccent}`,
                            boxShadow: `0 0 24px ${THEME.colors.emeraldAccent}44`,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: 'rgba(52, 211, 153, 0.1)',
                        }}
                    >
                        <span style={{ fontFamily: THEME.fonts.display, fontSize: 30, fontWeight: 900, color: THEME.colors.emeraldAccent }}>
                            100
                        </span>
                        <span style={{ fontFamily: THEME.fonts.mono, fontSize: 11, color: THEME.colors.emeraldAccent, fontWeight: 700 }}>
                            SCORE
                        </span>
                    </div>
                </div>

                {/* Dashboard Stats & Interactive Chart */}
                <div style={{ display: 'flex', gap: 20 }}>
                    {/* Real-time traffic chart card */}
                    <div
                        style={{
                            flex: 1.4,
                            padding: '20px 24px',
                            borderRadius: 18,
                            backgroundColor: 'rgba(255, 255, 255, 0.03)',
                            border: '1px solid rgba(255, 255, 255, 0.07)',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <div style={{ fontFamily: THEME.fonts.mono, fontSize: 13, color: THEME.colors.textMuted }}>
                                    REAL-TIME TRAFFIC
                                </div>
                                <div style={{ fontFamily: THEME.fonts.display, fontSize: 24, fontWeight: 800, color: THEME.colors.textPrimary, marginTop: 4 }}>
                                    1.2M req/sec
                                </div>
                            </div>
                            <span style={{ padding: '4px 10px', borderRadius: 999, backgroundColor: 'rgba(52, 211, 153, 0.15)', color: THEME.colors.emeraldAccent, fontFamily: THEME.fonts.mono, fontSize: 13, fontWeight: 700 }}>
                                +38% ↗
                            </span>
                        </div>

                        {/* Animated SVG Curve */}
                        <div style={{ height: 110, position: 'relative', marginTop: 10, overflow: 'hidden' }}>
                            <svg width="100%" height="100%" viewBox="0 0 560 120" preserveAspectRatio="none">
                                <defs>
                                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor={THEME.colors.cyanAccent} stopOpacity="0.35" />
                                        <stop offset="100%" stopColor={THEME.colors.cyanAccent} stopOpacity="0.0" />
                                    </linearGradient>
                                </defs>
                                <path d={areaPath} fill="url(#chartGrad)" opacity={chartProgress} />
                                <path
                                    d={curvePath}
                                    fill="none"
                                    stroke={THEME.colors.cyanAccent}
                                    strokeWidth="3.5"
                                    strokeDasharray="600"
                                    strokeDashoffset={interpolate(chartProgress, [0, 1], [600, 0])}
                                />
                                {chartProgress > 0.8 && (
                                    <circle cx="480" cy="15" r="5" fill={THEME.colors.jsYellow} />
                                )}
                            </svg>
                        </div>
                    </div>

                    {/* Features side pills */}
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {[
                            { title: 'Server Components', desc: 'Zero client JS bundle', icon: 'nextjs', color: THEME.colors.jsYellow },
                            { title: 'Edge Network API', desc: 'Sub-millisecond cold starts', icon: 'react', color: THEME.colors.cyanAccent },
                            { title: 'Dynamic Turbopack', desc: 'Instant hot-module reload', icon: 'js', color: THEME.colors.emeraldAccent },
                        ].map((feat, i) => (
                            <div
                                key={i}
                                style={{
                                    flex: 1,
                                    padding: '12px 18px',
                                    borderRadius: 14,
                                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                                    border: `1px solid ${feat.color}33`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 14,
                                }}
                            >
                                <TechIcon name={feat.icon} size={24} color={feat.color} />
                                <div>
                                    <div style={{ fontFamily: THEME.fonts.display, fontSize: 16, fontWeight: 700, color: THEME.colors.textPrimary }}>
                                        {feat.title}
                                    </div>
                                    <div style={{ fontFamily: THEME.fonts.mono, fontSize: 13, color: THEME.colors.textSecondary }}>
                                        {feat.desc}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
