import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../styles/theme';
import { SceneTransition } from '../components/SceneTransition';
import { PhoneMockup } from '../components/PhoneMockup';
import { TechIcon } from '../components/TechBadge';
import { SpatialCard } from '../components/SpatialCard';

export const MobileScene = ({ layer = 'foreground' }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const localFrame = Math.max(0, frame - THEME.scenes.mobile.start);

    const isBeatA = localFrame < 330;
    const isBeatB = localFrame >= 330 && localFrame < 630;
    const isBeatC = localFrame >= 630 && localFrame < 930;
    const isBeatD = localFrame >= 930;

    const beatASpring = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 120 } });
    const beatBLocal = Math.max(0, localFrame - 330);
    const beatBSpring = spring({ frame: beatBLocal, fps, config: { damping: 16, stiffness: 120 } });
    const beatCLocal = Math.max(0, localFrame - 630);
    const beatCSpring = spring({ frame: beatCLocal, fps, config: { damping: 16, stiffness: 120 } });
    const beatDLocal = Math.max(0, localFrame - 930);
    const beatDSpring = spring({ frame: beatDLocal, fps, config: { damping: 16, stiffness: 120 } });

    const uiProgress = interpolate(localFrame % 300, [15, 120], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    if (layer === 'background') {
        return (
            <SceneTransition
                startFrame={THEME.scenes.mobile.start}
                endFrame={THEME.scenes.mobile.end}
            >
                <div
                    style={{
                        position: 'absolute',
                        top: 480,
                        left: 120,
                        width: 460,
                        height: 460,
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(5, 150, 105, 0.22) 0%, transparent 70%)',
                        filter: 'blur(60px)',
                    }}
                />
            </SceneTransition>
        );
    }

    return (
        <SceneTransition
            startFrame={THEME.scenes.mobile.start}
            endFrame={THEME.scenes.mobile.end}
        >
            {isBeatA && (
                /* BEAT 3A: 3D Smartphone Mockup in Left Flank (Clear of presenter face) */
                <>
                    <SpatialCard
                        x={220}
                        y={580}
                        z={80}
                        rotateY={18}
                        rotateX={4}
                        scale={beatASpring}
                        padding={0}
                        borderRadius={44}
                        accentColor={THEME.colors.emeraldAccent}
                    >
                        <PhoneMockup width={250} height={500} appName="React Native" uiProgress={uiProgress} />
                    </SpatialCard>

                    {/* Flanking iOS and Android Badges */}
                    <SpatialCard
                        x={130}
                        y={320}
                        z={110}
                        rotateY={20}
                        padding="8px 16px"
                        borderRadius={14}
                        accentColor={THEME.colors.textPrimary}
                        style={{ display: 'flex', alignItems: 'center', gap: 6 }}
                    >
                        <TechIcon name="apple" size={18} />
                        <span style={{ fontFamily: THEME.fonts.display, fontSize: 13, fontWeight: 700 }}>iOS</span>
                    </SpatialCard>

                    <SpatialCard
                        x={310}
                        y={320}
                        z={110}
                        rotateY={14}
                        padding="8px 16px"
                        borderRadius={14}
                        accentColor={THEME.colors.emeraldAccent}
                        style={{ display: 'flex', alignItems: 'center', gap: 6 }}
                    >
                        <TechIcon name="android" size={18} color={THEME.colors.emeraldAccent} />
                        <span style={{ fontFamily: THEME.fonts.display, fontSize: 13, fontWeight: 700, color: THEME.colors.emeraldAccent }}>Android</span>
                    </SpatialCard>
                </>
            )}

            {isBeatB && (
                /* BEAT 3B: Kotlin (Left) vs Swift (Right) Flanking Presenter */
                <>
                    <SpatialCard
                        x={540}
                        y={180}
                        z={120}
                        padding="8px 24px"
                        borderRadius={999}
                        accentColor={THEME.colors.roseAccent}
                        style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.96)',
                            border: '1.5px solid rgba(225, 29, 72, 0.3)',
                            fontFamily: THEME.fonts.display,
                            fontSize: 15,
                            fontWeight: 800,
                            color: THEME.colors.roseAccent,
                        }}
                    >
                        2 Separate Codebases
                    </SpatialCard>

                    {/* Left Flank: Kotlin */}
                    <SpatialCard
                        x={200}
                        y={540}
                        z={70}
                        rotateY={18}
                        scale={beatBSpring}
                        width={250}
                        padding="18px"
                        borderRadius={20}
                        accentColor={THEME.colors.emeraldAccent}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                            <TechIcon name="android" size={24} color={THEME.colors.emeraldAccent} />
                            <div>
                                <div style={{ fontFamily: THEME.fonts.display, fontSize: 16, fontWeight: 800 }}>Kotlin</div>
                                <div style={{ fontFamily: THEME.fonts.mono, fontSize: 10, color: THEME.colors.textMuted }}>MainActivity.kt</div>
                            </div>
                        </div>
                        <div style={{ padding: '10px', borderRadius: 8, backgroundColor: '#F8FAFC', fontFamily: THEME.fonts.mono, fontSize: 10, color: THEME.colors.textSecondary, lineHeight: 1.4 }}>
                            <div style={{ color: THEME.colors.emeraldAccent }}>class MainActivity : AppCompat()</div>
                            <div>// Android Only Code</div>
                        </div>
                    </SpatialCard>

                    {/* Right Flank: Swift */}
                    <SpatialCard
                        x={880}
                        y={540}
                        z={70}
                        rotateY={-18}
                        scale={beatBSpring}
                        width={250}
                        padding="18px"
                        borderRadius={20}
                        accentColor={THEME.colors.textPrimary}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                            <TechIcon name="apple" size={24} />
                            <div>
                                <div style={{ fontFamily: THEME.fonts.display, fontSize: 16, fontWeight: 800 }}>Swift</div>
                                <div style={{ fontFamily: THEME.fonts.mono, fontSize: 10, color: THEME.colors.textMuted }}>ContentView.swift</div>
                            </div>
                        </div>
                        <div style={{ padding: '10px', borderRadius: 8, backgroundColor: '#F8FAFC', fontFamily: THEME.fonts.mono, fontSize: 10, color: THEME.colors.textSecondary, lineHeight: 1.4 }}>
                            <div style={{ color: THEME.colors.roseAccent }}>struct ContentView: View</div>
                            <div>// iOS Only Code</div>
                        </div>
                    </SpatialCard>
                </>
            )}

            {isBeatC && (
                /* BEAT 3C: Single Unified Expo Codebase Overhead */
                <>
                    <SpatialCard
                        x={540}
                        y={180}
                        z={140}
                        scale={beatCSpring}
                        padding="12px 28px"
                        borderRadius={20}
                        accentColor={THEME.colors.emeraldAccent}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12,
                            border: `2px solid ${THEME.colors.emeraldAccent}`,
                        }}
                    >
                        <TechIcon name="expo" size={28} color={THEME.colors.emeraldAccent} />
                        <div>
                            <div style={{ fontFamily: THEME.fonts.display, fontSize: 16, fontWeight: 900, color: THEME.colors.textPrimary }}>
                                1 Unified Codebase
                            </div>
                            <div style={{ fontFamily: THEME.fonts.mono, fontSize: 11, color: THEME.colors.emeraldAccent, fontWeight: 700 }}>
                                React Native + Expo
                            </div>
                        </div>
                    </SpatialCard>

                    {/* Left Flank: iPhone */}
                    <SpatialCard
                        x={200}
                        y={560}
                        z={80}
                        rotateY={18}
                        scale={beatCSpring}
                        padding={0}
                        borderRadius={36}
                        accentColor={THEME.colors.cyanAccent}
                    >
                        <PhoneMockup width={200} height={380} appName="iOS Build" uiProgress={uiProgress} />
                    </SpatialCard>

                    {/* Right Flank: Android */}
                    <SpatialCard
                        x={880}
                        y={560}
                        z={80}
                        rotateY={-18}
                        scale={beatCSpring}
                        padding={0}
                        borderRadius={36}
                        accentColor={THEME.colors.emeraldAccent}
                    >
                        <PhoneMockup width={200} height={380} appName="Android Build" uiProgress={uiProgress} />
                    </SpatialCard>
                </>
            )}

            {isBeatD && (
                /* BEAT 3D: Universal: Mobile + Web Companion */
                <>
                    <SpatialCard
                        x={540}
                        y={180}
                        z={120}
                        padding="8px 26px"
                        borderRadius={999}
                        accentColor={THEME.colors.emeraldAccent}
                        style={{
                            fontFamily: THEME.fonts.display,
                            fontSize: 15,
                            fontWeight: 800,
                            color: THEME.colors.emeraldAccent,
                        }}
                    >
                        Universal: iOS · Android · Web
                    </SpatialCard>

                    {/* Left: Mobile App */}
                    <SpatialCard
                        x={210}
                        y={560}
                        z={90}
                        rotateY={18}
                        scale={beatDSpring}
                        padding={0}
                        borderRadius={38}
                    >
                        <PhoneMockup width={210} height={400} appName="Universal App" uiProgress={uiProgress} />
                    </SpatialCard>

                    {/* Right: Companion Web Window */}
                    <SpatialCard
                        x={860}
                        y={540}
                        z={70}
                        rotateY={-18}
                        scale={beatDSpring}
                        width={300}
                        padding="20px"
                        borderRadius={22}
                        accentColor={THEME.colors.cyanAccent}
                        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}
                    >
                        <TechIcon name="react" size={40} color={THEME.colors.cyanAccent} />
                        <div style={{ fontFamily: THEME.fonts.display, fontSize: 16, fontWeight: 800, color: THEME.colors.textPrimary }}>
                            Web Target
                        </div>
                        <div style={{ fontFamily: THEME.fonts.display, fontSize: 11, color: THEME.colors.textSecondary, textAlign: 'center' }}>
                            Runs directly in all modern desktop and mobile browsers
                        </div>
                    </SpatialCard>
                </>
            )}
        </SceneTransition>
    );
};
