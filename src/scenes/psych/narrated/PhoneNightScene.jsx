import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { CaptionHeader } from '../../../components/CaptionHeader';
import { Character } from '../../../components/Character';
import {
  ChatUIBox,
  NightWindow,
  Staircase,
} from '../../../components/SceneProps';
import { StageBackground } from '../../../components/StageBackground';
import { NARRATION_SCRIPT } from '../../../data/narrationScript';

export const PhoneNightScene = ({
  config = NARRATION_SCRIPT.scenes.phoneNight,
}) => {
  const frame = useCurrentFrame();

  const showSecondCaption = frame >= config.caption2.start;
  const cameraScale = interpolate(frame, [0, config.durationInFrames], [1, 1.035], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <StageBackground
        spotlightX="32%"
        spotlightY="78%"
        floorLineY={855}
        showFloorRing={false}
      />

      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale})`,
          transformOrigin: '42% 55%',
        }}
      >
        <NightWindow x={115} y={220} opacity={0.85} />
        <Staircase x={70} y={855} width={1740} height={350} />

        {/* Protagonist sitting alone at night staring at phone */}
        <Character
          variant="protagonist"
          mood={frame >= config.deletingEndFrame ? 'closed-off' : 'sad'}
          pose="holding-phone"
          scale={1.06}
          x={355}
          y={545}
          showLegs="dangling"
          blinkOffset={7}
        />

        {/* Chat UI typing "I'm not okay." then deleting every single word */}
        <ChatUIBox
          contactName={config.contactName}
          message={config.message}
          x={1130}
          y={445}
          width={730}
          height={295}
          typingStartFrame={config.typingStartFrame}
          typingEndFrame={config.typingEndFrame}
          pauseEndFrame={config.pauseEndFrame}
          deletingEndFrame={config.deletingEndFrame}
        />
      </AbsoluteFill>

      {!showSecondCaption ? (
        <CaptionHeader
          text={config.caption1.text}
          highlightWords={config.caption1.highlightWords}
          delay={config.caption1.start}
          fadeOutStart={config.caption1.end - 8}
          fadeOutDuration={8}
        />
      ) : (
        <CaptionHeader
          text={config.caption2.text}
          highlightWords={config.caption2.highlightWords}
          delay={config.caption2.start}
        />
      )}
    </AbsoluteFill>
  );
};
