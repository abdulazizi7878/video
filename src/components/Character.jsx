import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PSYCH_COLORS, PSYCH_FILTERS, PSYCH_SPRINGS } from '../styles/psychTheme';

/**
 * Minimalist glowing silhouette character component.
 * Anchored at bottom-center (x, y) so placement on floors, couches, stairs, and chairs is consistent.
 */
export const Character = ({
  variant = 'protagonist', // "protagonist" | "secondary" | "ghost-dashed" | "amber-outline"
  mood = 'neutral', // "neutral" | "sad" | "closed-off" | "smiling" | "squinting" | "talking"
  pose = 'standing', // "standing" | "sitting" | "hugging-self" | "pointing" | "holding-phone" | "open-arms"
  accessory = 'none', // "none" | "glasses" | "hair-bun"
  scale = 1,
  x = 0,
  y = 0,
  pointDirection = 'left',
  blinkOffset = 0,
  opacity = 1,
  showLegs = 'auto', // "auto" | "none" | "standing" | "dangling" | "feet"
  enterDelay = 0,
  animateEntrance = false,
  tiltDeg = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entranceProgress = animateEntrance
    ? spring({
        frame: Math.max(0, frame - enterDelay),
        fps,
        config: PSYCH_SPRINGS.smooth,
      })
    : 1;

  // Subtle idle breathing & bobbing
  const breathPhase = frame * 0.065 + blinkOffset * 0.37;
  const torsoBreathY = 1 + 0.014 * Math.sin(breathPhase);
  const headBobY = -1.4 * Math.sin(breathPhase);

  // Periodic natural eye blink every ~130 frames
  const blinkMod = (frame + blinkOffset * 29) % 130;
  const eyeScaleY =
    blinkMod < 7
      ? interpolate(blinkMod, [0, 3, 6], [1, 0.1, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;

  // Gesture subtle sway
  const gestureBob = Math.sin(frame * 0.1 + blinkOffset) * 2.5;

  // Resolve variant styling
  const isGhost = variant === 'ghost-dashed';
  const isAmber = variant === 'amber-outline';
  const isProtagonist = variant === 'protagonist';

  const fill = isGhost
    ? 'rgba(11, 11, 14, 0.25)'
    : isAmber
      ? 'rgba(11, 11, 14, 0.35)'
      : isProtagonist
        ? PSYCH_COLORS.protagonist
        : PSYCH_COLORS.secondary;

  const stroke = isGhost
    ? PSYCH_COLORS.secondary
    : isAmber
      ? PSYCH_COLORS.amber
      : 'none';

  const strokeWidth = isGhost || isAmber ? 3.2 : 0;
  const strokeDasharray = isGhost ? '10 8' : undefined;

  const filter = isAmber
    ? PSYCH_FILTERS.amberGlow
    : isProtagonist
      ? PSYCH_FILTERS.protagonistGlow
      : PSYCH_FILTERS.secondaryGlow;

  const detailColor = isProtagonist ? PSYCH_COLORS.faceDetail : '#14141A';
  const hugFoldColor = isProtagonist ? '#565660' : '#4E4E58';

  const showFace = !isGhost && !isAmber;

  // Determine leg style
  const resolvedLegs =
    showLegs !== 'auto'
      ? showLegs
      : pose === 'sitting' || pose === 'hugging-self' || pose === 'holding-phone'
        ? 'dangling'
        : 'standing';

  const pointSign = pointDirection === 'right' ? 1 : -1;

  const renderLegs = () => {
    if (resolvedLegs === 'none') return null;

    if (resolvedLegs === 'feet') {
      // Little pill feet peeking out under a couch cushion
      return (
        <g>
          <rect
            x={-20}
            y={-18}
            width={12}
            height={20}
            rx={6}
            fill={isAmber ? PSYCH_COLORS.amber : fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={strokeDasharray}
          />
          <rect
            x={8}
            y={-18}
            width={12}
            height={20}
            rx={6}
            fill={isAmber ? PSYCH_COLORS.amber : fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={strokeDasharray}
          />
        </g>
      );
    }

    if (resolvedLegs === 'dangling') {
      return (
        <g>
          <path
            d="M -18 -34 Q -20 -12 -16 4"
            fill="none"
            stroke={isAmber ? PSYCH_COLORS.amber : isGhost ? stroke : fill}
            strokeWidth={11}
            strokeLinecap="round"
            strokeDasharray={isGhost ? '8 6' : undefined}
          />
          <path
            d="M 16 -34 Q 18 -12 20 4"
            fill="none"
            stroke={isAmber ? PSYCH_COLORS.amber : isGhost ? stroke : fill}
            strokeWidth={11}
            strokeLinecap="round"
            strokeDasharray={isGhost ? '8 6' : undefined}
          />
        </g>
      );
    }

    // Standard standing legs
    return (
      <g>
        <rect
          x={-20}
          y={-38}
          width={12}
          height={42}
          rx={6}
          fill={isAmber ? PSYCH_COLORS.amber : isGhost ? 'none' : fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeDasharray={strokeDasharray}
        />
        <rect
          x={8}
          y={-38}
          width={12}
          height={42}
          rx={6}
          fill={isAmber ? PSYCH_COLORS.amber : isGhost ? 'none' : fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeDasharray={strokeDasharray}
        />
      </g>
    );
  };

  const renderFace = () => {
    if (!showFace) return null;

    const mouthTalkRy = 2.2 + 2.4 * Math.abs(Math.sin(frame * 0.42 + blinkOffset));

    return (
      <g>
        {/* Eyes */}
        {mood === 'closed-off' ? (
          <>
            <line
              x1={-16}
              y1={-176}
              x2={-7}
              y2={-176}
              stroke={detailColor}
              strokeWidth={2.6}
              strokeLinecap="round"
            />
            <line
              x1={7}
              y1={-176}
              x2={16}
              y2={-176}
              stroke={detailColor}
              strokeWidth={2.6}
              strokeLinecap="round"
            />
          </>
        ) : mood === 'squinting' ? (
          <>
            <path
              d="M -17 -178 L -8 -175 L -17 -172"
              fill="none"
              stroke={detailColor}
              strokeWidth={2.4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 17 -178 L 8 -175 L 17 -172"
              fill="none"
              stroke={detailColor}
              strokeWidth={2.4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        ) : (
          <g
            style={{
              transformOrigin: '0px -176px',
              transform: `scaleY(${eyeScaleY})`,
            }}
          >
            <circle cx={-11.5} cy={-176} r={3.9} fill={detailColor} />
            <circle cx={11.5} cy={-176} r={3.9} fill={detailColor} />
          </g>
        )}

        {/* Worried / expressive eyebrows for sad mood */}
        {mood === 'sad' && (
          <>
            <line
              x1={-19}
              y1={-185}
              x2={-8}
              y2={-189}
              stroke={detailColor}
              strokeWidth={2.4}
              strokeLinecap="round"
            />
            <line
              x1={8}
              y1={-189}
              x2={19}
              y2={-185}
              stroke={detailColor}
              strokeWidth={2.4}
              strokeLinecap="round"
            />
          </>
        )}

        {/* Mouth */}
        {mood === 'smiling' && (
          <path
            d="M -9 -165 Q 0 -156 9 -165"
            fill="none"
            stroke={detailColor}
            strokeWidth={2.8}
            strokeLinecap="round"
          />
        )}
        {mood === 'sad' && (
          <path
            d="M -7 -160 Q 0 -165 7 -160"
            fill="none"
            stroke={detailColor}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
        )}
        {mood === 'neutral' && (
          <line
            x1={-6}
            y1={-162}
            x2={6}
            y2={-162}
            stroke={detailColor}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
        )}
        {mood === 'talking' && (
          <ellipse
            cx={0}
            cy={-162}
            rx={6.2}
            ry={mouthTalkRy}
            fill={detailColor}
          />
        )}

        {/* Glasses accessory */}
        {accessory === 'glasses' && (
          <g>
            <circle
              cx={-11.5}
              cy={-176}
              r={8.6}
              fill="none"
              stroke={detailColor}
              strokeWidth={2.3}
            />
            <circle
              cx={11.5}
              cy={-176}
              r={8.6}
              fill="none"
              stroke={detailColor}
              strokeWidth={2.3}
            />
            <line
              x1={-2.9}
              y1={-176}
              x2={2.9}
              y2={-176}
              stroke={detailColor}
              strokeWidth={2.3}
            />
          </g>
        )}
      </g>
    );
  };

  const renderPoseLimbs = () => {
    if (pose === 'open-arms') {
      return (
        <g>
          <path
            d={`M -44 -92 Q -68 ${-110 + gestureBob} -76 ${-134 + gestureBob}`}
            fill="none"
            stroke={isAmber ? PSYCH_COLORS.amber : fill}
            strokeWidth={13}
            strokeLinecap="round"
          />
          <circle
            cx={-76}
            cy={-136 + gestureBob}
            r={8}
            fill={isAmber ? PSYCH_COLORS.amber : fill}
          />
          <path
            d={`M 44 -92 Q 68 ${-110 - gestureBob} 76 ${-134 - gestureBob}`}
            fill="none"
            stroke={isAmber ? PSYCH_COLORS.amber : fill}
            strokeWidth={13}
            strokeLinecap="round"
          />
          <circle
            cx={76}
            cy={-136 - gestureBob}
            r={8}
            fill={isAmber ? PSYCH_COLORS.amber : fill}
          />
        </g>
      );
    }

    if (pose === 'hugging-self') {
      return (
        <g>
          {/* Inner-torso shadow patch so crossed arms read cleanly */}
          <path
            d="M -32 -106 C -14 -92, 14 -92, 32 -106 L 34 -52 C 14 -46, -14 -46, -34 -52 Z"
            fill={hugFoldColor}
            opacity={0.85}
          />
          {/* Left arm wrapping across upper chest */}
          <path
            d="M -42 -98 C -30 -82, -6 -76, 20 -79"
            fill="none"
            stroke={fill}
            strokeWidth={12}
            strokeLinecap="round"
          />
          <circle cx={21} cy={-79} r={7} fill={fill} />
          {/* Subtle separation line between crossed arms */}
          <path
            d="M -18 -69 C -4 -73, 8 -74, 22 -72"
            fill="none"
            stroke={hugFoldColor}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
          {/* Right arm wrapping across lower chest */}
          <path
            d="M 42 -94 C 30 -72, 6 -63, -20 -66"
            fill="none"
            stroke={fill}
            strokeWidth={12}
            strokeLinecap="round"
          />
          <circle cx={-21} cy={-66} r={7} fill={fill} />
        </g>
      );
    }

    if (pose === 'pointing') {
      return (
        <g>
          <path
            d={`M ${40 * pointSign} -96 Q ${74 * pointSign} ${-98 + gestureBob * 0.5} ${108 * pointSign} ${-94 + gestureBob * 0.5}`}
            fill="none"
            stroke={isAmber ? PSYCH_COLORS.amber : fill}
            strokeWidth={13}
            strokeLinecap="round"
          />
          <circle
            cx={112 * pointSign}
            cy={-94 + gestureBob * 0.5}
            r={8}
            fill={isAmber ? PSYCH_COLORS.amber : fill}
          />
        </g>
      );
    }

    if (pose === 'holding-phone') {
      return (
        <g>
          {/* Phone body with subtle glowing screen */}
          <g transform="translate(56, -108) rotate(-14)">
            <rect
              x={-8}
              y={-34}
              width={14}
              height={54}
              rx={4}
              fill="#191920"
              stroke={PSYCH_COLORS.protagonist}
              strokeWidth={2.5}
            />
            <rect
              x={-5}
              y={-28}
              width={8}
              height={40}
              rx={2}
              fill="rgba(255,255,255,0.2)"
            />
          </g>
          {/* Arm reaching to hold phone */}
          <path
            d="M 38 -84 Q 48 -78 55 -88"
            fill="none"
            stroke={fill}
            strokeWidth={12}
            strokeLinecap="round"
          />
          <circle cx={56} cy={-89} r={7.5} fill={fill} />
        </g>
      );
    }

    return null;
  };

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: 0,
        height: 0,
        opacity: opacity * entranceProgress,
        scale: `${scale * interpolate(entranceProgress, [0, 1], [0.92, 1])}`,
        transform: tiltDeg !== 0 ? `rotate(${tiltDeg}deg)` : undefined,
        pointerEvents: 'none',
      }}
    >
      <svg
        width={260}
        height={300}
        viewBox="-130 -260 260 280"
        style={{
          overflow: 'visible',
          transform: 'translate(-130px, -260px)',
          filter,
        }}
      >
        {/* Legs */}
        {renderLegs()}

        {/* Bell / Rounded-Trapezoid Torso with subtle breathing */}
        <g
          style={{
            transformOrigin: '0px -32px',
            transform: `scaleY(${torsoBreathY})`,
          }}
        >
          <path
            d="M -47 -36 L -47 -80 C -47 -116, -27 -136, 0 -136 C 27 -136, 47 -116, 47 -80 L 47 -36 Q 47 -30, 41 -30 L -41 -30 Q -47 -30, -47 -36 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={strokeDasharray}
          />
          {renderPoseLimbs()}
        </g>

        {/* Floating Circular Head + Optional Hair Bun */}
        <g style={{ transform: `translateY(${headBobY}px)` }}>
          {accessory === 'hair-bun' && (
            <circle
              cx={0}
              cy={-216}
              r={13.5}
              fill={fill}
              stroke={stroke}
              strokeWidth={strokeWidth}
              strokeDasharray={strokeDasharray}
            />
          )}
          <circle
            cx={0}
            cy={-176}
            r={34}
            fill={fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={strokeDasharray}
          />
          {renderFace()}
        </g>
      </svg>
    </div>
  );
};
