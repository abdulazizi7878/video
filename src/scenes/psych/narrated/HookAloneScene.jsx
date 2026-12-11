import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { CaptionHeader } from '../../../components/CaptionHeader';
import { Character } from '../../../components/Character';
import { StageBackground } from '../../../components/StageBackground';
import { NARRATION_SCRIPT } from '../../../data/narrationScript';

export const HookAloneScene = ({ config = NARRATION_SCRIPT.scenes.hook }) => {
  const frame = useCurrentFrame();

  const showSecondCaption = frame >= config.caption2.start;
  const cameraScale = interpolate(frame, [0, config.durationInFrames], [1.02, 0.99], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const crowdPositions = [
    { x: 470, accessory: 'none', delay: config.crowdEnterStart },
    { x: 700, accessory: 'glasses', delay: config.crowdEnterStart + 5 },
    { x: 1220, accessory: 'hair-bun', delay: config.crowdEnterStart + 8 },
    { x: 1450, accessory: 'none', delay: config.crowdEnterStart + 12 },
  ];

  return (
    <AbsoluteFill>
      <StageBackground
        spotlightX="50%"
        spotlightY="82%"
        floorLineY={845}
        showFloorRing={true}
        floorRingWidth={showSecondCaption ? 1220 : 460}
        floorRingHeight={68}
      />

      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale})`,
          transformOrigin: '50% 60%',
        }}
      >
        {/* Surrounding people appear on "Not being alone." */}
        {crowdPositions.map((person, idx) => (
          <Character
            key={person.x}
            variant="secondary"
            mood="neutral"
            pose="standing"
            accessory={person.accessory}
            scale={1.06}
            x={person.x}
            y={825}
            animateEntrance={true}
            enterDelay={person.delay}
            opacity={0.78}
            blinkOffset={idx * 13 + 4}
          />
        ))}

        {/* Protagonist standing centered in spotlight */}
        <Character
          variant="protagonist"
          mood={showSecondCaption ? 'sad' : 'neutral'}
          pose="standing"
          scale={1.16}
          x={960}
          y={825}
          blinkOffset={2}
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
