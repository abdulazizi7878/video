import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  PSYCH_COLORS,
  PSYCH_FILTERS,
  PSYCH_FONTS,
  PSYCH_SPRINGS,
} from '../styles/psychTheme';

/**
 * Minimalist two-pane night window with crescent moon and softly twinkling stars.
 */
export const NightWindow = ({
  x = 120,
  y = 220,
  width = 230,
  height = 250,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const twinkle1 = 0.45 + 0.5 * Math.sin(frame * 0.08);
  const twinkle2 = 0.45 + 0.5 * Math.sin(frame * 0.08 + 2.1);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 230 250"
      style={{
        position: 'absolute',
        left: x,
        top: y,
        opacity,
        pointerEvents: 'none',
      }}
    >
      <rect
        x={2}
        y={2}
        width={226}
        height={246}
        fill={PSYCH_COLORS.propFill}
        stroke={PSYCH_COLORS.propStroke}
        strokeWidth={2}
      />
      {/* Center mullion */}
      <line
        x1={115}
        y1={2}
        x2={115}
        y2={248}
        stroke={PSYCH_COLORS.propStroke}
        strokeWidth={1.8}
      />
      {/* Crescent moon in right pane */}
      <defs>
        <mask id="crescent-moon-mask">
          <rect width={230} height={250} fill="black" />
          <circle cx={174} cy={62} r={19} fill="white" />
          <circle cx={183} cy={57} r={16} fill="black" />
        </mask>
      </defs>
      <circle
        cx={174}
        cy={62}
        r={19}
        fill="rgba(255,255,255,0.78)"
        mask="url(#crescent-moon-mask)"
      />
      {/* Subtle twinkling stars */}
      <circle cx={52} cy={62} r={2.2} fill="#FFFFFF" opacity={twinkle1} />
      <circle cx={88} cy={175} r={1.8} fill="#FFFFFF" opacity={twinkle2} />
      <circle cx={152} cy={135} r={2} fill="#FFFFFF" opacity={twinkle1} />
      <circle cx={196} cy={195} r={1.7} fill="#FFFFFF" opacity={twinkle2} />
    </svg>
  );
};

/**
 * Slender minimalist floor lamp with trapezoidal shade and ambient radial glow.
 */
export const FloorLamp = ({
  x = 1660,
  y = 290,
  height = 555,
  opacity = 1,
  glowIntensity = 1,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: 160,
        height,
        transform: 'translateX(-50%)',
        opacity,
        pointerEvents: 'none',
      }}
    >
      {/* Ambient lamp glow */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 56,
          width: 280,
          height: 240,
          transform: 'translate(-50%, -40%)',
          background: `radial-gradient(circle, rgba(255,255,255,${0.09 * glowIntensity}) 0%, rgba(11,11,14,0) 70%)`,
        }}
      />
      <svg
        width={160}
        height={height}
        viewBox={`0 0 160 ${height}`}
        style={{ overflow: 'visible', filter: PSYCH_FILTERS.lampGlow }}
      >
        {/* Pole */}
        <line
          x1={80}
          y1={64}
          x2={80}
          y2={height - 4}
          stroke={PSYCH_COLORS.propStrokeStrong}
          strokeWidth={2.2}
        />
        {/* Base */}
        <line
          x1={52}
          y1={height - 4}
          x2={108}
          y2={height - 4}
          stroke={PSYCH_COLORS.propStroke}
          strokeWidth={2}
          strokeLinecap="round"
        />
        {/* Trapezoidal shade */}
        <polygon
          points="50,4 110,4 134,68 26,68"
          fill="#1B1B22"
          stroke={PSYCH_COLORS.propStrokeStrong}
          strokeWidth={2}
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

/**
 * Wide 4-seat minimalist sofa with dark semi-transparent fill and thin vector lines.
 */
