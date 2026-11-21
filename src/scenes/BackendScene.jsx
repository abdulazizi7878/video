import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../styles/theme';
import { SceneTransition } from '../components/SceneTransition';
import { AnimatedText } from '../components/AnimatedText';
import { TechBadge, TechIcon } from '../components/TechBadge';

export const BackendScene = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const localFrame = Math.max(0, frame - THEME.scenes.backend.start);

    // Continuous flow loop for data packets
    const flowT = ((localFrame * 2.8) % 100) / 100;
    const dbPulse = 1 + Math.sin(localFrame * 0.15) * 0.04;

    const enterSpring = spring({
        frame: localFrame,
        fps,
        config: { damping: 18, stiffness: 120 },
    });

    return (
        <SceneTransition
            startFrame={THEME.scenes.backend.start}
            endFrame={THEME.scenes.backend.end}
        >
            <AnimatedText
                tag="04 // BACKEND & CLOUD"
                tagColor={THEME.colors.jsYellow}
                text="Node.js በመጠቀም ደግሞ API፣ authentication እና የተለያዩ backend systems መገንባት ትችላለህ።"
                highlightWords={[
                    { word: 'Node.js', color: THEME.colors.jsYellow },
                    { word: 'API', color: THEME.colors.cyanAccent },
                    { word: 'authentication', color: THEME.colors.jsYellowLight },
                    { word: 'backend systems', color: THEME.colors.emeraldAccent },
                ]}
                fontSize={42}
                fontWeight={700}
                style={{ marginBottom: 32 }}
            />

            {/* Badges */}
            <div style={{ display: 'flex', gap: 18, marginBottom: 36 }}>
                <TechBadge
                    icon="nodejs"
                    label="Node.js Runtime"
                    accentColor={THEME.colors.jsYellow}
                    size="large"
                />
                <TechBadge
                    icon="js"
                    label="REST & GraphQL"
                    accentColor={THEME.colors.cyanAccent}
                    size="large"
                />
            </div>

            {/* Futuristic Distributed Cloud Architecture */}
            <div
                style={{
                    position: 'relative',
                    width: 960,
                    height: 840,
                    borderRadius: 36,
                    backgroundColor: 'rgba(11, 15, 25, 0.95)',
                    border: '1.5px solid rgba(247, 223, 30, 0.25)',
                    padding: '36px 44px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    boxShadow: '0 30px 90px rgba(0, 0, 0, 0.7), 0 0 40px rgba(247, 223, 30, 0.12)',
                    backdropFilter: 'blur(16px)',
                    transform: `scale(${interpolate(enterSpring, [0, 1], [0.93, 1])})`,
                }}
            >
                {/* SVG Circuit Lines & Animated Data Packets */}
                <svg
                    width="872"
                    height="760"
                    viewBox="0 0 872 760"
                    style={{ position: 'absolute', top: 0, left: 44, pointerEvents: 'none' }}
                >
                    <defs>
                        <filter id="backendGlow" x="-20%" y="-20%" width="140%" height="140%">
                            <feGaussianBlur stdDeviation="5" result="blur" />
                            <feMerge>
                                <feMergeNode in="blur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>

                    {/* Circuit lines from Client to Node Server */}
                    <path
                        d="M 200 90 L 200 180 L 436 290"
                        fill="none"
                        stroke="rgba(56, 189, 248, 0.35)"
                        strokeWidth="3"
                        strokeDasharray="8 8"
                    />
                    <path
                        d="M 672 90 L 672 180 L 436 290"
                        fill="none"
                        stroke="rgba(52, 211, 153, 0.35)"
                        strokeWidth="3"
                        strokeDasharray="8 8"
                    />

                    {/* Circuit line from Node Server to Database */}
                    <line
                        x1="436"
                        y1="460"
                        x2="436"
                        y2="600"
                        stroke="rgba(247, 223, 30, 0.4)"
                        strokeWidth="3.5"
                        strokeDasharray="8 8"
                    />

                    {/* Traveling Request Photons */}
                    <circle
                        cx={interpolate(flowT, [0, 0.5, 1], [200, 200, 436])}
                        cy={interpolate(flowT, [0, 0.5, 1], [90, 180, 290])}
                        r="7"
                        fill={THEME.colors.cyanAccent}
                        filter="url(#backendGlow)"
                    />
                    <circle
                        cx={interpolate(flowT, [0, 0.5, 1], [672, 672, 436])}
                        cy={interpolate(flowT, [0, 0.5, 1], [90, 180, 290])}
                        r="7"
                        fill={THEME.colors.emeraldAccent}
                        filter="url(#backendGlow)"
                    />
                    <circle
                        cx="436"
                        cy={interpolate(flowT, [0, 1], [460, 600])}
                        r="8"
                        fill={THEME.colors.jsYellow}
                        filter="url(#backendGlow)"
                    />
                </svg>

                {/* Tier 1: Client Devices */}
                <div style={{ display: 'flex', gap: 48, zIndex: 3 }}>
                    <div
                        style={{
                            width: 250,
                            padding: '16px 24px',
                            borderRadius: 18,
                            backgroundColor: 'rgba(20, 28, 46, 0.95)',
                            border: `1.5px solid ${THEME.colors.cyanAccent}88`,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 14,
                            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
                        }}
                    >
                        <TechIcon name="nextjs" size={26} />
                        <div>
                            <div style={{ fontFamily: THEME.fonts.display, fontSize: 17, fontWeight: 800, color: THEME.colors.textPrimary }}>
                                Web Client
                            </div>
                            <div style={{ fontFamily: THEME.fonts.mono, fontSize: 12, color: THEME.colors.cyanAccent }}>
                                POST /api/v1/auth
                            </div>
                        </div>
                    </div>

                    <div
                        style={{
                            width: 250,
                            padding: '16px 24px',
                            borderRadius: 18,
                            backgroundColor: 'rgba(20, 28, 46, 0.95)',
                            border: `1.5px solid ${THEME.colors.emeraldAccent}88`,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 14,
                            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
                        }}
                    >
                        <TechIcon name="expo" size={26} color={THEME.colors.emeraldAccent} />
                        <div>
                            <div style={{ fontFamily: THEME.fonts.display, fontSize: 17, fontWeight: 800, color: THEME.colors.textPrimary }}>
                                Mobile App
                            </div>
                            <div style={{ fontFamily: THEME.fonts.mono, fontSize: 12, color: THEME.colors.emeraldAccent }}>
                                GET /graphql
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tier 2: Node.js V8 Engine Server */}
                <div
                    style={{
                        zIndex: 3,
                        width: '100%',
                        maxWidth: 720,
                        padding: '24px 32px',
                        borderRadius: 24,
                        backgroundColor: 'rgba(247, 223, 30, 0.08)',
                        border: `2px solid ${THEME.colors.jsYellow}`,
                        boxShadow: `0 0 50px ${THEME.colors.jsYellowGlow}, 0 20px 50px rgba(0, 0, 0, 0.6)`,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 14,
                    }}
                >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                            <TechIcon name="nodejs" size={34} color={THEME.colors.jsYellow} />
                            <div>
                                <div style={{ fontFamily: THEME.fonts.display, fontSize: 24, fontWeight: 900, color: THEME.colors.textPrimary }}>
                                    Node.js Server & APIs
                                </div>
                                <div style={{ fontFamily: THEME.fonts.mono, fontSize: 14, color: THEME.colors.jsYellow }}>
                                    Event Loop • Non-blocking I/O
                                </div>
                            </div>
                        </div>

                        <div
                            style={{
                                padding: '6px 14px',
                                borderRadius: 8,
                                backgroundColor: 'rgba(52, 211, 153, 0.15)',
                                border: '1px solid rgba(52, 211, 153, 0.4)',
                                fontFamily: THEME.fonts.mono,
                                fontSize: 13,
                                color: THEME.colors.emeraldAccent,
                                fontWeight: 700,
                            }}
                        >
                            ● 85,000 req/s
                        </div>
                    </div>

                    {/* Server features strip */}
                    <div style={{ display: 'flex', gap: 12 }}>
                        {[
                            { name: 'JWT Auth', color: THEME.colors.jsYellow },
                            { name: 'Sessions', color: THEME.colors.cyanAccent },
                            { name: 'Rate Limiting', color: THEME.colors.emeraldAccent },
                            { name: 'WebSocket', color: THEME.colors.violetAccent },
                        ].map((item, i) => (
                            <div
                                key={i}
                                style={{
                                    flex: 1,
                                    padding: '8px 12px',
                                    borderRadius: 10,
                                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                                    border: '1px solid rgba(255, 255, 255, 0.08)',
                                    textAlign: 'center',
                                    fontFamily: THEME.fonts.mono,
                                    fontSize: 13,
                                    color: item.color,
                                    fontWeight: 700,
                                }}
                            >
                                {item.name}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Tier 3: Database & Cloud Storage */}
                <div
                    style={{
                        zIndex: 3,
                        width: '100%',
                        maxWidth: 620,
                        padding: '20px 32px',
                        borderRadius: 22,
                        backgroundColor: 'rgba(16, 22, 36, 0.95)',
                        border: `1.5px solid ${THEME.colors.emeraldAccent}88`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        transform: `scale(${dbPulse})`,
                        boxShadow: '0 15px 40px rgba(0, 0, 0, 0.5), 0 0 30px rgba(52, 211, 153, 0.15)',
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                        <div
                            style={{
                                width: 44,
                                height: 44,
                                borderRadius: 12,
                                backgroundColor: 'rgba(52, 211, 153, 0.15)',
                                border: `1px solid ${THEME.colors.emeraldAccent}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 20,
                            }}
                        >
                            🗄️
                        </div>
                        <div>
                            <div style={{ fontFamily: THEME.fonts.display, fontSize: 20, fontWeight: 800, color: THEME.colors.textPrimary }}>
                                Distributed Database Cluster
                            </div>
                            <div style={{ fontFamily: THEME.fonts.mono, fontSize: 13, color: THEME.colors.textSecondary }}>
                                PostgreSQL • Prisma ORM • Redis Cache
                            </div>
                        </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontFamily: THEME.fonts.mono, fontSize: 16, fontWeight: 800, color: THEME.colors.emeraldAccent }}>
                            99.99% Uptime
                        </div>
                        <div style={{ fontFamily: THEME.fonts.mono, fontSize: 12, color: THEME.colors.textMuted }}>
                            Latency: 3.2ms
                        </div>
                    </div>
                </div>
            </div>
        </SceneTransition>
    );
};
