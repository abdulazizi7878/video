import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../styles/theme';
import { SceneTransition } from '../components/SceneTransition';
import { AnimatedText } from '../components/AnimatedText';
import { FloatingDevice } from '../components/FloatingDevice';
import { TechIcon } from '../components/TechBadge';

export const HookScene = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const localFrame = Math.max(0, frame - THEME.scenes.hook.start);

    // Dynamic spring entrance for center JS core
    const badgeSpring = spring({
        frame: localFrame,
        fps,
        config: { damping: 14, stiffness: 120 },
    });

    const pulse = 1 + Math.sin(localFrame * 0.14) * 0.05;
    const coreGlow = 0.5 + Math.sin(localFrame * 0.1) * 0.3;
    const orbitAngle = localFrame * 1.5;
    const energyT = ((localFrame * 2.5) % 100) / 100;

    return (
        <SceneTransition
            startFrame={THEME.scenes.hook.start}
            endFrame={THEME.scenes.hook.end}
        >
            <AnimatedText
                tag="01 // THE QUESTION"
                tagColor={THEME.colors.jsYellow}
                text="አንድ ፕሮግራሚንግ ቋንቋ ብቻ ተጠቅመህ ዌብሳይት፣ ሞባይል አፕ፣ ባክኤንድ እና ቪዲዮ መፍጠር ትችላለህ ብልህ ታምናለህ?"
                highlightWords={[
                    { word: 'አንድ ፕሮግራሚንግ ቋንቋ', color: THEME.colors.jsYellow },
                    { word: 'ዌብሳይት', color: THEME.colors.cyanAccent },
                    { word: 'ሞባይል አፕ', color: THEME.colors.emeraldAccent },
                    { word: 'ባክኤንድ', color: THEME.colors.jsYellowLight },
                    { word: 'ቪዲዮ', color: THEME.colors.violetAccent },
                ]}
                fontSize={38}
                fontWeight={700}
                delay={4}
                style={{ marginBottom: 28 }}
            />

            {/* Central Ecosystem Cluster */}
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
                {/* SVG Energy Conduits Connecting JS Core to Satellites */}
                <svg
                    width="940"
                    height="680"
                    viewBox="0 0 940 680"
                    style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
                >
                    <defs>
                        <filter id="hookGlow" x="-20%" y="-20%" width="140%" height="140%">
                            <feGaussianBlur stdDeviation="4" result="blur" />
                            <feMerge>
                                <feMergeNode in="blur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>

                    {/* Concentric radar rings around JS */}
                    <circle cx="470" cy="340" r="140" fill="none" stroke="rgba(247, 223, 30, 0.18)" strokeWidth="1.5" strokeDasharray="8 6" />
                    <circle cx="470" cy="340" r="230" fill="none" stroke="rgba(255, 255, 255, 0.07)" strokeWidth="1" />

                    {/* Line to Top-Left (Web) */}
                    <line x1="470" y1="340" x2="200" y2="100" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="2.5" strokeDasharray="6 6" />
                    {/* Line to Top-Right (Mobile) */}
                    <line x1="470" y1="340" x2="740" y2="100" stroke="rgba(52, 211, 153, 0.4)" strokeWidth="2.5" strokeDasharray="6 6" />
                    {/* Line to Bottom-Left (Backend) */}
                    <line x1="470" y1="340" x2="200" y2="580" stroke="rgba(247, 223, 30, 0.4)" strokeWidth="2.5" strokeDasharray="6 6" />
                    {/* Line to Bottom-Right (Video & Desktop) */}
                    <line x1="470" y1="340" x2="740" y2="580" stroke="rgba(167, 139, 250, 0.4)" strokeWidth="2.5" strokeDasharray="6 6" />

                    {/* Travelling Energy Photons */}
                    <circle cx={interpolate(energyT, [0, 1], [470, 200])} cy={interpolate(energyT, [0, 1], [340, 100])} r="5.5" fill={THEME.colors.cyanAccent} filter="url(#hookGlow)" />
                    <circle cx={interpolate(energyT, [0, 1], [470, 740])} cy={interpolate(energyT, [0, 1], [340, 100])} r="5.5" fill={THEME.colors.emeraldAccent} filter="url(#hookGlow)" />
                    <circle cx={interpolate(energyT, [0, 1], [470, 200])} cy={interpolate(energyT, [0, 1], [340, 580])} r="5.5" fill={THEME.colors.jsYellow} filter="url(#hookGlow)" />
                    <circle cx={interpolate(energyT, [0, 1], [470, 740])} cy={interpolate(energyT, [0, 1], [340, 580])} r="5.5" fill={THEME.colors.violetAccent} filter="url(#hookGlow)" />
                </svg>

                {/* Central JS Sun / Core */}
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 5 }}>
                    <div
                        style={{
                            position: 'absolute',
                            width: 270,
                            height: 270,
                            borderRadius: '50%',
                            border: `2px dashed ${THEME.colors.jsYellowSoft}`,
                            transform: `rotate(${orbitAngle}deg)`,
                        }}
                    >
                        <div
                            style={{
                                position: 'absolute',
                                top: -5,
                                left: '50%',
                                transform: 'translateX(-50%)',
                                width: 12,
                                height: 12,
                                borderRadius: '50%',
                                backgroundColor: THEME.colors.jsYellow,
                                boxShadow: `0 0 14px ${THEME.colors.jsYellow}`,
                            }}
                        />
                    </div>

                    <div
                        style={{
                            width: 175,
                            height: 175,
                            borderRadius: 38,
                            background: 'linear-gradient(145deg, #FFE438 0%, #E6C600 100%)',
                            color: '#07080C',
                            fontFamily: THEME.fonts.display,
                            fontSize: 88,
                            fontWeight: 900,
                            display: 'flex',
                            alignItems: 'flex-end',
                            justifyContent: 'flex-end',
                            padding: 18,
                            boxShadow: `0 0 ${70 + coreGlow * 35}px ${THEME.colors.jsYellowGlow}, 0 20px 45px rgba(0,0,0,0.6)`,
                            transform: `scale(${interpolate(badgeSpring, [0, 1], [0.4, 1]) * pulse})`,
                            boxSizing: 'border-box',
                        }}
                    >
                        JS
                    </div>
                </div>

                {/* Top-Left: Web Apps */}
                <FloatingDevice delay={14} style={{ position: 'absolute', top: 18, left: 14, zIndex: 4 }}>
                    <div style={{ width: 280, borderRadius: 18, backgroundColor: 'rgba(15, 20, 32, 0.95)', border: `1.5px solid ${THEME.colors.cyanAccent}88`, padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: 8, boxShadow: '0 16px 40px rgba(0, 0, 0, 0.6), 0 0 20px rgba(56, 189, 248, 0.2)', backdropFilter: 'blur(12px)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <TechIcon name="nextjs" size={20} />
                                <span style={{ fontFamily: THEME.fonts.display, fontSize: 15, fontWeight: 800, color: THEME.colors.cyanAccent }}>WEB APPS</span>
                            </div>
                            <span style={{ fontFamily: THEME.fonts.mono, fontSize: 11, color: THEME.colors.textMuted }}>React 19</span>
                        </div>
                    </div>
                </FloatingDevice>

                {/* Top-Right: Mobile Apps */}
                <FloatingDevice delay={24} style={{ position: 'absolute', top: 18, right: 14, zIndex: 4 }}>
                    <div style={{ width: 280, borderRadius: 18, backgroundColor: 'rgba(15, 20, 32, 0.95)', border: `1.5px solid ${THEME.colors.emeraldAccent}88`, padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: 8, boxShadow: '0 16px 40px rgba(0, 0, 0, 0.6), 0 0 20px rgba(52, 211, 153, 0.2)', backdropFilter: 'blur(12px)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <TechIcon name="expo" size={20} color={THEME.colors.emeraldAccent} />
                                <span style={{ fontFamily: THEME.fonts.display, fontSize: 15, fontWeight: 800, color: THEME.colors.emeraldAccent }}>MOBILE APPS</span>
                            </div>
                            <span style={{ fontFamily: THEME.fonts.mono, fontSize: 11, color: THEME.colors.textMuted }}>iOS • Android</span>
                        </div>
                    </div>
                </FloatingDevice>

                {/* Bottom-Left: Backend & APIs */}
                <FloatingDevice delay={34} style={{ position: 'absolute', bottom: 18, left: 14, zIndex: 4 }}>
                    <div style={{ width: 280, borderRadius: 18, backgroundColor: 'rgba(15, 20, 32, 0.95)', border: `1.5px solid ${THEME.colors.jsYellow}88`, padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: 8, boxShadow: '0 16px 40px rgba(0, 0, 0, 0.6), 0 0 20px rgba(247, 223, 30, 0.2)', backdropFilter: 'blur(12px)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <TechIcon name="nodejs" size={20} color={THEME.colors.jsYellow} />
                                <span style={{ fontFamily: THEME.fonts.display, fontSize: 15, fontWeight: 800, color: THEME.colors.jsYellow }}>BACKEND & APIS</span>
                            </div>
                            <span style={{ fontFamily: THEME.fonts.mono, fontSize: 11, color: THEME.colors.textMuted }}>Node.js</span>
                        </div>
                    </div>
                </FloatingDevice>

                {/* Bottom-Right: Video & Desktop */}
                <FloatingDevice delay={44} style={{ position: 'absolute', bottom: 18, right: 14, zIndex: 4 }}>
                    <div style={{ width: 280, borderRadius: 18, backgroundColor: 'rgba(15, 20, 32, 0.95)', border: `1.5px solid ${THEME.colors.violetAccent}88`, padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: 8, boxShadow: '0 16px 40px rgba(0, 0, 0, 0.6), 0 0 20px rgba(167, 139, 250, 0.2)', backdropFilter: 'blur(12px)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <TechIcon name="remotion" size={20} />
                                <span style={{ fontFamily: THEME.fonts.display, fontSize: 15, fontWeight: 800, color: THEME.colors.violetAccent }}>VIDEO & DESKTOP</span>
                            </div>
                            <span style={{ fontFamily: THEME.fonts.mono, fontSize: 11, color: THEME.colors.textMuted }}>Remotion</span>
                        </div>
                    </div>
                </FloatingDevice>
            </div>
        </SceneTransition>
    );
};
