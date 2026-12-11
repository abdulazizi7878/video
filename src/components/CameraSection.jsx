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

    componentDidCatch() {}

    render() {
        if (this.state.hasError) {
            return this.props.fallback;
        }
        return this.props.children;
    }
}

const CameraPlaceholder = ({ accentColor }) => (
    <div
        style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 50% 45%, #FFFFFF 0%, #EEF2F6 75%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
        }}
    >
        {/* Ambient subtle light halo */}
        <div
            style={{
                position: 'absolute',
                top: '25%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 440,
                height: 440,
                borderRadius: '50%',
                background: `radial-gradient(circle, ${accentColor}18 0%, transparent 68%)`,
                filter: 'blur(45px)',
            }}
        />

        {/* Camera icon in refined white pill */}
        <div
            style={{
                width: 90,
                height: 90,
                borderRadius: '50%',
                backgroundColor: '#FFFFFF',
                border: `1.5px solid ${accentColor}33`,
                boxShadow: '0 10px 30px rgba(15, 23, 42, 0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16,
                zIndex: 4,
            }}
        >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={accentColor} strokeWidth="1.8">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                <circle cx="12" cy="13" r="4" />
            </svg>
        </div>

        <div
            style={{
                fontFamily: THEME.fonts.mono,
                fontSize: 13,
                color: THEME.colors.textMuted,
                zIndex: 4,
            }}
        >
            Camera feed
        </div>
    </div>
);

export const CameraSection = ({
    accentColor = THEME.colors.jsYellow,
    videoSrc = LAYOUT.bottomSection.videoSrc,
    speaker = LAYOUT.bottomSection.speaker,
    style = {},
}) => {
    return (
        <div
            style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                backgroundColor: THEME.colors.surfaceLight,
                overflow: 'hidden',
                ...style,
            }}
        >
            {/* Camera Video with seamless error fallback */}
            {videoSrc ? (
                <SafeVideoErrorBoundary fallback={<CameraPlaceholder accentColor={accentColor} />}>
                    <Video
                        src={staticFile(videoSrc)}
                        muted
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                        }}
                    />
                </SafeVideoErrorBoundary>
            ) : (
                <CameraPlaceholder accentColor={accentColor} />
            )}

            {/* Optional Presenter Lower-Third if enabled */}
            {speaker?.showOverlay && (
                <div
                    style={{
                        position: 'absolute',
                        bottom: 24,
                        left: 32,
                        padding: '10px 18px',
                        borderRadius: 14,
                        backgroundColor: 'rgba(255, 255, 255, 0.92)',
                        border: '1px solid rgba(15, 23, 42, 0.08)',
                        boxShadow: '0 10px 25px rgba(15, 23, 42, 0.08)',
                        backdropFilter: 'blur(12px)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        zIndex: 14,
                    }}
                >
                    <div
                        style={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            backgroundColor: accentColor,
                            boxShadow: `0 0 8px ${accentColor}`,
                        }}
                    />
                    <div>
                        <div style={{ fontFamily: THEME.fonts.display, fontSize: 15, fontWeight: 700, color: THEME.colors.textPrimary }}>
                            {speaker.name}
                        </div>
                        <div style={{ fontFamily: THEME.fonts.mono, fontSize: 11, color: THEME.colors.textSecondary }}>
                            {speaker.title}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
