import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const FloatingDevice = ({
    children,
    delay = 0,
    bobSpeed = 0.05,
    bobAmplitude = 8,
    initialY = 50,
    style = {},
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const f = Math.max(0, frame - delay);

    const pop = spring({
        frame: f,
        fps,
        config: { damping: 16, stiffness: 120 },
    });

    const opacity = interpolate(f, [0, 10], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const bob = Math.sin(frame * bobSpeed + delay * 0.1) * bobAmplitude;
    const translateY = interpolate(pop, [0, 1], [initialY, 0]) + bob;
    const scale = interpolate(pop, [0, 1], [0.88, 1]);

    return (
        <div
            style={{
                opacity,
                transform: `translateY(${translateY}px) scale(${scale})`,
                boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65)',
                ...style,
            }}
        >
            {children}
        </div>
    );
};
