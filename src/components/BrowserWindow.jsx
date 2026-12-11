import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { THEME } from '../styles/theme';
import { TechIcon } from './TechBadge';

export const BrowserWindow = ({
    width = 880,
    height = 620,
    url = 'universe.nextjs.org',
    morphProgress = 1,
    style = {},
}) => {
    const frame = useCurrentFrame();

    const floatY = Math.sin(frame * 0.04) * 4;

    const chartProgress = interpolate(morphProgress, [0.3, 1], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const curvePath = 'M 0 90 Q 60 85, 120 70 T 240 30 T 360 45 T 480 15 L 560 22';
    const areaPath = `${curvePath} L 560 120 L 0 120 Z`;

    return (
        <div
            style={{
                width,
                height,
                borderRadius: 24,
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(15, 23, 42, 0.08)',
                boxShadow: THEME.shadows.cardLarge,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                transform: `translateY(${floatY}px)`,
                ...style,
            }}
        >
            {/* Browser chrome — clean light bar */}
            <div
                style={{
                    height: 48,
                    padding: '0 20px',
                    backgroundColor: '#F8FAFC',
                    borderBottom: '1px solid rgba(15, 23, 42, 0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                }}
            >
                <div style={{ display: 'flex', gap: 7 }}>
                    <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
                    <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
                    <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#27C93F' }} />
                </div>

                <div
                    style={{
                        marginLeft: 12,
                        flex: 1,
                        height: 30,
                        borderRadius: 8,
                        backgroundColor: '#FFFFFF',
                        border: '1px solid rgba(15, 23, 42, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        padding: '0 14px',
                        fontFamily: THEME.fonts.mono,
                        fontSize: 14,
                        color: THEME.colors.textSecondary,
                    }}
                >
                    https://{url}
                </div>
            </div>

            {/* Page content — refined light layout */}
            <div
                style={{
                    flex: 1,
                    padding: '28px 32px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 24,
                    background: 'linear-gradient(165deg, rgba(2, 132, 199, 0.04) 0%, rgba(234, 179, 8, 0.02) 100%)',
                }}
            >
                {/* Navbar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <TechIcon name="nextjs" size={28} />
                        <span
                            style={{
                                fontFamily: THEME.fonts.display,
                                fontSize: 20,
                                fontWeight: 800,
                                color: THEME.colors.textPrimary,
                            }}
                        >
                            NextApp
                        </span>
                    </div>
                </div>

                {/* Hero section card */}
                <div
                    style={{
                        padding: '26px 28px',
                        borderRadius: 18,
                        backgroundColor: '#FFFFFF',
                        border: '1px solid rgba(15, 23, 42, 0.06)',
                        boxShadow: '0 4px 20px rgba(15, 23, 42, 0.04)',
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                        <TechIcon name="react" size={22} color={THEME.colors.cyanAccent} />
                        <span
                            style={{
                                fontFamily: THEME.fonts.mono,
                                fontSize: 13,
                                color: THEME.colors.cyanAccent,
                                fontWeight: 700,
                            }}
                        >
                            React + Next.js
                        </span>
                    </div>
                    <div
                        style={{
                            fontFamily: THEME.fonts.display,
                            fontSize: 28,
                            fontWeight: 900,
                            color: THEME.colors.textPrimary,
                            lineHeight: 1.2,
                        }}
                    >
                        Modern Web Experience
                    </div>
                </div>

                {/* Chart card */}
                <div
                    style={{
                        flex: 1,
                        padding: '16px 20px',
                        borderRadius: 18,
                        backgroundColor: '#FFFFFF',
                        border: '1px solid rgba(15, 23, 42, 0.06)',
                        boxShadow: '0 4px 20px rgba(15, 23, 42, 0.03)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                    }}
                >
                    <svg width="100%" height="120" viewBox="0 0 560 120" preserveAspectRatio="none">
                        <defs>
                            <linearGradient id="chartGrad2" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor={THEME.colors.cyanAccent} stopOpacity="0.20" />
                                <stop offset="100%" stopColor={THEME.colors.cyanAccent} stopOpacity="0.0" />
                            </linearGradient>
                        </defs>
                        <path d={areaPath} fill="url(#chartGrad2)" opacity={chartProgress} />
                        <path
                            d={curvePath}
                            fill="none"
                            stroke={THEME.colors.cyanAccent}
                            strokeWidth="2.5"
                            strokeDasharray="600"
                            strokeDashoffset={interpolate(chartProgress, [0, 1], [600, 0])}
                        />
                    </svg>
                </div>
            </div>
        </div>
    );
};
