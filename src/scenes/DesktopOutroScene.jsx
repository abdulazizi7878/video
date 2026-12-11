import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../styles/theme';
import { SceneTransition } from '../components/SceneTransition';
import { TechIcon } from '../components/TechBadge';
import { SpatialCard } from '../components/SpatialCard';

export const DesktopOutroScene = ({ layer = 'foreground' }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const localFrame = Math.max(0, frame - THEME.scenes.desktopOutro.start);

    const isBeatA = localFrame < 315;
    const isBeatB = localFrame >= 315;

    const desktopSpring = spring({ frame: localFrame, fps, config: { damping: 18, stiffness: 120 } });
    const outroLocal = Math.max(0, localFrame - 315);
    const outroSpring = spring({ frame: outroLocal, fps, config: { damping: 14, stiffness: 120 } });

    const flarePos = interpolate(outroLocal, [10, 80], [-100, 200], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const pulse = 1 + Math.sin(outroLocal * 0.1) * 0.03;

    if (layer === 'background') {
        return (
            <SceneTransition
                startFrame={THEME.scenes.desktopOutro.start}
                endFrame={THEME.scenes.desktopOutro.end}
            >
                <div
                    style={{
                        position: 'absolute',
                        top: 360,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: 580,
                        height: 580,
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(234, 179, 8, 0.25) 0%, transparent 70%)',
                        filter: 'blur(60px)',
                    }}
                />
            </SceneTransition>
        );
    }

    return (
        <SceneTransition
            startFrame={THEME.scenes.desktopOutro.start}
            endFrame={THEME.scenes.desktopOutro.end}
        >
            {isBeatA ? (
                /* BEAT 6A: 3D Electron Desktop App Window floating in Right Flank */
                <SpatialCard
                    x={840}
                    y={500}
                    z={80}
                    rotateY={-16}
                    rotateX={4}
                    scale={desktopSpring}
                    width={380}
                    height={320}
                    padding={0}
                    borderRadius={22}
                    accentColor={THEME.colors.violetAccent}
                    style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                >
                    {/* Titlebar */}
                    <div
                        style={{
                            height: 36,
                            padding: '0 14px',
                            backgroundColor: '#F8FAFC',
                            borderBottom: '1px solid rgba(15, 23, 42, 0.06)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                        }}
                    >
                        <div style={{ display: 'flex', gap: 5 }}>
                            <span style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
                            <span style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
                            <span style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: '#27C93F' }} />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 8 }}>
                            <TechIcon name="electron" size={16} color={THEME.colors.violetAccent} />
                            <span style={{ fontFamily: THEME.fonts.display, fontSize: 12, fontWeight: 700, color: THEME.colors.textSecondary }}>
                                Native Desktop
                            </span>
                        </div>
                    </div>

                    {/* Window Content */}
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 20 }}>
                        <TechIcon name="electron" size={48} color={THEME.colors.violetAccent} />
                        <div style={{ fontFamily: THEME.fonts.display, fontSize: 19, fontWeight: 900, color: THEME.colors.textPrimary }}>
                            Electron Desktop
                        </div>
                        <div style={{ fontFamily: THEME.fonts.display, fontSize: 12, color: THEME.colors.textSecondary }}>
                            Windows · macOS · Linux
                        </div>
                    </div>
                </SpatialCard>
            ) : (
                /* BEAT 6B: Finale Overhead JS Emblem + Ecosystem Badges + "Follow for more" */
                <>
                    {/* Golden JS Emblem Overhead */}
                    <SpatialCard
                        x={540}
                        y={180}
                        z={120}
                        scale={interpolate(outroSpring, [0, 1], [0.8, 1]) * pulse}
                        padding={0}
                        borderRadius={36}
                        accentColor={THEME.colors.jsYellow}
                        style={{
                            width: 140,
                            height: 140,
                            background: 'linear-gradient(145deg, #FDE047 0%, #EAB308 100%)',
                            display: 'flex',
                            alignItems: 'flex-end',
                            justifyContent: 'flex-end',
                            padding: 14,
                            overflow: 'hidden',
                        }}
                    >
                        <span style={{ color: '#07080C', fontFamily: THEME.fonts.display, fontSize: 70, fontWeight: 900 }}>
                            JS
                        </span>
                        <div
                            style={{
                                position: 'absolute',
                                top: -40,
                                bottom: -40,
                                left: `${flarePos}%`,
                                width: 50,
                                transform: 'rotate(25deg)',
                                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)',
                                pointerEvents: 'none',
                            }}
                        />
                    </SpatialCard>

                    {/* Orbiting Tech Icons */}
                    <div
                        style={{
                            position: 'absolute',
                            left: 540,
                            top: 280,
                            transform: 'translateX(-50%)',
                            display: 'flex',
                            gap: 10,
                            zIndex: 20,
                        }}
                    >
                        {['react', 'expo', 'nodejs', 'remotion', 'electron'].map((icon) => (
                            <div
                                key={icon}
                                style={{
                                    width: 36,
                                    height: 36,
                                    borderRadius: 10,
                                    backgroundColor: '#FFFFFF',
                                    border: '1px solid rgba(15, 23, 42, 0.08)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    boxShadow: THEME.shadows.cardSoft,
                                }}
                            >
                                <TechIcon name={icon} size={20} />
                            </div>
                        ))}
                    </div>

                    {/* "Follow for more" Call to Action Pill */}
                    <SpatialCard
                        x={540}
                        y={350}
                        z={140}
                        scale={outroSpring}
                        padding="10px 26px"
                        borderRadius={999}
                        accentColor={THEME.colors.jsYellow}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                            border: `2px solid ${THEME.colors.jsYellow}`,
                        }}
                    >
                        <div
                            style={{
                                width: 8,
                                height: 8,
                                borderRadius: '50%',
                                backgroundColor: THEME.colors.jsYellow,
                                boxShadow: `0 0 10px ${THEME.colors.jsYellow}`,
                            }}
                        />
                        <span style={{ fontFamily: THEME.fonts.display, fontSize: 15, fontWeight: 800, color: THEME.colors.textPrimary }}>
                            Follow for more
                        </span>
                    </SpatialCard>
                </>
            )}
        </SceneTransition>
    );
};
