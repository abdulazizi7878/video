import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  PSYCH_COLORS,
  PSYCH_FILTERS,
  PSYCH_FONTS,
  PSYCH_SPRINGS,
} from '../styles/psychTheme';

/**
 * Pill-shaped dark speech bubble with crisp 2px border, tapered SVG pointer tail,
 * and snappy spring entrance anchored at the tail origin.
 *
 * Variants:
 * - "external" (default): crisp bright white border for spoken dialogue
 * - "thought" / "amber": warm amber border for vulnerable unspoken thoughts
 * - "ghost": muted dashed border for lingering memory voices
 */
export const SpeechBubble = ({
  text,
  variant = 'external', // "external" | "thought" | "amber" | "ghost"
  x = 960,
  y = 400,
  tailDirection = 'bottom-left', // "bottom-left" | "bottom-right" | "bottom-center" | "left" | "right"
  delay = 0,
  fadeOutStart = null,
  fadeOutDuration = 12,
  scale = 1,
  fontSize = 32,
  maxWidth = 440,
  paddingX = 28,
  paddingY = 14,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - delay;
  if (localFrame < 0) return null;

  const pop = spring({
    frame: localFrame,
    fps,
    config: PSYCH_SPRINGS.bubble,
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

  if (fadeOut <= 0.01) return null;

  const isAmber = variant === 'thought' || variant === 'amber';
  const isGhost = variant === 'ghost';

  const borderColor = isAmber
    ? PSYCH_COLORS.amber
    : isGhost
      ? PSYCH_COLORS.secondary
      : PSYCH_COLORS.bubbleBorderExternal;

  const textColor = isAmber
    ? PSYCH_COLORS.amber
    : isGhost
      ? '#B4B4BE'
      : PSYCH_COLORS.protagonist;

  const glowFilter = isAmber
    ? PSYCH_FILTERS.amberBubbleGlow
    : PSYCH_FILTERS.whiteBubbleGlow;

  // Estimate pill dimensions cleanly based on text length and fontSize
  const charWidth = fontSize * 0.48;
  const rawTextWidth = text.length * charWidth;
  const bubbleWidth = Math.max(
    112,
    Math.min(maxWidth, rawTextWidth + paddingX * 2)
  );
  const approxLines = Math.max(
    1,
    Math.ceil(rawTextWidth / Math.max(80, bubbleWidth - paddingX * 2))
  );
  const lineHeight = fontSize * 1.12;
  const bubbleHeight = Math.max(
    54,
    approxLines * lineHeight + paddingY * 2
  );
  const rx = Math.min(28, bubbleHeight / 2);

  // Tail geometry & transformOrigin anchored near tail tip
  const tailLen = 54;
  let svgPadLeft = 10;
  let svgPadRight = 10;
  let svgPadTop = 10;
  let svgPadBottom = 64;
  let tailTipX = bubbleWidth * 0.3;
  let tailTipY = bubbleHeight + tailLen;
  let tailBase1 = { x: bubbleWidth * 0.28, y: bubbleHeight - 1 };
  let tailBase2 = { x: bubbleWidth * 0.36, y: bubbleHeight - 1 };

  if (tailDirection === 'bottom-right') {
    tailTipX = bubbleWidth * 0.72;
    tailTipY = bubbleHeight + tailLen;
    tailBase1 = { x: bubbleWidth * 0.64, y: bubbleHeight - 1 };
    tailBase2 = { x: bubbleWidth * 0.73, y: bubbleHeight - 1 };
  } else if (tailDirection === 'bottom-center') {
    tailTipX = bubbleWidth * 0.5;
    tailTipY = bubbleHeight + tailLen;
    tailBase1 = { x: bubbleWidth * 0.45, y: bubbleHeight - 1 };
    tailBase2 = { x: bubbleWidth * 0.55, y: bubbleHeight - 1 };
  } else if (tailDirection === 'left') {
    svgPadLeft = 72;
    svgPadBottom = 14;
    tailTipX = -62;
    tailTipY = bubbleHeight * 0.52;
    tailBase1 = { x: 1, y: bubbleHeight * 0.38 };
    tailBase2 = { x: 1, y: bubbleHeight * 0.62 };
  } else if (tailDirection === 'right') {
    svgPadRight = 72;
    svgPadBottom = 14;
    tailTipX = bubbleWidth + 62;
    tailTipY = bubbleHeight * 0.52;
    tailBase1 = { x: bubbleWidth - 1, y: bubbleHeight * 0.38 };
    tailBase2 = { x: bubbleWidth - 1, y: bubbleHeight * 0.62 };
  }

  const totalW = bubbleWidth + svgPadLeft + svgPadRight;
  const totalH = bubbleHeight + svgPadTop + svgPadBottom;
  const bx = svgPadLeft;
  const by = svgPadTop;

  const originX = bx + tailTipX;
  const originY = by + tailTipY;

  const animatedScale = scale * interpolate(pop, [0, 1], [0.2, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: totalW,
        height: totalH,
        transform: `translate(-50%, -50%) scale(${animatedScale})`,
        transformOrigin: `${originX}px ${originY}px`,
        opacity: Math.min(1, pop * 1.4) * fadeOut,
        pointerEvents: 'none',
      }}
    >
      <svg
        width={totalW}
        height={totalH}
        viewBox={`0 0 ${totalW} ${totalH}`}
        style={{ overflow: 'visible', filter: glowFilter }}
      >
        {/* Pill body */}
        <rect
          x={bx}
          y={by}
          width={bubbleWidth}
          height={bubbleHeight}
          rx={rx}
          ry={rx}
          fill={PSYCH_COLORS.bubbleBg}
          stroke={borderColor}
          strokeWidth={2.2}
          strokeDasharray={isGhost ? '6 5' : undefined}
        />

        {/* Tapered pointer tail */}
        <polygon
          points={`${bx + tailBase1.x},${by + tailBase1.y} ${bx + tailTipX},${by + tailTipY} ${bx + tailBase2.x},${by + tailBase2.y}`}
          fill={PSYCH_COLORS.bubbleBg}
        />
        <polyline
          points={`${bx + tailBase1.x},${by + tailBase1.y} ${bx + tailTipX},${by + tailTipY} ${bx + tailBase2.x},${by + tailBase2.y}`}
          fill="none"
          stroke={borderColor}
          strokeWidth={2.2}
          strokeLinejoin="round"
          strokeDasharray={isGhost ? '6 5' : undefined}
        />
        {/* Cleanly mask the inner seam between pill and tail */}
        <line
          x1={bx + tailBase1.x + (tailDirection === 'left' || tailDirection === 'right' ? 0 : 1)}
          y1={by + tailBase1.y + (tailDirection === 'left' || tailDirection === 'right' ? 1 : 0)}
          x2={bx + tailBase2.x - (tailDirection === 'left' || tailDirection === 'right' ? 0 : 1)}
          y2={by + tailBase2.y - (tailDirection === 'left' || tailDirection === 'right' ? 1 : 0)}
          stroke={PSYCH_COLORS.bubbleBg}
          strokeWidth={4}
        />
      </svg>

      {/* Uppercase condensed text inside bubble */}
      <div
        style={{
          position: 'absolute',
          left: bx,
          top: by,
          width: bubbleWidth,
          height: bubbleHeight,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: `${paddingY}px ${paddingX}px`,
          boxSizing: 'border-box',
          fontFamily: PSYCH_FONTS.display,
          fontSize,
          lineHeight: 1.08,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          color: textColor,
        }}
      >
        {text}
      </div>
    </div>
  );
};
