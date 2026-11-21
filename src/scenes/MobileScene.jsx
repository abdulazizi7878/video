import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../styles/theme';
import { SceneTransition } from '../components/SceneTransition';
import { AnimatedText } from '../components/AnimatedText';
import { PhoneMockup } from '../components/PhoneMockup';
import { TechBadge } from '../components/TechBadge';
import { FloatingDevice } from '../components/FloatingDevice';

export const MobileScene = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const localFrame = Math.max(0, frame - THEME.scenes.mobile.start);

    // Elastic spring entrance for smartphone
    const phoneEnter = spring({
        frame: localFrame,
        fps,
        config: { damping: 16, stiffness: 110 },
    });

    const uiProgress = interpolate(localFrame, [15, 90], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return (
        <SceneTransition
            startFrame={THEME.scenes.mobile.start}
            endFrame={THEME.scenes.mobile.end}
        >
            <AnimatedText
                tag="03 // CROSS-PLATFORM MOBILE"
                tagColor={THEME.colors.emeraldAccent}
                text="በReact Native እና Expo ደግሞ Android እና iPhone ላይ የሚሰሩ ሞባይል አፖችን መፍጠር ትችላለህ።"
                highlightWords={[
                    { word: 'React Native', color: THEME.colors.cyanAccent },
                    { word: 'Expo', color: THEME.colors.emeraldAccent },
                    { word: 'Android', color: THEME.colors.emeraldAccent },
                    { word: 'iPhone', color: '#FFFFFF' },
                    { word: 'ሞባይል አፖችን', color: THEME.colors.jsYellow },
                ]}
                fontSize={38}
                fontWeight={700}
                style={{ marginBottom: 18 }}
            />

            {/* Framework Badges */}
            <div style={{ display: 'flex', gap: 16, marginBottom: 18 }}>
                <TechBadge
                    icon="reactnative"
                    label="React Native"
                    accentColor={THEME.colors.cyanAccent}
                    size="medium"
                />
                <TechBadge
                    icon="expo"
                    label="Expo Go"
                    accentColor={THEME.colors.emeraldAccent}
                    size="medium"
                />
            </div>

            {/* Main Stage: Smartphone flanked by OS badges */}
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
                {/* Floating Left: Apple iOS Badge */}
                <FloatingDevice
                    delay={18}
                    bobSpeed={0.07}
                    bobAmplitude={10}
                    style={{ position: 'absolute', left: 24, top: 120, zIndex: 6 }}
                >
                    <div
                        style={{
                            padding: '12px 20px',
                            borderRadius: 18,
                            backgroundColor: 'rgba(15, 20, 32, 0.95)',
                            border: '1.5px solid rgba(255, 255, 255, 0.25)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12,
                            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.6), 0 0 20px rgba(255, 255, 255, 0.1)',
                            backdropFilter: 'blur(16px)',
                        }}
                    >
                        <TechBadge icon="apple" isPill={false} size={24} />
                        <div>
                            <div style={{ fontFamily: THEME.fonts.display, fontSize: 16, fontWeight: 800, color: '#FFFFFF' }}>
                                Apple iOS
                            </div>
                            <div style={{ fontFamily: THEME.fonts.mono, fontSize: 11, color: THEME.colors.textSecondary }}>
                                App Store
                            </div>
                        </div>
                    </div>
                </FloatingDevice>

                {/* Floating Right: Android Badge */}
                <FloatingDevice
                    delay={28}
                    bobSpeed={0.06}
                    bobAmplitude={8}
                    style={{ position: 'absolute', right: 24, top: 140, zIndex: 6 }}
                >
                    <div
                        style={{
                            padding: '12px 20px',
                            borderRadius: 18,
                            backgroundColor: 'rgba(15, 20, 32, 0.95)',
                            border: `1.5px solid ${THEME.colors.emeraldAccent}66`,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12,
                            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.6), 0 0 20px rgba(52, 211, 153, 0.2)',
                            backdropFilter: 'blur(16px)',
                        }}
                    >
                        <TechBadge icon="android" isPill={false} size={24} accentColor={THEME.colors.emeraldAccent} />
                        <div>
                            <div style={{ fontFamily: THEME.fonts.display, fontSize: 16, fontWeight: 800, color: THEME.colors.emeraldAccent }}>
                                Android OS
                            </div>
                            <div style={{ fontFamily: THEME.fonts.mono, fontSize: 11, color: THEME.colors.textSecondary }}>
                                Google Play
                            </div>
                        </div>
                    </div>
                </FloatingDevice>

                {/* Center: Smartphone Mockup */}
                <div
                    style={{
                        transform: `translateY(${interpolate(phoneEnter, [0, 1], [100, 0])}px) scale(${interpolate(phoneEnter, [0, 1], [0.94, 1])})`,
                        opacity: interpolate(localFrame, [0, 12], [0, 1], {
                            extrapolateLeft: 'clamp',
                            extrapolateRight: 'clamp',
                        }),
                        zIndex: 4,
                    }}
                >
                    <PhoneMockup width={380} height={660} appName="Expo Go" uiProgress={uiProgress} />
                </div>
            </div>
        </SceneTransition>
    );
};
