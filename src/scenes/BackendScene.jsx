import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../styles/theme';
import { SceneTransition } from '../components/SceneTransition';
import { TechIcon } from '../components/TechBadge';
import { SpatialCard } from '../components/SpatialCard';

export const BackendScene = ({ layer = 'foreground' }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const localFrame = Math.max(0, frame - THEME.scenes.backend.start);

    const isBeatA = localFrame < 315;
    const isBeatB = localFrame >= 315 && localFrame < 555;
    const isBeatC = localFrame >= 555;

    const beatASpring = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 120 } });
    const beatBLocal = Math.max(0, localFrame - 315);
    const beatBSpring = spring({ frame: beatBLocal, fps, config: { damping: 16, stiffness: 120 } });
    const beatCLocal = Math.max(0, localFrame - 555);
    const beatCSpring = spring({ frame: beatCLocal, fps, config: { damping: 16, stiffness: 120 } });

    const flowT = ((localFrame * 3.2) % 100) / 100;

    if (layer === 'background') {
        return (
            <SceneTransition
                startFrame={THEME.scenes.backend.start}
                endFrame={THEME.scenes.backend.end}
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
                        background: 'radial-gradient(circle, rgba(22, 163, 74, 0.22) 0%, transparent 70%)',
                        filter: 'blur(55px)',
                    }}
                />
            </SceneTransition>
        );
    }

    return (
        <SceneTransition
            startFrame={THEME.scenes.backend.start}
            endFrame={THEME.scenes.backend.end}
        >
            {isBeatA && (
                /* BEAT 4A: Node.js V8 Runtime overhead */
                <SpatialCard
                    x={540}
                    y={200}
                    z={100}
                    scale={beatASpring}
                    padding="18px 30px"
                    borderRadius={26}
                    accentColor={THEME.colors.nodeGreen}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 20,
                    }}
                >
                    <TechIcon name="nodejs" size={60} color={THEME.colors.nodeGreen} />
                    <div>
                        <div style={{ fontFamily: THEME.fonts.display, fontSize: 22, fontWeight: 900, color: THEME.colors.textPrimary }}>
                            Node.js Runtime
                        </div>
                        <div style={{ fontFamily: THEME.fonts.mono, fontSize: 12, color: THEME.colors.nodeGreen, fontWeight: 700 }}>
                            V8 Engine · Non-Blocking Server
                        </div>
                    </div>
                </SpatialCard>
            )}

            {isBeatB && (
                /* BEAT 4B: 3D REST API Pipeline (Client Left, Server Right) */
                <>
                    <SpatialCard
                        x={540}
                        y={170}
                        z={120}
                        padding="8px 24px"
                        borderRadius={999}
                        accentColor={THEME.colors.cyanAccent}
                        style={{
                            fontFamily: THEME.fonts.display,
                            fontSize: 15,
                            fontWeight: 800,
                            color: THEME.colors.cyanAccent,
                        }}
                    >
                        REST API Architecture
                    </SpatialCard>

                    {/* Left Flank: Client Node */}
                    <SpatialCard
                        x={200}
                        y={540}
                        z={80}
                        rotateY={18}
                        scale={beatBSpring}
                        padding="18px"
                        borderRadius={20}
                        accentColor={THEME.colors.cyanAccent}
                        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}
                    >
                        <TechIcon name="react" size={44} color={THEME.colors.cyanAccent} />
                        <span style={{ fontFamily: THEME.fonts.display, fontSize: 14, fontWeight: 800 }}>Client App</span>
                    </SpatialCard>

                    {/* Right Flank: Server Node */}
                    <SpatialCard
                        x={880}
                        y={540}
                        z={80}
                        rotateY={-18}
                        scale={beatBSpring}
                        padding="18px"
                        borderRadius={20}
                        accentColor={THEME.colors.nodeGreen}
                        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}
                    >
                        <TechIcon name="nodejs" size={44} color={THEME.colors.nodeGreen} />
                        <span style={{ fontFamily: THEME.fonts.display, fontSize: 14, fontWeight: 800, color: THEME.colors.nodeGreen }}>Node Server</span>
                    </SpatialCard>

                    {/* Floating 3D Data Conduit Overhead */}
                    <SpatialCard
                        x={540}
                        y={270}
                        z={140}
                        width={380}
                        padding="10px 18px"
                        borderRadius={16}
                        accentColor={THEME.colors.cyanAccent}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                        }}
                    >
                        <div
                            style={{
                                padding: '4px 8px',
                                borderRadius: 6,
                                backgroundColor: THEME.colors.cyanAccent,
                                color: '#FFFFFF',
                                fontFamily: THEME.fonts.mono,
                                fontSize: 10,
                                fontWeight: 700,
                            }}
                        >
                            GET /api/v1 →
                        </div>
                        <div style={{ flex: 1, margin: '0 10px', height: 3, backgroundColor: 'rgba(2, 132, 199, 0.25)', position: 'relative' }}>
                            <div
                                style={{
                                    position: 'absolute',
                                    left: `${flowT * 100}%`,
                                    top: -4,
                                    width: 10,
                                    height: 10,
                                    borderRadius: '50%',
                                    backgroundColor: THEME.colors.cyanAccent,
                                    boxShadow: `0 0 10px ${THEME.colors.cyanAccent}`,
                                }}
                            />
                        </div>
                        <div
                            style={{
                                padding: '4px 8px',
                                borderRadius: 6,
                                backgroundColor: THEME.colors.emeraldAccent,
                                color: '#FFFFFF',
                                fontFamily: THEME.fonts.mono,
                                fontSize: 10,
                                fontWeight: 700,
                            }}
                        >
                            200 OK ✓
                        </div>
                    </SpatialCard>
                </>
            )}

            {isBeatC && (
                /* BEAT 4C: Security Shield & Verification Checklist */
                <SpatialCard
                    x={850}
                    y={520}
                    z={80}
                    rotateY={-16}
                    rotateX={4}
                    scale={beatCSpring}
                    width={330}
                    padding="20px 24px"
                    borderRadius={22}
                    accentColor={THEME.colors.emeraldAccent}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                        <div
                            style={{
                                width: 42,
                                height: 42,
                                borderRadius: 12,
                                backgroundColor: 'rgba(5, 150, 105, 0.1)',
                                border: '1px solid rgba(5, 150, 105, 0.25)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={THEME.colors.emeraldAccent} strokeWidth="2">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                <polyline points="9 12 11 14 15 10" />
                            </svg>
                        </div>
                        <div>
                            <div style={{ fontFamily: THEME.fonts.display, fontSize: 16, fontWeight: 900, color: THEME.colors.textPrimary }}>
                                Server Security
                            </div>
                            <div style={{ fontFamily: THEME.fonts.mono, fontSize: 10, color: THEME.colors.emeraldAccent, fontWeight: 700 }}>
                                Verified & Protected
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {['Authentication (JWT)', 'Authorization (RBAC)', 'Data Verification'].map((item) => (
                            <div
                                key={item}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    padding: '7px 10px',
                                    borderRadius: 8,
                                    backgroundColor: '#F8FAFC',
                                    fontFamily: THEME.fonts.display,
                                    fontSize: 12,
                                    fontWeight: 700,
                                    color: THEME.colors.textPrimary,
                                }}
                            >
                                <span>{item}</span>
                                <span style={{ color: THEME.colors.emeraldAccent, fontWeight: 900 }}>✓</span>
                            </div>
                        ))}
                    </div>
                </SpatialCard>
            )}
        </SceneTransition>
    );
};
