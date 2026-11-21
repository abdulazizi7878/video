import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../styles/theme';
import { TechIcon } from './TechBadge';

export const PhoneMockup = ({
    width = 460,
    height = 920,
    appName = 'Expo Go',
    uiProgress = 1,
    style = {},
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Subtle 3D bob
    const floatY = Math.sin(frame * 0.06) * 8;

    // Notification drop animation
    const notifSpring = spring({
        frame: Math.max(0, frame - 35),
        fps,
        config: { damping: 16, stiffness: 140 },
    });
    const notifTranslateY = interpolate(notifSpring, [0, 1], [-80, 0]);
    const notifOpacity = interpolate(notifSpring, [0, 0.4], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    // Interactive card bar animation
    const barProgress = interpolate(uiProgress, [0, 1], [0.1, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return (
        <div
            style={{
                width,
                height,
                borderRadius: 58,
                padding: 14,
                backgroundColor: '#0A0C13',
                border: '3.5px solid rgba(255, 255, 255, 0.22)',
                boxShadow: '0 35px 100px rgba(0, 0, 0, 0.8), 0 0 50px rgba(52, 211, 153, 0.25)',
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
                    top: 24,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 140,
                    height: 32,
                    borderRadius: 20,
                    backgroundColor: '#000000',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    zIndex: 10,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 12px',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: THEME.colors.emeraldAccent }} />
                    <span style={{ fontFamily: THEME.fonts.mono, fontSize: 11, color: THEME.colors.emeraldAccent, fontWeight: 700 }}>
                        EXPO
                    </span>
                </div>
                {/* Audio wave / activity bars */}
                <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
                    {[12, 18, 10, 14].map((h, i) => (
                        <div
                            key={i}
                            style={{
                                width: 3,
                                height: h * (0.8 + Math.sin(frame * 0.2 + i) * 0.3),
                                borderRadius: 2,
                                backgroundColor: THEME.colors.jsYellow,
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Inner Phone Screen */}
            <div
                style={{
                    flex: 1,
                    borderRadius: 46,
                    background: 'linear-gradient(180deg, #101625 0%, #080A10 100%)',
                    padding: '60px 24px 20px 24px',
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
                        top: 22,
                        left: 28,
                        right: 28,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontFamily: THEME.fonts.display,
                        fontSize: 14,
                        fontWeight: 700,
                        color: THEME.colors.textSecondary,
                    }}
                >
                    <span>9:41</span>
                    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                        <span>5G</span>
                        <span>📶</span>
                        <span>100%</span>
                    </div>
                </div>

                {/* Animated Dropdown Push Notification from Dynamic Island */}
                <div
                    style={{
                        position: 'absolute',
                        top: 68,
                        left: 18,
                        right: 18,
                        padding: '12px 18px',
                        borderRadius: 18,
                        backgroundColor: 'rgba(20, 26, 42, 0.95)',
                        border: '1.5px solid rgba(52, 211, 153, 0.5)',
                        backdropFilter: 'blur(16px)',
                        boxShadow: '0 12px 30px rgba(0, 0, 0, 0.55)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        zIndex: 8,
                        opacity: notifOpacity,
                        transform: `translateY(${notifTranslateY}px)`,
                    }}
                >
                    <div
                        style={{
                            width: 32,
                            height: 32,
                            borderRadius: 10,
                            backgroundColor: 'rgba(52, 211, 153, 0.2)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <TechIcon name="expo" size={20} color={THEME.colors.emeraldAccent} />
                    </div>
                    <div style={{ flex: 1 }}>
                        <div style={{ fontFamily: THEME.fonts.display, fontSize: 13, fontWeight: 800, color: THEME.colors.textPrimary }}>
                            Fast Refresh Applied
                        </div>
                        <div style={{ fontFamily: THEME.fonts.mono, fontSize: 11, color: THEME.colors.emeraldAccent }}>
                            Updated 1 file in 32ms ✓
                        </div>
                    </div>
                </div>

                {/* Main App Content */}
                <div style={{ marginTop: 68, display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {/* App Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <span style={{ fontFamily: THEME.fonts.mono, fontSize: 13, color: THEME.colors.jsYellow, fontWeight: 700 }}>
                                NATIVE MOBILE
                            </span>
                            <div style={{ fontFamily: THEME.fonts.display, fontSize: 26, fontWeight: 900, color: THEME.colors.textPrimary }}>
                                React Native App
                            </div>
                        </div>
                        <div
                            style={{
                                width: 44,
                                height: 44,
                                borderRadius: '50%',
                                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                border: '1px solid rgba(255, 255, 255, 0.15)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <TechIcon name="reactnative" size={26} color={THEME.colors.cyanAccent} />
                        </div>
                    </div>

                    {/* Hero Card: 60 FPS Native Performance */}
                    <div
                        style={{
                            padding: '20px 22px',
                            borderRadius: 24,
                            background: 'linear-gradient(135deg, rgba(52, 211, 153, 0.18) 0%, rgba(56, 189, 248, 0.08) 100%)',
                            border: '1.5px solid rgba(52, 211, 153, 0.4)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 12,
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontFamily: THEME.fonts.mono, fontSize: 13, color: THEME.colors.textSecondary }}>
                                ENGINE PERFORMANCE
                            </span>
                            <span style={{ fontFamily: THEME.fonts.mono, fontSize: 13, color: THEME.colors.emeraldAccent, fontWeight: 700 }}>
                                60 FPS SOLID
                            </span>
                        </div>

                        <div style={{ fontFamily: THEME.fonts.display, fontSize: 32, fontWeight: 900, color: THEME.colors.textPrimary }}>
                            Hermes Engine
                        </div>

                        {/* Progress Bar */}
                        <div
                            style={{
                                height: 10,
                                borderRadius: 999,
                                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                overflow: 'hidden',
                            }}
                        >
                            <div
                                style={{
                                    width: `${barProgress * 100}%`,
                                    height: '100%',
                                    background: `linear-gradient(90deg, ${THEME.colors.emeraldAccent} 0%, ${THEME.colors.cyanAccent} 100%)`,
                                    boxShadow: `0 0 12px ${THEME.colors.emeraldAccent}`,
                                }}
                            />
                        </div>
                    </div>

                    {/* App Features List */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {[
                            { name: 'Native Camera & Sensors', icon: 'expo', color: THEME.colors.emeraldAccent },
                            { name: 'Shared JavaScript Logic', icon: 'js', color: THEME.colors.jsYellow },
                            { name: 'Single Cross-Platform Codebase', icon: 'react', color: THEME.colors.cyanAccent },
                        ].map((item, i) => (
                            <div
                                key={i}
                                style={{
                                    padding: '14px 18px',
                                    borderRadius: 18,
                                    backgroundColor: 'rgba(255, 255, 255, 0.035)',
                                    border: '1px solid rgba(255, 255, 255, 0.07)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 14,
                                }}
                            >
                                <div
                                    style={{
                                        width: 36,
                                        height: 36,
                                        borderRadius: 12,
                                        backgroundColor: `${item.color}22`,
                                        border: `1px solid ${item.color}66`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <TechIcon name={item.icon} size={20} color={item.color} />
                                </div>
                                <span style={{ fontFamily: THEME.fonts.display, fontSize: 16, fontWeight: 700, color: THEME.colors.textPrimary }}>
                                    {item.name}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom App Navigation Bar */}
                <div
                    style={{
                        height: 58,
                        borderRadius: 22,
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-around',
                    }}
                >
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                        <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: THEME.colors.emeraldAccent, boxShadow: `0 0 10px ${THEME.colors.emeraldAccent}` }} />
                        <span style={{ fontFamily: THEME.fonts.mono, fontSize: 10, color: THEME.colors.emeraldAccent, fontWeight: 700 }}>HOME</span>
                    </div>
                    <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />
                    <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />
                    <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />
                </div>
            </div>
        </div>
    );
};