export const Couch = ({
  x = 960,
  y = 835,
  width = 1140,
  height = 290,
  opacity = 1,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 1140 290"
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: 'translate(-50%, -100%)',
        opacity,
        pointerEvents: 'none',
      }}
    >
      {/* Backrest frame */}
      <rect
        x={44}
        y={8}
        width={1052}
        height={196}
        rx={26}
        fill={PSYCH_COLORS.propFill}
        stroke={PSYCH_COLORS.propStroke}
        strokeWidth={2}
      />
      {/* Cushion vertical seam dividers */}
      <line x1={307} y1={14} x2={307} y2={182} stroke="rgba(255,255,255,0.12)" strokeWidth={1.5} />
      <line x1={570} y1={14} x2={570} y2={182} stroke="rgba(255,255,255,0.12)" strokeWidth={1.5} />
      <line x1={833} y1={14} x2={833} y2={182} stroke="rgba(255,255,255,0.12)" strokeWidth={1.5} />

      {/* Left armrest */}
      <rect
        x={8}
        y={82}
        width={68}
        height={162}
        rx={20}
        fill="#16161C"
        stroke={PSYCH_COLORS.propStroke}
        strokeWidth={2}
      />
      {/* Right armrest */}
      <rect
        x={1064}
        y={82}
        width={68}
        height={162}
        rx={20}
        fill="#16161C"
        stroke={PSYCH_COLORS.propStroke}
        strokeWidth={2}
      />

      {/* Seat cushion & lower rail */}
      <rect
        x={56}
        y={178}
        width={1028}
        height={48}
        rx={8}
        fill="#17171E"
        stroke={PSYCH_COLORS.propStroke}
        strokeWidth={2}
      />
      <rect
        x={40}
        y={224}
        width={1060}
        height={22}
        rx={5}
        fill="#121216"
        stroke={PSYCH_COLORS.propStroke}
        strokeWidth={1.8}
      />

      {/* Couch legs */}
      <line x1={74} y1={246} x2={74} y2={284} stroke={PSYCH_COLORS.propStroke} strokeWidth={5} strokeLinecap="round" />
      <line x1={1066} y1={246} x2={1066} y2={284} stroke={PSYCH_COLORS.propStroke} strokeWidth={5} strokeLinecap="round" />
    </svg>
  );
};

/**
 * Convenience Living Room set combining NightWindow, Couch, and FloorLamp.
 */
export const LivingRoomSet = ({ dimmed = false }) => {
  const opacity = dimmed ? 0.35 : 1;
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <NightWindow x={125} y={230} opacity={opacity} />
      <FloorLamp x={1700} y={295} height={545} opacity={opacity} glowIntensity={dimmed ? 0.2 : 1} />
      <Couch x={925} y={845} opacity={opacity} />
    </div>
  );
};

/**
 * Front-view minimalist car interior at night with steering wheel, two dark seatbacks,
 * glowing headlights, and subtle night road motion.
 */
