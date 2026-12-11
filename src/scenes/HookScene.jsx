import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../styles/theme';
import { SceneTransition } from '../components/SceneTransition';
import { TechIcon } from '../components/TechBadge';
import { SpatialCard } from '../components/SpatialCard';
import { SpatialOrbit } from '../components/SpatialOrbit';

// The 5 application satellites positioned cleanly in the spatial volume around the presenter
const SATELLITES = [
    { id: 'web', label: 'Web', icon: 'react', color: THEME.colors.cyanAccent, x: 200, y: 460, z: 80, rotY: 18, rotX: 4, enterFrame: 120 },
    { id: 'mobile', label: 'Mobile', icon: 'reactnative', color: THEME.colors.emeraldAccent, x: 880, y: 460, z: 80, rotY: -18, rotX: 4, enterFrame: 170 },
    { id: 'backend', label: 'Backend', icon: 'nodejs', color: THEME.colors.nodeGreen, x: 170, y: 760, z: 60, rotY: 22, rotX: 0, enterFrame: 220 },
    { id: 'video', label: 'Video', icon: 'remotion', color: THEME.colors.violetAccent, x: 910, y: 760, z: 60, rotY: -22, rotX: 0, enterFrame: 270 },
    { id: 'desktop', label: 'Desktop', icon: 'electron', color: '#6366F1', x: 540, y: 310, z: 100, rotY: 0, rotX: 8, enterFrame: 330 },
];

export const HookScene = ({ layer = 'foreground' }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const localFrame = Math.max(0, frame - THEME.scenes.hook.start);

    // Initial badge spring
    const badgeSpring = spring({
        frame: localFrame,
        fps,
        config: { damping: 14, stiffness: 120 },
    });

    const pulse = 1 + Math.sin(localFrame * 0.08) * 0.025;

    // Flare light sweep
    const flarePos = interpolate(localFrame, [20, 110], [-100, 200], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    if (layer === 'background') {
        return (
            <SceneTransition
                startFrame={THEME.scenes.hook.start}
                endFrame={THEME.scenes.hook.end}
            >
                {/* 3D Tilted Celestial Orbit passing behind presenter */}
                <SpatialOrbit
                    radiusX={480}
                    radiusY={180}
                    centerX={540}
                    centerY={620}
                    tiltX={66}
                    tiltY={-8}
                    tiltZ={-12}
                    accentColor={THEME.colors.jsYellow}
                    particleCount={5}
                    speed={0.025}
                />
            </SceneTransition>
        );
    }

    return (
        <SceneTransition
            startFrame={THEME.scenes.hook.start}
            endFrame={THEME.scenes.hook.end}
        >
            {/* Overhead Golden JS Emblem (Above presenter's head) */}
            <div
                style={{
                    position: 'absolute',
                    left: 540,
                    top: 170,
                    transform: 'translate(-50%, -50%)',
                    zIndex: 15,
                }}
            >
                <div
                    style={{
                        position: 'relative',
                        width: 150,
                        height: 150,
                        borderRadius: 36,
                        background: 'linear-gradient(145deg, #FDE047 0%, #EAB308 100%)',
                        color: '#07080C',
                        fontFamily: THEME.fonts.display,
                        fontSize: 76,
                        fontWeight: 900,
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'flex-end',
                        padding: 16,
                        boxShadow: '0 20px 50px rgba(234, 179, 8, 0.40), 0 4px 15px rgba(15, 23, 42, 0.06)',
                        transform: `scale(${interpolate(badgeSpring, [0, 1], [0.3, 1]) * pulse})`,
                        boxSizing: 'border-box',
                        overflow: 'hidden',
                    }}
                >
                    JS

                    {/* Light sweep */}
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
                </div>
            </div>

            {/* 3D Spatially Positioned Satellites around Presenter */}
            {SATELLITES.map((sat) => {
                const satLocal = Math.max(0, localFrame - sat.enterFrame);
                if (localFrame < sat.enterFrame) return null;

                const satSpring = spring({
                    frame: satLocal,
                    fps,
                    config: { damping: 14, stiffness: 140 },
                });

                return (
                    <SpatialCard
                        key={sat.id}
                        x={sat.x}
                        y={sat.y}
                        z={sat.z}
                        rotateY={sat.rotY}
                        rotateX={sat.rotX}
                        scale={satSpring}
                        width={86}
                        height={86}
                        padding={0}
                        borderRadius={22}
                        accentColor={sat.color}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 4,
                        }}
                    >
                        <TechIcon name={sat.icon} size={40} color={sat.color} />
                        <span style={{ fontFamily: THEME.fonts.display, fontSize: 11, fontWeight: 700, color: THEME.colors.textSecondary }}>
                            {sat.label}
                        </span>
                    </SpatialCard>
                );
            })}
        </SceneTransition>
    );
};
