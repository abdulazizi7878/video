import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CaptionHeader } from '../../components/CaptionHeader';
import { Character } from '../../components/Character';
import { LivingRoomSet } from '../../components/SceneProps';
import { SpeechBubble } from '../../components/SpeechBubble';
import { StageBackground } from '../../components/StageBackground';
import { SCRIPT_CONFIG } from '../../data/script';
import { PSYCH_SPRINGS } from '../../styles/psychTheme';

export const CouchScene = ({ config = SCRIPT_CONFIG.scenes.couch }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isRetracted = frame >= config.protagonist.retractFrame;

  // Subtle damped recoil when pulling arms inward
  const recoil = spring({
    frame: Math.max(0, frame - config.protagonist.retractFrame),
    fps,
    config: PSYCH_SPRINGS.gesture,
  });

  const protagonistScale = isRetracted
    ? interpolate(recoil, [0, 1], [1.08, 1.02])
    : 1.08;

  // Gentle cinematic camera zoom
  const cameraScale = interpolate(frame, [0, config.durationInFrames], [1, 1.035], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const friendOffsets = [
    { x: 775, y: 495, tail: 'bottom-left' },
    { x: 1020, y: 425, tail: 'bottom-center' },
    { x: 1365, y: 485, tail: 'bottom-right' },
  ];

  return (
    <AbsoluteFill>
      <StageBackground
        spotlightX="50%"
        spotlightY="82%"
        floorLineY={850}
        showFloorRing={true}
        floorRingWidth={1180}
        floorRingHeight={78}
      />

      {/* Stage Layer with subtle push-in */}
      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale})`,
          transformOrigin: '50% 60%',
        }}
      >
        <LivingRoomSet dimmed={false} />

        {/* Protagonist on left cushion */}
        <Character
          variant="protagonist"
          mood={
            isRetracted
              ? 'sad'
              : frame >= config.protagonist.openingStart &&
                  frame <= config.protagonist.openingEnd
                ? 'talking'
                : 'smiling'
          }
          pose={isRetracted ? 'hugging-self' : 'open-arms'}
          scale={protagonistScale}
          x={505}
          y={822}
          showLegs="feet"
          blinkOffset={2}
        />

        {/* Protagonist opening dialogue */}
        <SpeechBubble
          text={config.protagonist.openingLine}
          variant="external"
          x={370}
          y={475}
          tailDirection="bottom-right"
          delay={config.protagonist.openingStart}
          fadeOutStart={config.protagonist.openingEnd}
          fadeOutDuration={10}
          fontSize={34}
        />

        {/* Quiet unspoken "..." after pulling inward */}
        <SpeechBubble
          text={config.protagonist.unspokenLine}
          variant="thought"
          x={435}
          y={505}
          tailDirection="bottom-right"
          delay={config.protagonist.unspokenStart}
          fontSize={34}
          paddingX={24}
          paddingY={10}
        />

        {/* 3 Secondary Friends */}
        {config.friends.map((friend, index) => {
          const layout = friendOffsets[index] || friendOffsets[0];
          const isSpeaking =
            frame >= friend.startFrame && frame <= friend.startFrame + 55;

          return (
            <React.Fragment key={friend.id}>
              <Character
                variant="secondary"
                mood={isSpeaking ? 'smiling' : index === 0 ? 'smiling' : 'neutral'}
                pose="sitting"
                accessory={friend.accessory}
                scale={1.06}
                x={friend.x}
                y={822}
                showLegs="feet"
                blinkOffset={index * 17 + 9}
              />
              <SpeechBubble
                text={friend.line}
                variant="external"
                x={layout.x}
                y={layout.y}
                tailDirection={layout.tail}
                delay={friend.startFrame}
                fontSize={31}
                maxWidth={340}
              />
            </React.Fragment>
          );
        })}
      </AbsoluteFill>

      <CaptionHeader
        text={config.caption.text}
        highlightWords={config.caption.highlightWords}
        delay={4}
      />
    </AbsoluteFill>
  );
};
