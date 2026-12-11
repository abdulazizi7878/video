import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../styles/theme';
import { SceneTransition } from '../components/SceneTransition';
import { TechIcon } from '../components/TechBadge';
import { SpatialCard } from '../components/SpatialCard';

export const RemotionScene = ({ layer = 'foreground' }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const localFrame = Math.max(0, frame - THEME.scenes.remotion.start);

    const enterSpring = spring({ frame: localFrame, fps, config: { damping: 18, stiffness: 120 } });

    const playheadPct = interpolate(localFrame % 140, [0, 140], [5, 95], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    if (layer === 'background') {
        return (
            <SceneTransition
                startFrame={THEME.scenes.remotion.start}
                endFrame={THEME.scenes.remotion.end}
            >
                <div
                    style={{
                        position: 'absolute',
                        top: 420,
                        right: 140,
                        width: 480,
                        height: 480,
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(124, 58, 237, 0.22) 0%, transparent 70%)',
                        filter: 'blur(60px)',
                    }}
                />
            </SceneTransition>
        );
    }

    return (
        <SceneTransition
            startFrame={THEME.scenes.remotion.start}
            endFrame={THEME.scenes.remotion.end}
        >
            {/* Remotion Brand Overhead */}
            <SpatialCard
                x={540}
                y={190}
                z={120}
                scale={enterSpring}
                padding="14px 26px"
                borderRadius={22}
                accentColor={THEME.colors.violetAccent}
                style={{ display: 'flex', alignItems: 'center', gap: 14 }}
            >
                <TechIcon name="remotion" size={44} />
                <div>
                    <div style={{ fontFamily: THEME.fonts.display, fontSize: 20, fontWeight: 900, color: THEME.colors.textPrimary }}>
                        Remotion
                    </div>
                    <div style={{ fontFamily: THEME.fonts.mono, fontSize: 11, color: THEME.colors.violetAccent, fontWeight: 700 }}>
                        Video in React with Code
                    </div>
                </div>
            </SpatialCard>

            {/* 3D Video Composition Stage in Right Flank beside Presenter */}
            <SpatialCard
                x={840}
                y={520}
                z={80}
                rotateY={-16}
                rotateX={4}
                scale={enterSpring}
                width={380}
                padding="18px"
                borderRadius={22}
                accentColor={THEME.colors.violetAccent}
            >
                {/* Preview Viewport */}
                <div
                    style={{
                        height: 140,
                        borderRadius: 12,
                        background: 'linear-gradient(135deg, #0F172A 0%, #1E1B4B 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative',
                        overflow: 'hidden',
                        marginBottom: 14,
                    }}
                >
                    <div
                        style={{
                            width: 50,
                            height: 50,
                            borderRadius: 14,
                            background: 'linear-gradient(145deg, #FDE047 0%, #EAB308 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#07080C',
                            fontFamily: THEME.fonts.display,
                            fontSize: 24,
                            fontWeight: 900,
                            transform: `rotate(${localFrame * 2.5}deg)`,
                        }}
                    >
                        JS
                    </div>
                    <div
                        style={{
                            position: 'absolute',
                            top: 8,
                            left: 10,
                            padding: '3px 7px',
                            borderRadius: 6,
                            backgroundColor: 'rgba(255, 255, 255, 0.12)',
                            fontFamily: THEME.fonts.mono,
                            fontSize: 9,
                            color: '#CBD5E1',
                        }}
                    >
                        {"<Composition fps={30} />"}
                    </div>
                </div>

                {/* Multi-track Timeline */}
                <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ display: 'flex', gap: 5, height: 22 }}>
                        <div style={{ width: '30%', height: '100%', borderRadius: 5, backgroundColor: 'rgba(2, 132, 199, 0.12)', border: `1px solid ${THEME.colors.cyanAccent}66`, display: 'flex', alignItems: 'center', paddingLeft: 6, fontFamily: THEME.fonts.mono, fontSize: 9, color: THEME.colors.cyanAccent }}>React</div>
                        <div style={{ width: '40%', height: '100%', borderRadius: 5, backgroundColor: 'rgba(5, 150, 105, 0.12)', border: `1px solid ${THEME.colors.emeraldAccent}66`, display: 'flex', alignItems: 'center', paddingLeft: 6, fontFamily: THEME.fonts.mono, fontSize: 9, color: THEME.colors.emeraldAccent }}>3D Spatial</div>
                        <div style={{ flex: 1, height: '100%', borderRadius: 5, backgroundColor: 'rgba(124, 58, 237, 0.12)', border: `1px solid ${THEME.colors.violetAccent}66`, display: 'flex', alignItems: 'center', paddingLeft: 6, fontFamily: THEME.fonts.mono, fontSize: 9, color: THEME.colors.violetAccent }}>Sync</div>
                    </div>

                    {/* Audio Waveform */}
                    <div
                        style={{
                            height: 22,
                            borderRadius: 5,
                            backgroundColor: 'rgba(234, 179, 8, 0.08)',
                            display: 'flex',
                            alignItems: 'center',
                            padding: '0 6px',
                            gap: 2,
                            overflow: 'hidden',
                        }}
                    >
                        {Array.from({ length: 40 }).map((_, i) => (
                            <div
                                key={i}
                                style={{
                                    width: 3,
                                    height: 4 + Math.abs(Math.sin(i * 0.4 + localFrame * 0.12)) * 12,
                                    borderRadius: 2,
                                    backgroundColor: THEME.colors.jsYellow,
                                    opacity: 0.85,
                                }}
                            />
                        ))}
                    </div>

                    {/* Moving Playhead */}
                    <div
                        style={{
                            position: 'absolute',
                            top: -3,
                            bottom: -3,
                            left: `${playheadPct}%`,
                            width: 2,
                            backgroundColor: THEME.colors.jsYellow,
                            boxShadow: `0 0 8px ${THEME.colors.jsYellow}`,
                        }}
                    />
                </div>
            </SpatialCard>
        </SceneTransition>
    );
};
