import React, { useEffect, useState } from 'react';
import { staticFile, useCurrentFrame, useVideoConfig, Video } from 'remotion';
import { THEME } from '../styles/theme';
import { LAYOUT } from '../styles/layout';

class SafeVideoErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch() {
        // Fallback to placeholder if camera file is missing or unreadable
    }

    render() {
        if (this.state.hasError) {
            return this.props.fallback;
        }
        return this.props.children;
    }
}

export const CameraSection = ({
    accentColor = THEME.colors.jsYellow,
    videoSrc = LAYOUT.bottomSection.videoSrc,
    speaker = LAYOUT.bottomSection.speaker,
    hud = LAYOUT.bottomSection.hud,
    style = {},
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const [videoAvailable, setVideoAvailable] = useState(false);

    useEffect(() => {
        let isMounted = true;
        if (!videoSrc) {
            setVideoAvailable(false);
            return;
        }

        const src = staticFile(videoSrc);
        fetch(src, { method: 'HEAD' })
            .then((res) => {
                if (isMounted) {
                    setVideoAvailable(res.ok);
                }
            })
            .catch(() => {
                if (isMounted) {
                    setVideoAvailable(false);
                }
            });

        return () => {
            isMounted = false;
        };
    }, [videoSrc]);

    // Format current frame as timecode 00:00:SS:FF
    const totalSeconds = Math.floor(frame / fps);
    const timeFrames = String(frame % fps).padStart(2, '0');
    const timeSecs = String(totalSeconds % 60).padStart(2, '0');
    const timeMins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
    const timecode = `00:${timeMins}:${timeSecs}:${timeFrames}`;

    const recBlink = Math.floor(frame / 15) % 2 === 0;

    // Viewfinder Corner Brackets Component
    const renderCorners = () => (
        <div style={{ position: 'absolute', inset: 24, pointerEvents: 'none', zIndex: 12 }}>
            {/* Top-left */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: 28, height: 28, borderTop: '2px solid rgba(255,255,255,0.4)', borderLeft: '2px solid rgba(255,255,255,0.4)' }} />
            {/* Top-right */}
            <div style={{ position: 'absolute', top: 0, right: 0, width: 28, height: 28, borderTop: '2px solid rgba(255,255,255,0.4)', borderRight: '2px solid rgba(255,255,255,0.4)' }} />
            {/* Bottom-left */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, width: 28, height: 28, borderBottom: '2px solid rgba(255,255,255,0.4)', borderLeft: '2px solid rgba(255,255,255,0.4)' }} />
            {/* Bottom-right */}
            <div style={{ position: 'absolute', bottom: 0, right: 0, width: 28, height: 28, borderBottom: '2px solid rgba(255,255,255,0.4)', borderRight: '2px solid rgba(255,255,255,0.4)' }} />
        </div>
    );

    return (
        <div
            style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                backgroundColor: '#07090E',
                overflow: 'hidden',
                ...style,
            }}
        >
            {/* Camera Video or Stylized Placeholder */}
            {videoAvailable ? (
                <SafeVideoErrorBoundary fallback={null}>
                    <Video
                        src={staticFile(videoSrc)}
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                        }}
                    />
                </SafeVideoErrorBoundary>
            ) : (
                /* Sleek Presenter Camera Studio Placeholder */
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'radial-gradient(circle at 50% 45%, #151D2E 0%, #080A10 75%)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    {/* Subtle studio backdrop grid */}
                    <div
                        style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundImage: `
                                linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px),
                                linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px)
                            `,
                            backgroundSize: '48px 48px',
                            opacity: 0.6,
                        }}
                    />

                    {/* Ambient studio spotlight */}
                    <div
                        style={{
                            position: 'absolute',
                            top: '25%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: 500,
                            height: 500,
                            borderRadius: '50%',
                            background: `radial-gradient(circle, ${accentColor}25 0%, transparent 68%)`,
                            filter: 'blur(45px)',
                        }}
                    />

                    {/* Speaker Silhouette / Camera Icon */}
                    <div
                        style={{
                            width: 140,
                            height: 140,
                            borderRadius: '50%',
                            backgroundColor: 'rgba(255, 255, 255, 0.05)',
                            border: `2px solid ${accentColor}66`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: `0 0 45px ${accentColor}25`,
                            marginBottom: 20,
                            zIndex: 4,
                        }}
                    >
                        <svg width="68" height="68" viewBox="0 0 24 24" fill="none" stroke={accentColor} strokeWidth="1.5">
                            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                            <circle cx="12" cy="13" r="4" />
                        </svg>
                    </div>

                    {/* Camera Feed Status */}
                    <div
                        style={{
                            fontFamily: THEME.fonts.display,
                            fontSize: 22,
                            fontWeight: 800,
                            color: THEME.colors.textPrimary,
                            letterSpacing: -0.3,
                            zIndex: 4,
                        }}
                    >
                        Presenter Camera Feed
                    </div>

                    <div
                        style={{
                            fontFamily: THEME.fonts.mono,
                            fontSize: 13,
                            color: THEME.colors.textSecondary,
                            marginTop: 6,
                            padding: '4px 14px',
                            borderRadius: 6,
                            backgroundColor: 'rgba(255, 255, 255, 0.06)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            zIndex: 4,
                        }}
                    >
                        Drop video into: public/camera/speaker.mp4
                    </div>
                </div>
            )}

            {/* Viewfinder Corners */}
            {hud.showViewfinderBrackets && renderCorners()}

            {/* Top Viewfinder Status Bar */}
            <div
                style={{
                    position: 'absolute',
                    top: 28,
                    left: 36,
                    right: 36,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontFamily: THEME.fonts.mono,
                    fontSize: 14,
                    color: 'rgba(255, 255, 255, 0.75)',
                    zIndex: 14,
                }}
            >
                {/* REC indicator */}
                {hud.showRecIndicator && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div
                            style={{
                                width: 12,
                                height: 12,
                                borderRadius: '50%',
                                backgroundColor: recBlink ? '#EF4444' : 'transparent',
                                border: '2px solid #EF4444',
                                boxShadow: recBlink ? '0 0 12px #EF4444' : 'none',
                            }}
                        />
                        <span style={{ fontWeight: 800, color: recBlink ? '#FFFFFF' : 'rgba(255,255,255,0.4)', letterSpacing: 1.5 }}>
                            REC
                        </span>
                        <span style={{ color: THEME.colors.jsYellow, fontWeight: 700, marginLeft: 8 }}>
                            {timecode}
                        </span>
                    </div>
                )}

                {/* Camera metadata telemetry */}
                <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                    <span style={{ padding: '3px 8px', borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.1)', fontSize: 12 }}>
                        4K PRORES
                    </span>
                    <span style={{ padding: '3px 8px', borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.1)', fontSize: 12 }}>
                        30 FPS
                    </span>
                    <span style={{ color: THEME.colors.emeraldAccent, fontWeight: 700 }}>
                        ● 100%
                    </span>
                </div>
            </div>

            {/* Bottom Audio Level Meter */}
            {hud.showAudioMeter && (
                <div
                    style={{
                        position: 'absolute',
                        bottom: 30,
                        right: 36,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        padding: '8px 16px',
                        borderRadius: 10,
                        backgroundColor: 'rgba(0, 0, 0, 0.65)',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                        backdropFilter: 'blur(10px)',
                        zIndex: 14,
                    }}
                >
                    <span style={{ fontFamily: THEME.fonts.mono, fontSize: 11, color: THEME.colors.textMuted, fontWeight: 700 }}>
                        MIC
                    </span>
                    <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
                        {Array.from({ length: 14 }).map((_, i) => {
                            const activeBars = 4 + Math.abs(Math.sin(frame * 0.25 + i * 0.4)) * 9;
                            const isLit = i < activeBars;
                            const barColor = i > 11 ? '#EF4444' : i > 8 ? THEME.colors.jsYellow : THEME.colors.emeraldAccent;

                            return (
                                <div
                                    key={i}
                                    style={{
                                        width: 4,
                                        height: 14,
                                        borderRadius: 2,
                                        backgroundColor: isLit ? barColor : 'rgba(255,255,255,0.1)',
                                        boxShadow: isLit ? `0 0 6px ${barColor}` : 'none',
                                    }}
                                />
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Presenter Lower-Third Identity Card */}
            {speaker.showOverlay && (
                <div
                    style={{
                        position: 'absolute',
                        bottom: 28,
                        left: 36,
                        padding: '12px 22px',
                        borderRadius: 16,
                        backgroundColor: 'rgba(11, 15, 25, 0.85)',
                        border: `1.5px solid ${accentColor}66`,
                        backdropFilter: 'blur(16px)',
                        boxShadow: `0 12px 30px rgba(0, 0, 0, 0.6), 0 0 25px ${accentColor}22`,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 14,
                        zIndex: 14,
                    }}
                >
                    <div
                        style={{
                            width: 10,
                            height: 10,
                            borderRadius: '50%',
                            backgroundColor: accentColor,
                            boxShadow: `0 0 10px ${accentColor}`,
                        }}
                    />
                    <div>
                        <div style={{ fontFamily: THEME.fonts.display, fontSize: 18, fontWeight: 800, color: THEME.colors.textPrimary, display: 'flex', alignItems: 'center', gap: 6 }}>
                            <span>{speaker.name}</span>
                            <span style={{ fontSize: 13, color: THEME.colors.cyanAccent }}>✓</span>
                        </div>
                        <div style={{ fontFamily: THEME.fonts.mono, fontSize: 12, color: THEME.colors.textSecondary, marginTop: 2 }}>
                            {speaker.title} • <span style={{ color: accentColor }}>{speaker.handle}</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
