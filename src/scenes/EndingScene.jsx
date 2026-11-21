import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../styles/theme';
import { SceneTransition } from '../components/SceneTransition';
import { AnimatedText } from '../components/AnimatedText';

export const EndingScene = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const localFrame = Math.max(0, frame - THEME.scenes.ending.start);

    // Dynamic elastic entrance
    const logoPop = spring({
        frame: localFrame,
        fps,
        config: { damping: 14, stiffness: 130 },
    });

    const ctaSpring = spring({
        frame: Math.max(0, localFrame - 20),
        fps,
        config: { damping: 16, stiffness: 120 },
    });

    const pulse = 1 + Math.sin(localFrame * 0.15) * 0.05;

    // Light flare sweep across the logo (progress 0 to 1)
    const flarePos = interpolate(localFrame, [10, 80], [-100, 200], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return (
        <SceneTransition
            startFrame={THEME.scenes.ending.start}
            endFrame={THEME.scenes.ending.end}
            fadeFrames={10}
        >
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                }}
            >
                {/* Scene Tag */}
                <div
                    style={{
                        padding: '6px 20px',
                        borderRadius: 999,
                        backgroundColor: 'rgba(247, 223, 30, 0.12)',
                        border: `1.5px solid ${THEME.colors.jsYellow}66`,
                        fontFamily: THEME.fonts.mono,
                        fontSize: 16,
                        fontWeight: 800,
                        color: THEME.colors.jsYellow,
                        letterSpacing: 2,
                        marginBottom: 40,
                        boxShadow: `0 0 25px ${THEME.colors.jsYellow}33`,
                    }}
                >
                    ONE LANGUAGE • ENDLESS POSSIBILITIES
                </div>

                {/* Central Glowing 3D Golden JS Emblem with Light Sweep */}
                <div
                    style={{
                        position: 'relative',
                        width: 260,
                        height: 260,
                        borderRadius: 52,
                        background: 'linear-gradient(145deg, #FFE438 0%, #D4AF00 100%)',
                        color: '#07080C',
                        fontFamily: THEME.fonts.display,
                        fontSize: 130,
                        fontWeight: 900,
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'flex-end',
                        padding: 28,
                        boxShadow: `0 0 130px ${THEME.colors.jsYellowGlow}, 0 30px 80px rgba(0, 0, 0, 0.8)`,
                        transform: `scale(${interpolate(logoPop, [0, 1], [0.6, 1.05]) * pulse})`,
                        marginBottom: 48,
                        overflow: 'hidden',
                        boxSizing: 'border-box',
                    }}
                >
                    JS

                    {/* Light Flare / Shine Sweep */}
                    <div
                        style={{
                            position: 'absolute',
                            top: -40,
                            bottom: -40,
                            left: `${flarePos}%`,
                            width: 60,
                            transform: 'rotate(25deg)',
                            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)',
                            pointerEvents: 'none',
                        }}
                    />
                </div>

                {/* Big Bold Headline */}
                <AnimatedText
                    text="What will YOU build?"
                    fontSize={68}
                    fontWeight={900}
                    color={THEME.colors.jsYellow}
                    isEthiopic={false}
                    delay={6}
                    style={{
                        marginBottom: 20,
                        textShadow: `0 0 40px ${THEME.colors.jsYellow}66`,
                    }}
                />

                {/* Amharic Subtitle */}
                <AnimatedText
                    text="አንተስ JavaScript በመጠቀም ምን መገንባት ትፈልጋለህ?"
                    highlightWords={[
                        { word: 'JavaScript', color: THEME.colors.jsYellow },
                        { word: 'ምን መገንባት ትፈልጋለህ?', color: THEME.colors.cyanAccent },
                    ]}
                    fontSize={44}
                    fontWeight={700}
                    delay={16}
                    style={{ marginBottom: 48 }}
                />

                {/* Call To Action Buttons / Social Engagement Strip */}
                <div
                    style={{
                        display: 'flex',
                        gap: 16,
                        opacity: interpolate(ctaSpring, [0, 1], [0, 1]),
                        transform: `translateY(${interpolate(ctaSpring, [0, 1], [30, 0])}px)`,
                    }}
                >
                    {[
                        { label: '💬 Drop your favorite tech below', color: THEME.colors.jsYellow },
                        { label: '❤️ Like & Follow for more', color: THEME.colors.cyanAccent },
                    ].map((item, i) => (
                        <div
                            key={i}
                            style={{
                                padding: '14px 28px',
                                borderRadius: 999,
                                backgroundColor: 'rgba(17, 23, 38, 0.95)',
                                border: `1.5px solid ${item.color}66`,
                                fontFamily: THEME.fonts.display,
                                fontSize: 18,
                                fontWeight: 800,
                                color: THEME.colors.textPrimary,
                                boxShadow: `0 10px 30px rgba(0, 0, 0, 0.5), 0 0 20px ${item.color}22`,
                            }}
                        >
                            {item.label}
                        </div>
                    ))}
                </div>
            </div>
        </SceneTransition>
    );
};