export const CarInterior = ({ x = 960, y = 845, width = 1080, height = 560 }) => {
  const frame = useCurrentFrame();
  // Subtle road-line pulse and engine vibration
  const roadDrift = (frame * 6) % 120;
  const subtleRideY = Math.sin(frame * 0.25) * 1.4;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y + subtleRideY,
        width,
        height,
        transform: 'translate(-50%, -100%)',
        pointerEvents: 'none',
      }}
    >
      <svg width={width} height={height} viewBox="0 0 1080 560" style={{ overflow: 'visible' }}>
        {/* Distant passing streetlight */}
        <circle
          cx={-180}
          cy={230}
          r={6}
          fill="rgba(255,255,255,0.45)"
          style={{ filter: 'drop-shadow(0 0 14px rgba(255,255,255,0.4))' }}
        />
        <line x1={-180} y1={236} x2={-180} y2={495} stroke="rgba(255,255,255,0.22)" strokeWidth={2} />

        {/* Car roof & pillars */}
        <path
          d="M 160 40 Q 540 16 920 40 L 1000 280 L 80 280 Z"
          fill="#0F0F13"
          stroke={PSYCH_COLORS.propStrokeStrong}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />

        {/* Windshield opening */}
        <polygon
          points="200,82 880,82 945,274 135,274"
          fill="#0B0B0E"
          stroke={PSYCH_COLORS.propStroke}
          strokeWidth={1.8}
        />

        {/* Side mirrors */}
        <rect
          x={52}
          y={202}
          width={58}
          height={34}
          rx={10}
          fill={PSYCH_COLORS.propFill}
          stroke={PSYCH_COLORS.propStroke}
          strokeWidth={1.8}
        />
        <rect
          x={970}
          y={202}
          width={58}
          height={34}
          rx={10}
          fill={PSYCH_COLORS.propFill}
          stroke={PSYCH_COLORS.propStroke}
          strokeWidth={1.8}
        />

        {/* Seatbacks */}
        <rect
          x={210}
          y={118}
          width={230}
          height={186}
          rx={18}
          fill="#17171D"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth={1.5}
        />
        <rect
          x={640}
          y={118}
          width={230}
          height={186}
          rx={18}
          fill="#17171D"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth={1.5}
        />

        {/* Lower hood / bumper */}
        <rect
          x={60}
          y={310}
          width={960}
          height={145}
          rx={18}
          fill="#14141A"
          stroke={PSYCH_COLORS.propStrokeStrong}
          strokeWidth={2.2}
        />
        {/* Dashboard shelf */}
        <rect
          x={95}
          y={274}
          width={890}
          height={36}
          rx={6}
          fill="#191921"
          stroke={PSYCH_COLORS.propStroke}
          strokeWidth={1.8}
        />
        {/* Grille */}
        <rect
          x={435}
          y={374}
          width={210}
          height={44}
          rx={8}
          fill="#0D0D11"
          stroke={PSYCH_COLORS.propStroke}
          strokeWidth={1.8}
        />

        {/* Glowing headlights */}
        <ellipse
          cx={182}
          cy={378}
          rx={56}
          ry={24}
          fill="#ECECF0"
          style={{ filter: 'drop-shadow(0 0 18px rgba(255,255,255,0.55))' }}
        />
        <ellipse
          cx={898}
          cy={378}
          rx={56}
          ry={24}
          fill="#ECECF0"
          style={{ filter: 'drop-shadow(0 0 18px rgba(255,255,255,0.55))' }}
        />

        {/* Center dashed road line underneath */}
        <line
          x1={540}
          y1={468 + roadDrift * 0.15}
          x2={540}
          y2={550}
          stroke="rgba(255,255,255,0.28)"
          strokeWidth={4}
          strokeDasharray="24 18"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

/**
 * Steering wheel overlay rendered in front of the driver silhouette.
 */
export const SteeringWheel = ({ x = 635, y = 555 }) => (
  <svg
    width={140}
    height={76}
    viewBox="0 0 140 76"
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: 'translate(-50%, -50%)',
      pointerEvents: 'none',
    }}
  >
    <ellipse
      cx={70}
      cy={38}
      rx={60}
      ry={24}
      fill="none"
      stroke="rgba(255,255,255,0.68)"
      strokeWidth={4}
    />
    <line x1={18} y1={38} x2={122} y2={38} stroke="rgba(255,255,255,0.45)" strokeWidth={3} />
    <line x1={70} y1={38} x2={70} y2={62} stroke="rgba(255,255,255,0.45)" strokeWidth={3} />
  </svg>
);

/**
 * Tall minimalist architectural doorframe with height markings on the right jamb.
 */
export const Doorframe = ({ x = 620, y = 845, width = 230, height = 560 }) => {
  return (
    <svg
      width={width + 70}
      height={height}
      viewBox={`0 0 ${width + 70} ${height}`}
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: 'translateY(-100%)',
        overflow: 'visible',
        pointerEvents: 'none',
      }}
    >
      {/* Door opening */}
      <rect
        x={12}
        y={16}
        width={width - 24}
        height={height - 16}
        fill="#08080A"
        stroke={PSYCH_COLORS.propStroke}
        strokeWidth={2}
      />
      {/* Outer trim */}
      <rect
        x={2}
        y={2}
        width={width - 4}
        height={height - 2}
        fill="none"
        stroke={PSYCH_COLORS.propStrokeStrong}
        strokeWidth={2}
      />
      {/* Height tick marks on right side */}
      {[160, 210, 260, 310].map((tickY, idx) => (
        <g key={tickY}>
          <line
            x1={width - 2}
            y1={tickY}
            x2={width + 24}
            y2={tickY}
            stroke={PSYCH_COLORS.propStroke}
            strokeWidth={1.8}
          />
          {idx === 0 && (
            <text
              x={width + 32}
              y={tickY + 6}
              fill="rgba(255,255,255,0.65)"
              fontFamily={PSYCH_FONTS.body}
              fontSize={20}
              fontWeight={600}
            >
              21
            </text>
          )}
        </g>
      ))}
    </svg>
  );
};

