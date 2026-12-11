import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { CaptionHeader } from '../../../components/CaptionHeader';
import { Character } from '../../../components/Character';
import { AmberRibbon } from '../../../components/SceneProps';
import { SpeechBubble } from '../../../components/SpeechBubble';
import { StageBackground } from '../../../components/StageBackground';
import { NARRATION_SCRIPT } from '../../../data/narrationScript';

export const StrongMaskScene = ({
  config = NARRATION_SCRIPT.scenes.strongMask,
}) => {
  const frame = useCurrentFrame();

  const showSecondCaption = frame >= config.caption2.start;
  const showInnerEcho = frame >= config.innerEchoDelay;

  const echoOpacity = showInnerEcho
    ? interpolate(
        frame,
        [config.innerEchoDelay, config.innerEchoDelay + 24],
        [0, 0.7],
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
      )
    : 0;

  const cameraScale = interpolate(frame, [0, config.durationInFrames], [1, 1.03], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <StageBackground
        spotlightX="50%"
        spotlightY="82%"
        floorLineY={845}
        showFloorRing={true}
        floorRingWidth={1060}
        floorRingHeight={72}
      />

      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale})`,
          transformOrigin: '50% 60%',
        }}
      >
        {/* Admiring grey friends */}
        <Character
          variant="secondary"
          mood="smiling"
          pose="standing"
          accessory="glasses"
          scale={1.06}
          x={605}
          y={825}
          blinkOffset={8}
        />
        <Character
          variant="secondary"
          mood="smiling"
          pose="standing"
          accessory="hair-bun"
          scale={1.06}
          x={1315}
          y={825}
          blinkOffset={21}
        />

        {/* Faint amber inner echo revealing hidden exhaustion behind the smile */}
        {echoOpacity > 0.01 && (
          <Character
            variant="amber-outline"
            pose="hugging-self"
            scale={1.12}
            x={908}
            y={825}
            opacity={echoOpacity}
            blinkOffset={3}
          />
        )}

        {/* Protagonist holding the calm "strong" smile on the surface */}
        <Character
          variant="protagonist"
          mood="smiling"
          pose="standing"
          scale={1.14}
          x={960}
          y={825}
          blinkOffset={3}
        />

        {/* Praise bubbles from friends */}
        {config.praiseBubbles.map((b) => (
          <SpeechBubble
            key={b.text}
            text={b.text}
            variant="external"
            x={b.x}
            y={b.y}
            tailDirection={b.tail}
            delay={b.delay}
            fadeOutStart={b.fadeOutStart ?? null}
            fadeOutDuration={8}
            fontSize={30}
            maxWidth={340}
          />
        ))}

        {/* Quiet amber tag revealing what's underneath */}
        <AmberRibbon
          text="EXHAUSTED INSIDE"
          x={920}
          y={535}
          rotation={-3}
          delay={config.innerEchoDelay + 10}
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
