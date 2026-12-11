import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../styles/theme';
import { SceneTransition } from '../components/SceneTransition';
import { TechIcon } from '../components/TechBadge';
import { SpatialCard } from '../components/SpatialCard';
import { BrowserWindow } from '../components/BrowserWindow';

export const WebsiteScene = ({ layer = 'foreground' }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const localFrame = Math.max(0, frame - THEME.scenes.websites.start);

    const showBrowser = localFrame >= 100;
    const browserLocal = Math.max(0, localFrame - 100);

    const reactSpring = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 120 } });
    const browserSpring = spring({ frame: browserLocal, fps, config: { damping: 18, stiffness: 110 } });

    const morphProgress = interpolate(browserLocal, [20, 110], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const fullstackLocal = Math.max(0, localFrame - 320);
    const fullstackProgress = spring({ frame: fullstackLocal, fps, config: { damping: 16, stiffness: 120 } });
    const photonT = ((localFrame * 3) % 100) / 100;

    if (layer === 'background') {
        return (
            <SceneTransition
                startFrame={THEME.scenes.websites.start}
                endFrame={THEME.scenes.websites.end}
            >
                <div
                    style={{
                        position: 'absolute',
                        top: 420,
                        right: 140,
                        width: 480,
                        height: 480,
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(2, 132, 199, 0.20) 0%, transparent 70%)',
                        filter: 'blur(60px)',
                    }}
                />
            </SceneTransition>
        );
    }

    return (
        <SceneTransition
            startFrame={THEME.scenes.websites.start}
            endFrame={THEME.scenes.websites.end}
        >
            {!showBrowser ? (
                /* Beat 2A: React Frontend Overhead Reveal */
                <SpatialCard
                    x={540}
                    y={200}
                    z={100}
                    scale={interpolate(reactSpring, [0, 1], [0.4, 1])}
                    padding="18px 30px"
                    borderRadius={26}
                    accentColor={THEME.colors.cyanAccent}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 16,
                    }}
                >
                    <TechIcon name="react" size={56} color={THEME.colors.cyanAccent} />
                    <div>
                        <div style={{ fontFamily: THEME.fonts.display, fontSize: 22, fontWeight: 900, color: THEME.colors.textPrimary }}>
                            React Library
                        </div>
                        <div style={{ fontFamily: THEME.fonts.mono, fontSize: 12, color: THEME.colors.cyanAccent, fontWeight: 700 }}>
                            Frontend UI Components
                        </div>
                    </div>
                </SpatialCard>
            ) : (
                /* Beat 2B & 2C: 3D Browser Window positioned cleanly in Right Flank */
                <>
                    <SpatialCard
                        x={860}
                        y={460}
                        z={80}
                        rotateY={-18}
                        rotateX={5}
                        scale={browserSpring}
                        padding={0}
                        borderRadius={20}
                        accentColor={THEME.colors.cyanAccent}
                        style={{ overflow: 'hidden' }}
                    >
                        <BrowserWindow
                            width={350}
                            height={280}
                            url="universe.nextjs.org"
                            morphProgress={morphProgress}
                        />
                    </SpatialCard>

                    {/* Next.js Full-Stack Integration Dock */}
                    {localFrame >= 300 && (
                        <SpatialCard
                            x={860}
                            y={630}
                            z={120}
                            rotateY={-16}
                            rotateX={4}
                            scale={fullstackProgress}
                            width={350}
                            padding="10px 16px"
                            borderRadius={16}
                            accentColor={THEME.colors.emeraldAccent}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <TechIcon name="nextjs" size={22} />
                                <div>
                                    <div style={{ fontFamily: THEME.fonts.display, fontSize: 13, fontWeight: 800, color: THEME.colors.textPrimary }}>
                                        Next.js Full-Stack
                                    </div>
                                    <div style={{ fontFamily: THEME.fonts.mono, fontSize: 10, color: THEME.colors.textSecondary }}>
                                        Client + Server Actions
                                    </div>
                                </div>
                            </div>

                            {/* Live API Conduit */}
                            <div style={{ position: 'relative', width: 80, height: 10, display: 'flex', alignItems: 'center' }}>
                                <div style={{ width: '100%', height: 2.5, backgroundColor: 'rgba(2, 132, 199, 0.25)', borderRadius: 2 }} />
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: `${photonT * 100}%`,
                                        width: 7,
                                        height: 7,
                                        borderRadius: '50%',
                                        backgroundColor: THEME.colors.cyanAccent,
                                        boxShadow: `0 0 8px ${THEME.colors.cyanAccent}`,
                                        transform: 'translateX(-50%)',
                                    }}
                                />
                            </div>

                            <div
                                style={{
                                    padding: '3px 8px',
                                    borderRadius: 999,
                                    backgroundColor: 'rgba(5, 150, 105, 0.1)',
                                    border: '1px solid rgba(5, 150, 105, 0.25)',
                                    fontFamily: THEME.fonts.mono,
                                    fontSize: 9,
                                    fontWeight: 700,
                                    color: THEME.colors.emeraldAccent,
                                }}
                            >
                                API ✓
                            </div>
                        </SpatialCard>
                    )}
                </>
            )}
        </SceneTransition>
    );
};