/**
 * Minimalist descending staircase with diagonal handrail & balusters.
 */
export const Staircase = ({ x = 80, y = 850, width = 1660, height = 350 }) => {
  const steps = 6;
  const landingW = 470;
  const stepW = (width - landingW - 120) / steps;
  const stepH = 38;

  // Build step polyline points
  let pathD = `M 0 ${height} L 0 40 L ${landingW} 40`;
  for (let i = 0; i < steps; i++) {
    const sx = landingW + i * stepW;
    const sy = 40 + i * stepH;
    pathD += ` L ${sx + stepW} ${sy} L ${sx + stepW} ${sy + stepH}`;
  }
  pathD += ` L ${width} ${40 + steps * stepH} L ${width} ${height} Z`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: 'translateY(-100%)',
        overflow: 'visible',
        pointerEvents: 'none',
      }}
    >
      {/* Staircase dark body */}
      <path
        d={pathD}
        fill={PSYCH_COLORS.propFill}
        stroke={PSYCH_COLORS.propStroke}
        strokeWidth={1.8}
      />
      {/* Diagonal handrail */}
      <line
        x1={landingW - 130}
        y1={-120}
        x2={width - 20}
        y2={40 + steps * stepH - 110}
        stroke={PSYCH_COLORS.propStrokeStrong}
        strokeWidth={3}
        strokeLinecap="round"
      />
      {/* Vertical handrail posts */}
      {[0, 1, 2, 3, 4].map((i) => {
        const t = i / 4;
        const px = interpolate(t, [0, 1], [landingW + 40, width - 80]);
        const stepSurfaceY = Math.min(
          40 + steps * stepH,
          40 + Math.floor(Math.max(0, px - landingW) / stepW) * stepH
        );
        return (
          <line
            key={i}
            x1={px}
            y1={interpolate(
              (px - (landingW - 130)) / (width - 20 - (landingW - 130)),
              [0, 1],
              [-120, 40 + steps * stepH - 110]
            )}
            x2={px}
            y2={stepSurfaceY}
            stroke={PSYCH_COLORS.propStroke}
            strokeWidth={2}
          />
        );
      })}
    </svg>
  );
};

/**
 * Floating dark-mode chat UI box with frame-driven typing and deletion.
 */
