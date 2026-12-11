import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { CaptionHeader } from '../../components/CaptionHeader';
import { Character } from '../../components/Character';
import { CarInterior, SteeringWheel } from '../../components/SceneProps';
import { SpeechBubble } from '../../components/SpeechBubble';
import { StageBackground } from '../../components/StageBackground';
import { SCRIPT_CONFIG } from '../../data/script';

export const CarSilenceScene = ({
  config = SCRIPT_CONFIG.scenes.carSilence,
}) => {
  const frame = useCurrentFrame();

  const cameraScale = interpolate(frame, [0, config.durationInFrames], [1, 1.04], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const driverSpeaking =
    frame >= config.driverStartFrame && frame <= config.driverStartFrame + 48;

  return (
    <AbsoluteFill>
      <StageBackground
        spotlightX="50%"
        spotlightY="82%"
        floorLineY={850}
        showFloorRing={false}
      />

      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale})`,
          transformOrigin: '50% 60%',
        }}
      >
        <CarInterior x={960} y={845} width={1080} height={560} />

        {/* Driver (secondary friend with glasses) */}
        <Character
          variant="secondary"
          mood={driverSpeaking ? 'talking' : 'neutral'}
          pose="sitting"
          accessory="glasses"
          scale={0.88}
          x={745}
          y={612}
          showLegs="none"
          blinkOffset={12}
        />
        <SteeringWheel x={745} y={555} />

        {/* Protagonist silent in passenger seat */}
        <Character
          variant="protagonist"
          mood={frame >= config.thoughtStartFrame ? 'closed-off' : 'neutral'}
          pose="sitting"
          scale={0.88}
          x={1175}
          y={612}
          showLegs="none"
          blinkOffset={3}
        />

        {/* Driver asks what's wrong */}
        <SpeechBubble
          text={config.driverLine}
          variant="external"
          x={575}
          y={315}
          tailDirection="bottom-right"
          delay={config.driverStartFrame}
          fontSize={32}
          maxWidth={300}
        />

        {/* Protagonist's unspoken amber thought fades away silently */}
        <SpeechBubble
          text={config.unspokenThought}
          variant="thought"
          x={1330}
          y={325}
          tailDirection="bottom-left"
          delay={config.thoughtStartFrame}
          fadeOutStart={config.thoughtEndFrame}
          fadeOutDuration={16}
          fontSize={30}
          maxWidth={400}
        />
      </AbsoluteFill>

      <CaptionHeader
        text={config.caption.text}
        highlightWords={config.caption.highlightWords}
        delay={4}
      />
    </AbsoluteFill>
  );
};
