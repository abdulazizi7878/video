import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../styles/theme';
import { SceneTransition } from '../components/SceneTransition';
import { AnimatedText } from '../components/AnimatedText';
import { CodeWindow } from '../components/CodeWindow';
import { TechBadge, TechIcon } from '../components/TechBadge';

export const VideoDesktopScene = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const localFrame = Math.max(0, frame - THEME.scenes.videoDesktop.start);

    // Switch between Remotion (first 150 frames = 5s) and Electron (next 150 frames = 5s)
    const showDesktop = localFrame >= 150;
    const desktopLocalFrame = Math.max(0, localFrame - 150);

    const switchSpring = spring({
        frame: desktopLocalFrame,
        fps,
        config: { damping: 18, stiffness: 120 },
    });

    const playheadPct = interpolate(localFrame % 150, [0, 150], [5, 95], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return (
        <SceneTransition
            startFrame={THEME.scenes.videoDesktop.start}
            endFrame={THEME.scenes.videoDesktop.end}
        >
            <AnimatedText
                tag={!showDesktop ? '05 // PROGRAMMATIC VIDEO' : '05 // DESKTOP APPLICATIONS'}
                tagColor={!showDesktop ? THEME.colors.violetAccent : THEME.colors.cyanAccent}
                text="ግን ይሄ ብቻ አይደለም። Remotion በመጠቀም ቪዲዮዎችን በኮድ መፍጠር፣ Electron በመጠቀም ደግሞ Desktop applications መገንባት ትችላለህ።"
                highlightWords={[
                    { word: 'Remotion', color: THEME.colors.violetAccent },
                    { word: 'ቪዲዮዎችን በኮድ', color: THEME.colors.jsYellow },
                    { word: 'Electron', color: THEME.colors.cyanAccent },
                    { word: 'Desktop applications', color: THEME.colors.emeraldAccent },
                ]}
                fontSize={40}
                fontWeight={700}
                style={{ marginBottom: 32 }}
            />

            {/* Toggle Badges */}
            <div style={{ display: 'flex', gap: 18, marginBottom: 32 }}>
                <TechBadge
                    icon="remotion"
                    label="Remotion Studio"
                    accentColor={!showDesktop ? THEME.colors.jsYellow : THEME.colors.textMuted}
                    size="large"
                />
                <TechBadge
                    icon="electron"
                    label="Electron JS"
                    accentColor={showDesktop ? THEME.colors.violetAccent : THEME.colors.textMuted}
                    size="large"
                />
            </div>

            {!showDesktop ? (
                /* REMOTION VIDEO WORKSPACE */
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center', width: 940 }}>
                    {/* Code Editor */}
                    <CodeWindow
                        title="VideoComposition.jsx"
                        breadcrumb="src > Remotion > VideoComposition.jsx"
                        width={940}
                        height={380}
                        activeLine={2}
                        lines={[
                            { text: 'import { Composition, spring } from "remotion";', color: THEME.colors.cyanAccent },
                            { text: 'const scale = spring({ frame, fps, config: { damping: 14 } });', color: THEME.colors.jsYellow },
                            { text: 'return <Scene scale={scale} transition="spring" />;', color: THEME.colors.emeraldAccent },
                            { text: '<Audio src={staticFile("voiceover.mp3")} />;', color: THEME.colors.violetAccent },
                        ]}
                    />

                    {/* Remotion Timeline Workspace */}
                    <div
                        style={{
                            width: 940,
                            borderRadius: 24,
                            backgroundColor: 'rgba(13, 17, 28, 0.95)',
                            border: `1.5px solid ${THEME.colors.violetAccent}66`,
                            padding: '20px 24px',
                            position: 'relative',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 14,
                            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7), 0 0 35px rgba(167, 139, 250, 0.15)',
                            backdropFilter: 'blur(16px)',
                        }}
                    >
                        {/* Timeline Header & Frame Counter */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <TechIcon name="remotion" size={20} />
                                <span style={{ fontFamily: THEME.fonts.display, fontSize: 16, fontWeight: 800, color: THEME.colors.textPrimary }}>
                                    Timeline • 30 FPS
                                </span>
                            </div>
                            <div
                                style={{
                                    fontFamily: THEME.fonts.mono,
                                    fontSize: 14,
                                    color: THEME.colors.jsYellow,
                                    padding: '4px 12px',
                                    borderRadius: 6,
                                    backgroundColor: 'rgba(247, 223, 30, 0.12)',
                                }}
                            >
                                Frame: {localFrame + THEME.scenes.videoDesktop.start} / 1800
                            </div>
                        </div>

                        {/* Track 1: Video Scenes */}
                        <div style={{ display: 'flex', gap: 10, height: 42, alignItems: 'center' }}>
                            <div style={{ width: '28%', height: '100%', borderRadius: 8, backgroundColor: 'rgba(56, 189, 248, 0.25)', border: `1px solid ${THEME.colors.cyanAccent}`, display: 'flex', alignItems: 'center', padding: '0 12px', fontFamily: THEME.fonts.mono, fontSize: 12, color: THEME.colors.cyanAccent, fontWeight: 700 }}>
                                HookScene
                            </div>
                            <div style={{ width: '38%', height: '100%', borderRadius: 8, backgroundColor: 'rgba(52, 211, 153, 0.25)', border: `1px solid ${THEME.colors.emeraldAccent}`, display: 'flex', alignItems: 'center', padding: '0 12px', fontFamily: THEME.fonts.mono, fontSize: 12, color: THEME.colors.emeraldAccent, fontWeight: 700 }}>
                                WebScene
                            </div>
                            <div style={{ flex: 1, height: '100%', borderRadius: 8, backgroundColor: 'rgba(167, 139, 250, 0.25)', border: `1px solid ${THEME.colors.violetAccent}`, display: 'flex', alignItems: 'center', padding: '0 12px', fontFamily: THEME.fonts.mono, fontSize: 12, color: THEME.colors.violetAccent, fontWeight: 700 }}>
                                VideoDesktop
                            </div>
                        </div>

                        {/* Track 2: Audio Track with Waveforms */}
                        <div
                            style={{
                                height: 42,
                                borderRadius: 8,
                                backgroundColor: 'rgba(247, 223, 30, 0.12)',
                                border: '1px solid rgba(247, 223, 30, 0.3)',
                                display: 'flex',
                                alignItems: 'center',
                                padding: '0 14px',
                                gap: 4,
                                overflow: 'hidden',
                            }}
                        >
                            <span style={{ fontFamily: THEME.fonts.mono, fontSize: 11, color: THEME.colors.jsYellow, marginRight: 8, fontWeight: 700 }}>
                                ♫ AUDIO
                            </span>
                            {Array.from({ length: 42 }).map((_, i) => (
                                <div
                                    key={i}
                                    style={{
                                        width: 4,
                                        height: 8 + Math.abs(Math.sin(i * 0.4 + localFrame * 0.1)) * 24,
                                        borderRadius: 2,
                                        backgroundColor: THEME.colors.jsYellow,
                                        opacity: 0.8,
                                    }}
                                />
                            ))}
                        </div>

                        {/* Scrubbing Playhead */}
                        <div
                            style={{
                                position: 'absolute',
                                top: 52,
                                bottom: 16,
                                left: `${playheadPct}%`,
                                width: 3,
                                backgroundColor: THEME.colors.jsYellow,
                                boxShadow: `0 0 14px ${THEME.colors.jsYellow}`,
                                zIndex: 10,
                            }}
                        >
                            <div
                                style={{
                                    position: 'absolute',
                                    top: -8,
                                    left: -6,
                                    width: 15,
                                    height: 15,
                                    borderRadius: '50%',
                                    backgroundColor: THEME.colors.jsYellow,
                                    boxShadow: `0 0 10px ${THEME.colors.jsYellow}`,
                                }}
                            />
                        </div>
                    </div>
                </div>
            ) : (
                /* ELECTRON DESKTOP APPLICATION */
                <div
                    style={{
                        width: 940,
                        height: 640,
                        borderRadius: 28,
                        backgroundColor: 'rgba(12, 16, 26, 0.95)',
                        border: `2px solid ${THEME.colors.violetAccent}`,
                        boxShadow: '0 30px 90px rgba(0, 0, 0, 0.75), 0 0 45px rgba(167, 139, 250, 0.25)',
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                        backdropFilter: 'blur(16px)',
                        transform: `scale(${interpolate(switchSpring, [0, 1], [0.94, 1])})`,
                    }}
                >
                    {/* Desktop App Titlebar */}
                    <div
                        style={{
                            height: 54,
                            padding: '0 24px',
                            backgroundColor: '#090B12',
                            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <TechIcon name="electron" size={24} color={THEME.colors.violetAccent} />
                            <span style={{ fontFamily: THEME.fonts.display, fontSize: 17, fontWeight: 800, color: THEME.colors.textPrimary }}>
                                Desktop Pro • Native Application
                            </span>
                        </div>

                        {/* OS Badges */}
                        <div style={{ display: 'flex', gap: 10 }}>
                            {['Windows', 'macOS', 'Linux'].map((os) => (
                                <span
                                    key={os}
                                    style={{
                                        padding: '4px 10px',
                                        borderRadius: 6,
                                        backgroundColor: 'rgba(255, 255, 255, 0.06)',
                                        fontFamily: THEME.fonts.mono,
                                        fontSize: 12,
                                        color: THEME.colors.textSecondary,
                                    }}
                                >
                                    {os}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Desktop App Body */}
                    <div style={{ flex: 1, display: 'flex', padding: 28, gap: 24 }}>
                        {/* Sidebar */}
                        <div
                            style={{
                                width: 220,
                                borderRadius: 18,
                                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                                border: '1px solid rgba(255, 255, 255, 0.07)',
                                padding: 18,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 14,
                            }}
                        >
                            {['Dashboard', 'System I/O', 'Local Files', 'Settings'].map((nav, i) => (
                                <div
                                    key={nav}
                                    style={{
                                        padding: '10px 14px',
                                        borderRadius: 10,
                                        backgroundColor: i === 0 ? 'rgba(167, 139, 250, 0.15)' : 'transparent',
                                        border: i === 0 ? `1px solid ${THEME.colors.violetAccent}66` : 'none',
                                        fontFamily: THEME.fonts.display,
                                        fontSize: 15,
                                        fontWeight: 700,
                                        color: i === 0 ? THEME.colors.violetAccent : THEME.colors.textSecondary,
                                    }}
                                >
                                    {nav}
                                </div>
                            ))}
                        </div>

                        {/* Main Canvas */}
                        <div
                            style={{
                                flex: 1,
                                borderRadius: 18,
                                backgroundColor: 'rgba(167, 139, 250, 0.06)',
                                border: '1px solid rgba(167, 139, 250, 0.25)',
                                padding: 28,
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                            }}
                        >
                            <div>
                                <span style={{ fontFamily: THEME.fonts.mono, fontSize: 13, color: THEME.colors.violetAccent, fontWeight: 700 }}>
                                    CHROMIUM + NODE.JS RUNTIME
                                </span>
                                <div style={{ fontFamily: THEME.fonts.display, fontSize: 32, fontWeight: 900, color: THEME.colors.textPrimary, marginTop: 6 }}>
                                    Full Hardware Access
                                </div>
                                <div style={{ fontFamily: THEME.fonts.display, fontSize: 16, color: THEME.colors.textSecondary, marginTop: 8 }}>
                                    Direct access to file system, system tray, notifications & hardware acceleration.
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: 16 }}>
                                <div style={{ flex: 1, padding: 16, borderRadius: 12, backgroundColor: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                                    <div style={{ fontFamily: THEME.fonts.mono, fontSize: 12, color: THEME.colors.textMuted }}>CPU USAGE</div>
                                    <div style={{ fontFamily: THEME.fonts.display, fontSize: 24, fontWeight: 800, color: THEME.colors.emeraldAccent, marginTop: 4 }}>1.2%</div>
                                </div>
                                <div style={{ flex: 1, padding: 16, borderRadius: 12, backgroundColor: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                                    <div style={{ fontFamily: THEME.fonts.mono, fontSize: 12, color: THEME.colors.textMuted }}>MEMORY</div>
                                    <div style={{ fontFamily: THEME.fonts.display, fontSize: 24, fontWeight: 800, color: THEME.colors.cyanAccent, marginTop: 4 }}>48 MB</div>
                                </div>
                                <div style={{ flex: 1, padding: 16, borderRadius: 12, backgroundColor: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                                    <div style={{ fontFamily: THEME.fonts.mono, fontSize: 12, color: THEME.colors.textMuted }}>STATUS</div>
                                    <div style={{ fontFamily: THEME.fonts.display, fontSize: 24, fontWeight: 800, color: THEME.colors.jsYellow, marginTop: 4 }}>Native</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </SceneTransition>
    );
};
