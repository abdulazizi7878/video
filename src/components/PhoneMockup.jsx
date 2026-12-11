import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../styles/theme';
import { TechIcon } from './TechBadge';

export const PhoneMockup = ({
    width = 360,
    height = 700,
    appName = 'Expo Go',
    uiProgress = 1,
    style = {},
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const floatY = Math.sin(frame * 0.05) * 5;

    const barProgress = interpolate(uiProgress, [0, 1], [0.1, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return (
        <div
            style={{
                width,
                height,
                borderRadius: 52,
                padding: 12,
                backgroundColor: '#FFFFFF',
                border: '3px solid rgba(15, 23, 42, 0.12)',
                boxShadow: THEME.shadows.cardLarge,
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                transform: `translateY(${floatY}px)`,
                ...style,
            }}
        >
            {/* Dynamic Island Pill */}
            <div
                style={{
                    position: 'absolute',
                    top: 20,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 120,
                    height: 28,
                    borderRadius: 16,
                    backgroundColor: '#0F172A',
                    zIndex: 10,
                }}
            />

            {/* Inner Phone Screen */}
            <div
                style={{
                    flex: 1,
                    borderRadius: 42,
                    background: 'linear-gradient(180deg, #F8FAFC 0%, #EEF2F6 100%)',
                    padding: '56px 22px 18px 22px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    overflow: 'hidden',
                    position: 'relative',
                }}
            >
                {/* Status Bar */}
                <div
                    style={{
                        position: 'absolute',
                        top: 18,
                        left: 24,
                        right: 24,
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontFamily: THEME.fonts.display,
                        fontSize: 13,
                        fontWeight: 600,
                        color: THEME.colors.textMuted,
                    }}
                >
                    <span>9:41</span>
                    <span>5G</span>
                </div>

                {/* App Content */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginTop: 16 }}>
                    {/* App Header */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <TechIcon name="reactnative" size={28} color={THEME.colors.cyanAccent} />
                        <div style={{ fontFamily: THEME.fonts.display, fontSize: 22, fontWeight: 800, color: THEME.colors.textPrimary }}>
                            {appName}
                        </div>
                    </div>

                    {/* Feature Card */}
                    <div
                        style={{
                            padding: '20px',
                            borderRadius: 20,
                            backgroundColor: '#FFFFFF',
                            border: '1px solid rgba(5, 150, 105, 0.2)',
                            boxShadow: '0 4px 15px rgba(5, 150, 105, 0.06)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 14,
                        }}
                    >
                        <div style={{ fontFamily: THEME.fonts.display, fontSize: 20, fontWeight: 800, color: THEME.colors.textPrimary }}>
                            Cross-Platform
                        </div>
                        <div
                            style={{
                                height: 8,
                                borderRadius: 999,
                                backgroundColor: 'rgba(15, 23, 42, 0.06)',
                                overflow: 'hidden',
                            }}
                        >
                            <div
                                style={{
                                    width: `${barProgress * 100}%`,
                                    height: '100%',
                                    background: `linear-gradient(90deg, ${THEME.colors.emeraldAccent} 0%, ${THEME.colors.cyanAccent} 100%)`,
                                }}
                            />
                        </div>
                    </div>

                    {/* Platform items */}
                    {['iOS', 'Android'].map((platform, i) => (
                        <div
                            key={platform}
                            style={{
                                padding: '14px 16px',
                                borderRadius: 14,
                                backgroundColor: '#FFFFFF',
                                border: '1px solid rgba(15, 23, 42, 0.06)',
                                boxShadow: '0 2px 8px rgba(15, 23, 42, 0.03)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 12,
                            }}
                        >
                            <TechIcon name={i === 0 ? 'apple' : 'android'} size={20} color={i === 0 ? THEME.colors.textPrimary : THEME.colors.emeraldAccent} />
                            <span style={{ fontFamily: THEME.fonts.display, fontSize: 15, fontWeight: 600, color: THEME.colors.textPrimary }}>
                                {platform}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Bottom App Navigation Bar */}
                <div
                    style={{
                        height: 48,
                        borderRadius: 18,
                        backgroundColor: '#FFFFFF',
                        border: '1px solid rgba(15, 23, 42, 0.06)',
                        boxShadow: '0 2px 10px rgba(15, 23, 42, 0.04)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-around',
                    }}
                >
                    <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: THEME.colors.emeraldAccent, boxShadow: `0 0 8px ${THEME.colors.emeraldAccent}` }} />
                    <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'rgba(15, 23, 42, 0.2)' }} />
                    <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'rgba(15, 23, 42, 0.2)' }} />
                </div>
            </div>
        </div>
    );
};
