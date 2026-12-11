import React from 'react';
import { useCurrentFrame } from 'remotion';
import { THEME } from '../styles/theme';

export const SpatialCard = ({
    children,
    x = 0,
    y = 0,
    z = 0,
    rotateX = 0,
    rotateY = 0,
    rotateZ = 0,
    scale = 1,
    opacity = 1,
    floatSpeed = 0.04,
    floatDistance = 6,
    width,
    height,
    padding = '20px 24px',
    borderRadius = 22,
    accentColor = THEME.colors.jsYellow,
    style = {},
}) => {
    const frame = useCurrentFrame();

    // Natural 3D floating micro-motion
    const floatY = Math.sin(frame * floatSpeed) * floatDistance;
    const floatRotX = Math.cos(frame * floatSpeed * 0.7) * 1.5;
    const floatRotY = Math.sin(frame * floatSpeed * 0.8) * 1.5;

    return (
        <div
            style={{
                position: 'absolute',
                left: x,
                top: y,
                width,
                height,
                transform: `
                    translate3d(-50%, -50%, ${z}px)
                    translateY(${floatY}px)
                    rotateX(${rotateX + floatRotX}deg)
                    rotateY(${rotateY + floatRotY}deg)
                    rotateZ(${rotateZ}deg)
                    scale(${scale})
                `,
                transformStyle: 'preserve-3d',
                transformOrigin: 'center center',
                opacity,
                padding,
                borderRadius,
                backgroundColor: 'rgba(255, 255, 255, 0.94)',
                border: '1.5px solid rgba(255, 255, 255, 0.8)',
                boxShadow: `
                    0 25px 60px rgba(15, 23, 42, 0.16),
                    0 8px 20px rgba(15, 23, 42, 0.06),
                    0 0 25px ${accentColor}18
                `,
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                boxSizing: 'border-box',
                zIndex: 10,
                ...style,
            }}
        >
            {children}
        </div>
    );
};
