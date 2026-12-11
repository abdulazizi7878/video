import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PSYCH_COLORS, PSYCH_FONTS, PSYCH_SPRINGS } from '../styles/psychTheme';

/**
 * Centered bold condensed uppercase caption header near the top of the frame.
 * Emphasized words glow brighter in pure white with soft bloom.
 */
export const CaptionHeader = ({
  text,
  highlightWords = [],
  delay = 0,
  fadeOutStart = null,
  fadeOutDuration = 12,
  top = '6%',
  fontSize,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const localFrame = frame - delay;
  if (localFrame < 0) return null;

  const isPortrait = height > width;
  const resolvedFontSize = fontSize ?? (isPortrait ? 68 : 84);

  const entrance = spring({
    frame: localFrame,
    fps,
    config: PSYCH_SPRINGS.smooth,
  });

  const fadeOut =
    fadeOutStart !== null
      ? interpolate(
          frame,
          [fadeOutStart, fadeOutStart + fadeOutDuration],
          [1, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        )
      : 1;

  const opacity = Math.min(1, entrance * 1.4) * fadeOut;
  if (opacity <= 0.01) return null;

  const translateY = interpolate(entrance, [0, 1], [14, 0]);
  const highlightSet = new Set(
    highlightWords.map((w) => w.toUpperCase().trim())
  );
  const words = text.split(' ');

  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: '6%',
        right: '6%',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '0.26em',
        fontFamily: PSYCH_FONTS.display,
        fontSize: resolvedFontSize,
        lineHeight: 1.02,
        letterSpacing: '0.03em',
        textTransform: 'uppercase',
        textAlign: 'center',
        opacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: 'none',
        zIndex: 40,
      }}
    >
      {words.map((word, idx) => {
        const cleanWord = word.replace(/[^A-Z0-9'-]/gi, '').toUpperCase();
        const isHighlighted = highlightSet.has(cleanWord);
        return (
          <span
            key={`${word}-${idx}`}
            style={{
              color: isHighlighted
                ? PSYCH_COLORS.captionHighlight
                : PSYCH_COLORS.captionText,
              textShadow: isHighlighted
                ? `0 0 18px ${PSYCH_COLORS.captionHighlightGlow}, 0 0 38px rgba(255,255,255,0.28)`
                : `0 0 14px ${PSYCH_COLORS.captionGlow}`,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
