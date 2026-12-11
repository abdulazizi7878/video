import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  PSYCH_COLORS,
  PSYCH_FILTERS,
  PSYCH_FONTS,
  PSYCH_SPRINGS,
} from '../styles/psychTheme';

/**
 * Dark thought cloud with soft white glow and 3 trailing thought circles
 * leading from a character's head. Supports clipped mini-scenes inside
 * and an optional "◀◀ REPLAY" header.
 */
export const ThoughtCloud = ({
  x = 1140,
  y = 490,
  width = 860,
  height = 410,
  originX = 480,
  originY = 510,
  delay = 0,
  showReplayHeader = true,
  replayLabel = 'REPLAY',
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - delay;
  if (localFrame < 0) return null;

  // Sequential trail circle pops followed by the main cloud
  const c1 = spring({
    frame: Math.max(0, localFrame),
    fps,
    config: PSYCH_SPRINGS.bubble,
  });
  const c2 = spring({
    frame: Math.max(0, localFrame - 4),
    fps,
    config: PSYCH_SPRINGS.bubble,
  });
  const c3 = spring({
    frame: Math.max(0, localFrame - 8),
    fps,
    config: PSYCH_SPRINGS.bubble,
  });
  const cloudSpring = spring({
    frame: Math.max(0, localFrame - 12),
    fps,
    config: PSYCH_SPRINGS.cloud,
  });

  // Cloud left edge target for trailing circles
  const cloudAnchorX = x - width * 0.42;
  const cloudAnchorY = y + height * 0.08;

  const circles = [
    { t: 0.14, r: 10, prog: c1 },
    { t: 0.42, r: 16, prog: c2 },
    { t: 0.72, r: 24, prog: c3 },
  ];

  // Fluffy symmetrical dark cloud path in normalized 860x410 coordinates
  const cloudPath =
    'M 135 360 C 42 360, 12 275, 48 212 C 32 145, 95 95, 178 106 C 218 42, 315 24, 392 62 C 446 10, 560 10, 616 66 C 698 34, 795 76, 804 162 C 858 205, 845 318, 760 356 C 722 372, 650 370, 580 368 L 230 368 C 185 368, 155 365, 135 360 Z';

  const scaleX = width / 860;
  const scaleY = height / 410;
  const clipId = 'thought-cloud-clip';

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
      }}
    >
      {/* 3 trailing thought circles from character head toward the cloud */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          overflow: 'visible',
          filter: PSYCH_FILTERS.whiteBubbleGlow,
        }}
      >
        {circles.map((dot, idx) => {
          const cx = interpolate(dot.t, [0, 1], [originX, cloudAnchorX]);
          const cy = interpolate(dot.t, [0, 1], [originY, cloudAnchorY]);
          return (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={dot.r * dot.prog}
              fill={PSYCH_COLORS.bubbleBg}
              stroke={PSYCH_COLORS.protagonist}
              strokeWidth={2.4}
              opacity={dot.prog}
            />
          );
        })}
      </svg>

      {/* Main Thought Cloud container */}
      <div
        style={{
          position: 'absolute',
          left: x,
          top: y,
          width,
          height,
          transform: `translate(-50%, -50%) scale(${interpolate(cloudSpring, [0, 1], [0.68, 1])})`,
          opacity: Math.min(1, cloudSpring * 1.4),
        }}
      >
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{
            position: 'absolute',
            inset: 0,
            overflow: 'visible',
            filter: PSYCH_FILTERS.whiteBubbleGlow,
          }}
        >
          <defs>
            <clipPath id={clipId}>
              <path
                d={cloudPath}
                transform={`scale(${scaleX}, ${scaleY})`}
              />
            </clipPath>
          </defs>

          {/* Dark cloud interior */}
          <path
            d={cloudPath}
            transform={`scale(${scaleX}, ${scaleY})`}
            fill="#0F0F14"
          />

          {/* Subtle interior floor line inside cloud */}
          <g clipPath={`url(#${clipId})`}>
            <line
              x1={30}
              y1={height * 0.78}
              x2={width - 30}
              y2={height * 0.78}
              stroke="rgba(255,255,255,0.22)"
              strokeWidth={1.8}
            />
          </g>

          {/* Crisp glowing cloud outline */}
          <path
            d={cloudPath}
            transform={`scale(${scaleX}, ${scaleY})`}
            fill="none"
            stroke={PSYCH_COLORS.protagonist}
            strokeWidth={3}
          />
        </svg>

        {/* Optional "◀◀ REPLAY" header inside cloud */}
        {showReplayHeader && (
          <div
            style={{
              position: 'absolute',
              top: '13%',
              left: 0,
              right: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 14,
              opacity: 0.78,
              zIndex: 5,
            }}
          >
            <svg width={36} height={22} viewBox="0 0 36 22">
              <polygon points="16,2 2,11 16,20" fill="#B8B8C4" />
              <polygon points="34,2 20,11 34,20" fill="#B8B8C4" />
            </svg>
            <span
              style={{
                fontFamily: PSYCH_FONTS.display,
                fontSize: 40,
                letterSpacing: '0.06em',
                color: '#B8B8C4',
                textShadow: '0 0 10px rgba(255,255,255,0.25)',
              }}
            >
              {replayLabel}
            </span>
          </div>
        )}

        {/* Mini-scene content positioned inside the cloud */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            overflow: 'hidden',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