export const ChatUIBox = ({
  contactName = 'FRIEND',
  message = "hey.. about earlier. that really hurt.",
  x = 1040,
  y = 380,
  width = 680,
  height = 290,
  typingStartFrame = 20,
  typingEndFrame = 105,
  pauseEndFrame = 135,
  deletingEndFrame = 175,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: PSYCH_SPRINGS.smooth,
  });

  // Compute visible characters (type out -> pause -> delete all)
  let charCount = 0;
  if (frame >= typingStartFrame && frame < typingEndFrame) {
    charCount = Math.floor(
      interpolate(frame, [typingStartFrame, typingEndFrame], [0, message.length], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    );
  } else if (frame >= typingEndFrame && frame < pauseEndFrame) {
    charCount = message.length;
  } else if (frame >= pauseEndFrame && frame < deletingEndFrame) {
    charCount = Math.floor(
      interpolate(frame, [pauseEndFrame, deletingEndFrame], [message.length, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    );
  } else if (frame >= deletingEndFrame) {
    charCount = 0;
  }

  const visibleText = message.slice(0, charCount);
  const cursorVisible = Math.floor(frame / 14) % 2 === 0;

  // Finger/cursor hesitation near Send button during pause
  const hoverProgress =
    frame >= typingEndFrame - 6 && frame <= pauseEndFrame + 16
      ? interpolate(
          frame,
          [typingEndFrame - 6, typingEndFrame + 10, pauseEndFrame, pauseEndFrame + 16],
          [0, 1, 1, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        )
      : 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        height,
        transform: `translate(-50%, -50%) scale(${interpolate(pop, [0, 1], [0.88, 1])})`,
        opacity: Math.min(1, pop * 1.4),
        borderRadius: 24,
        backgroundColor: '#0E0E13',
        border: `2.5px solid ${PSYCH_COLORS.protagonist}`,
        boxShadow: '0 0 24px rgba(255,255,255,0.18)',
        padding: '20px 26px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      {/* Top Contact Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          paddingBottom: 12,
          borderBottom: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: '50%',
            backgroundColor: PSYCH_COLORS.secondary,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ width: 8, height: 2, backgroundColor: '#121216', borderRadius: 2 }} />
        </div>
        <span
          style={{
            fontFamily: PSYCH_FONTS.body,
            fontSize: 20,
            fontWeight: 600,
            letterSpacing: '0.16em',
            color: '#E4E4EC',
          }}
        >
          {contactName}
        </span>
      </div>

      {/* Message Input Area + Send Button */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 18, flex: 1 }}>
        <div
          style={{
            flex: 1,
            height: '100%',
            borderRadius: 18,
            backgroundColor: '#16161D',
            border: '1.5px solid rgba(255,255,255,0.18)',
            padding: '18px 22px',
            boxSizing: 'border-box',
            fontFamily: PSYCH_FONTS.body,
            fontSize: 23,
            lineHeight: 1.4,
            color: '#F5F5F7',
            overflow: 'hidden',
          }}
        >
          <span>{visibleText}</span>
          <span
            style={{
              display: 'inline-block',
              width: 2.5,
              height: 24,
              backgroundColor: visibleText.length === 0 && frame >= deletingEndFrame
                ? PSYCH_COLORS.amber
                : '#F5F5F7',
              marginLeft: 3,
              verticalAlign: 'middle',
              opacity: cursorVisible ? 1 : 0,
            }}
          />
        </div>

        {/* Circular Send Button */}
        <div style={{ position: 'relative' }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: '50%',
              border: `2px solid ${
                hoverProgress > 0.4 ? PSYCH_COLORS.protagonist : 'rgba(255,255,255,0.55)'
              }`,
              backgroundColor: hoverProgress > 0.4 ? 'rgba(255,255,255,0.12)' : '#0D0D11',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width={24} height={24} viewBox="0 0 24 24">
              <polygon points="3,4 21,12 3,20 7,12" fill={PSYCH_COLORS.protagonist} />
            </svg>
          </div>

          {/* Hesitating white pill finger hovering below Send */}
          {hoverProgress > 0.01 && (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: 52 + (1 - hoverProgress) * 28,
                width: 30,
                height: 52,
                borderRadius: 16,
                backgroundColor: PSYCH_COLORS.protagonist,
                boxShadow: '0 0 12px rgba(255,255,255,0.45)',
                transform: 'translateX(-50%)',
                opacity: hoverProgress,
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

/**
 * Two minimalist thin-line wireframe chairs with an optional floor lamp between them.
 */
export const TwoChairs = ({
  leftX = 690,
  rightX = 1230,
  y = 845,
  showCenterLamp = true,
}) => {
  const renderChair = (cx, flip = false) => (
    <svg
      width={160}
      height={210}
      viewBox="0 0 160 210"
      style={{
        position: 'absolute',
        left: cx,
        top: y,
        transform: `translate(-50%, -100%) scaleX(${flip ? -1 : 1})`,
        pointerEvents: 'none',
      }}
    >
      {/* Backrest */}
      <path
        d="M 28 16 L 28 122"
        stroke={PSYCH_COLORS.propStrokeStrong}
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      {/* Seat */}
      <line
        x1={26}
        y1={122}
        x2={132}
        y2={122}
        stroke={PSYCH_COLORS.propStrokeStrong}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      {/* Legs */}
      <line x1={32} y1={122} x2={26} y2={208} stroke={PSYCH_COLORS.propStroke} strokeWidth={2} />
      <line x1={126} y1={122} x2={132} y2={208} stroke={PSYCH_COLORS.propStroke} strokeWidth={2} />
    </svg>
  );

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {renderChair(leftX, false)}
      {renderChair(rightX, true)}
      {showCenterLamp && <FloorLamp x={(leftX + rightX) / 2} y={325} height={520} />}
    </div>
  );
};

/**
 * Warm amber highlight ribbon/tag for unspoken emotional labels.
 */
export const AmberRibbon = ({
  text,
  x = 500,
  y = 580,
  rotation = -8,
  delay = 0,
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

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${pop})`,
        opacity: Math.min(1, pop * 1.4),
        backgroundColor: PSYCH_COLORS.amber,
        color: '#121216',
        fontFamily: PSYCH_FONTS.display,
        fontSize: 28,
        letterSpacing: '0.05em',
        padding: '6px 18px',
        borderRadius: 6,
        boxShadow: '0 0 18px rgba(232, 168, 56, 0.45)',
        pointerEvents: 'none',
      }}
    >
      {text}
    </div>
  );
};

/**
 * Heavy warm-amber glowing weight cube/block symbolizing unspoken emotional burden.
 */
export const WeightBlock = ({
  label = 'YOUR WEIGHT',
  x = 960,
  y = 695,
  width = 164,
  height = 54,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - delay;
  if (localFrame < 0) return null;

  const pop = spring({
    frame: localFrame,
    fps,
    config: PSYCH_SPRINGS.gesture,
  });

  const pulse = 0.88 + 0.12 * Math.sin(frame * 0.12);

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        height,
        transform: `translate(-50%, -50%) scale(${interpolate(pop, [0, 1], [0.7, 1])})`,
        opacity: Math.min(1, pop * 1.4) * pulse,
        borderRadius: 10,
        backgroundColor: 'rgba(13, 13, 17, 0.92)',
        border: `2.5px solid ${PSYCH_COLORS.amber}`,
        boxShadow: `0 0 22px ${PSYCH_COLORS.amberGlow}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: PSYCH_FONTS.display,
        fontSize: 28,
        letterSpacing: '0.06em',
        color: PSYCH_COLORS.amber,
        pointerEvents: 'none',
      }}
    >
      {label}
    </div>
  );
};

