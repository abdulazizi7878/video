import React from 'react';
import { staticFile, useCurrentFrame, Video } from 'remotion';
import { THEME, WIDTH, HEIGHT } from '../styles/theme';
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
            return this.props.fallback || null;
        }
        return this.props.children;
    }
}

export const SpatialPresenterLayout = ({
    accentColor = THEME.colors.jsYellow,
    backgroundContent,
    foregroundContent,
    videoSrc = LAYOUT.presenter.videoSrc,
}) => {
    const frame = useCurrentFrame();

    // Subtle natural camera breathing / parallax drift
    const cameraDriftX = Math.sin(frame * 0.012) * 6;
    const cameraDriftY = Math.cos(frame * 0.015) * 4;

    return (
        <div
            style={{
                position: 'relative',
                width: WIDTH,
                height: HEIGHT,
                backgroundColor: '#07080C',
                overflow: 'hidden',
                perspective: LAYOUT.canvas.perspective,
                perspectiveOrigin: LAYOUT.canvas.perspectiveOrigin,
            }}
        >
            {/* LAYER 1: Base Full-Frame Presenter Video (Z = 0) */}
            <div
                style={{
                    position: 'absolute',
                    inset: -10,
                    transform: `translate(${cameraDriftX * 0.4}px, ${cameraDriftY * 0.4}px) scale(1.02)`,
                    zIndex: 1,
                }}
            >
                <SafeVideoErrorBoundary
                    fallback={
                        <div
                            style={{
                                width: '100%',
                                height: '100%',
                                backgroundColor: THEME.colors.bgPrimary,
                            }}
                        />
                    }
                >
                    <Video
                        src={staticFile(videoSrc)}
                        muted
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            filter: `contrast(${LAYOUT.presenter.grading.contrast}) brightness(${LAYOUT.presenter.grading.brightness}) saturate(${LAYOUT.presenter.grading.saturate})`,
                        }}
                    />
                </SafeVideoErrorBoundary>
            </div>

            {/* LAYER 2: Ambient Spatial Aura & Volumetric Rim Light */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 2,
                    pointerEvents: 'none',
                }}
            >
                {/* Backlight halo behind presenter's head & shoulders */}
                <div
                    style={{
                        position: 'absolute',
                        top: '32%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: 720,
                        height: 720,
                        borderRadius: '50%',
                        background: `radial-gradient(circle, ${accentColor}28 0%, ${accentColor}08 45%, transparent 70%)`,
                        filter: 'blur(50px)',
                    }}
                />

                {/* Subtle top spotlight */}
                <div
                    style={{
                        position: 'absolute',
                        top: -100,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: 900,
                        height: 500,
                        background: `radial-gradient(ellipse at 50% 0%, ${accentColor}18 0%, transparent 65%)`,
                        filter: 'blur(40px)',
                    }}
                />
            </div>

            {/* LAYER 3: Back Spatial Graphics (Z < 0) */}
            {backgroundContent && (
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        zIndex: 3,
                        transform: `translate(${cameraDriftX * 0.7}px, ${cameraDriftY * 0.7}px) translateZ(${LAYOUT.presenter.depthPlanes.behindPresenter}px)`,
                        transformStyle: 'preserve-3d',
                    }}
                >
                    {backgroundContent}
                </div>
            )}

            {/* LAYER 4: Fore Spatial Graphics (Floating Beside & In Front of Presenter: Z > 0) */}
            {foregroundContent && (
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        zIndex: 4,
                        transform: `translate(${cameraDriftX * 1.1}px, ${cameraDriftY * 1.1}px)`,
                        transformStyle: 'preserve-3d',
                    }}
                >
                    {foregroundContent}
                </div>
            )}

            {/* LAYER 6: Cinematic Lens Overlays & Vignette */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 6,
                    pointerEvents: 'none',
                    background: 'radial-gradient(ellipse at 50% 50%, transparent 65%, rgba(15, 23, 42, 0.22) 100%)',
                }}
            />
        </div>
    );
};
