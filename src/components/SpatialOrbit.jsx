import React from 'react';
import { useCurrentFrame } from 'remotion';
import { THEME } from '../styles/theme';

export const SpatialOrbit = ({
    radiusX = 420,
    radiusY = 160,
    centerX = 540,
    centerY = 520,
    tiltX = 62,
    tiltY = -12,
    tiltZ = -10,
    accentColor = THEME.colors.jsYellow,
    particleCount = 4,
    speed = 0.03,
    style = {},
}) => {
    const frame = useCurrentFrame();

    return (
        <div
            style={{
                position: 'absolute',
                left: centerX,
                top: centerY,
                width: 0,
                height: 0,
                transform: `
                    translate(-50%, -50%)
                    rotateX(${tiltX}deg)
                    rotateY(${tiltY}deg)
                    rotateZ(${tiltZ}deg)
                `,
                transformStyle: 'preserve-3d',
                pointerEvents: 'none',
                ...style,
            }}
        >
            {/* SVG Orbit Track */}
            <svg
                width={radiusX * 2 + 100}
                height={radiusY * 2 + 100}
                viewBox={`-${radiusX + 50} -${radiusY + 50} ${radiusX * 2 + 100} ${radiusY * 2 + 100}`}
                style={{
                    position: 'absolute',
                    left: -(radiusX + 50),
                    top: -(radiusY + 50),
                    overflow: 'visible',
                }}
            >
                <ellipse
                    cx="0"
                    cy="0"
                    rx={radiusX}
                    ry={radiusY}
                    fill="none"
                    stroke={accentColor}
                    strokeWidth="2"
                    strokeOpacity="0.30"
                    strokeDasharray="8 8"
                />
            </svg>

            {/* Traveling Photons along the 3D Orbit */}
            {Array.from({ length: particleCount }).map((_, i) => {
                const angle = frame * speed + (i * (Math.PI * 2 / particleCount));
                const px = Math.cos(angle) * radiusX;
                const py = Math.sin(angle) * radiusY;

                return (
                    <div
                        key={i}
                        style={{
                            position: 'absolute',
                            left: px,
                            top: py,
                            transform: 'translate(-50%, -50%)',
                            width: 12,
                            height: 12,
                            borderRadius: '50%',
                            backgroundColor: accentColor,
                            boxShadow: `0 0 16px ${accentColor}, 0 0 30px ${accentColor}`,
                        }}
                    />
                );
            })}
        </div>
    );
};