/**
 * Empty dashed placeholder outline showing "nowhere to set down" one's own weight.
 */
export const EmptyOutlineSpot = ({
  label = 'NOWHERE TO PUT IT',
  x = 1520,
  y = 825,
  width = 190,
  height = 175,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - delay;
  if (localFrame < 0) return null;

  const fade = spring({
    frame: localFrame,
    fps,
    config: PSYCH_SPRINGS.smooth,
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        height,
        transform: 'translate(-50%, -100%)',
        opacity: fade * 0.72,
        borderRadius: 14,
        border: '2px dashed rgba(255, 255, 255, 0.28)',
        backgroundColor: 'rgba(18, 18, 22, 0.35)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 14px',
        textAlign: 'center',
        fontFamily: PSYCH_FONTS.display,
        fontSize: 26,
        letterSpacing: '0.05em',
        color: 'rgba(255, 255, 255, 0.45)',
        pointerEvents: 'none',
      }}
    >
      {label}
    </div>
  );
};

/**
 * Thin-stroke barrier wall rising cleanly between two figures.
 */
export const BarrierWall = ({
  x = 440,
  y = 324,
  height = 200,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - delay;
  if (localFrame < 0) return null;

  const grow = spring({
    frame: localFrame,
    fps,
    config: PSYCH_SPRINGS.gesture,
  });

  const currentH = height * grow;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y - currentH,
        width: 8,
        height: currentH,
        transform: 'translateX(-50%)',
        backgroundColor: '#17171E',
        border: `2px solid ${PSYCH_COLORS.protagonist}`,
        boxShadow: '0 0 14px rgba(255,255,255,0.32)',
        borderRadius: 4,
        pointerEvents: 'none',
      }}
    />
  );
};
