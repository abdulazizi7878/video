import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const SceneTransition = ({
    children,
    startFrame,
    endFrame,
    fadeFrames = 12,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const localFrame = frame - startFrame;
    const duration = endFrame - startFrame;

    if (frame < startFrame || frame >= endFrame) {
        return null;
    }

    const entranceSpring = spring({
        frame: localFrame,
        fps,
        config: { damping: 180, stiffness: 120 },
    });

    const exitOpacity = interpolate(
        localFrame,
        [duration - fadeFrames, duration],
        [1, 0],
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );

    const entranceOpacity = interpolate(localFrame, [0, fadeFrames], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    // Gentle camera zoom drift throughout the scene for cinematic feel
    const subtleZoom = interpolate(localFrame, [0, duration], [0.97, 1.01]);
    const springScale = interpolate(entranceSpring, [0, 1], [0.95, 1]);
    const currentScale = springScale * subtleZoom;

    return (
        <div
            style={{
                position: 'absolute',
                inset: 0,
                opacity: Math.min(entranceOpacity, exitOpacity),
                transform: `scale(${currentScale})`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '24px 48px 20px 48px',
                boxSizing: 'border-box',
            }}
        >
            {children}
        </div>
    );
};
