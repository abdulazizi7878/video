import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { PSYCH_COLORS } from '../styles/psychTheme';

/**
 * Moody near-black stage background with subtle vignette,
 * soft radial floor spotlight, and optional elliptical stage ring.
 */
export const StageBackground = ({
  spotlightX = '50%',
  spotlightY = '81%',
  spotlightWidth = 1280,
  spotlightHeight = 320,
  showFloorLine = true,
  floorLineY = 855,
  showFloorRing = false,
  floorRingWidth = 1120,
  floorRingHeight = 74,
  dimmed = false,
}) => {
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const ringW = isPortrait ? Math.min(floorRingWidth, width * 0.86) : floorRingWidth;
  const spotW = isPortrait ? width * 1.15 : spotlightWidth;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PSYCH_COLORS.bg,
        overflow: 'hidden',
      }}
    >
      {/* Subtle ambient depth gradient */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(255,255,255,0.025) 0%, rgba(11,11,14,0) 62%)',
        }}
      />

      {/* Soft radial floor spotlight to ground characters */}
      <div
        style={{
          position: 'absolute',
          left: spotlightX,
          top: spotlightY,
          width: spotW,
          height: spotlightHeight,
          transform: 'translate(-50%, -50%)',
          background: `radial-gradient(ellipse at center, ${
            dimmed ? 'rgba(255,255,255,0.03)' : PSYCH_COLORS.floorSpotlight
          } 0%, rgba(255,255,255,0.018) 45%, rgba(11,11,14,0) 75%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Optional thin horizontal stage floor line */}
      {showFloorLine && (
        <div
          style={{
            position: 'absolute',
            left: '6%',
            right: '6%',
            top: isPortrait ? height * 0.78 : floorLineY,
            height: 1.5,
            background:
              'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.12) 20%, rgba(255,255,255,0.16) 50%, rgba(255,255,255,0.12) 80%, rgba(255,255,255,0) 100%)',
          }}
        />
      )}

      {/* Optional elliptical floor spotlight ring (as seen under couch/stage) */}
      {showFloorRing && (
        <svg
          width={ringW + 40}
          height={floorRingHeight + 30}
          viewBox={`0 0 ${ringW + 40} ${floorRingHeight + 30}`}
          style={{
            position: 'absolute',
            left: spotlightX,
            top: isPortrait ? height * 0.78 : floorLineY + 6,
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
          }}
        >
          <ellipse
            cx={(ringW + 40) / 2}
            cy={(floorRingHeight + 30) / 2}
            rx={ringW / 2}
            ry={floorRingHeight / 2}
            fill="none"
            stroke={dimmed ? 'rgba(255,255,255,0.07)' : PSYCH_COLORS.floorRing}
            strokeWidth={1.5}
          />
        </svg>
      )}

      {/* Outer dark cinematic vignette */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 48%, ${PSYCH_COLORS.vignetteEdge} 100%)`,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
