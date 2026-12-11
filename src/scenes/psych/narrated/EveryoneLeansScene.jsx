import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CaptionHeader } from '../../../components/CaptionHeader';
import { Character } from '../../../components/Character';
import {
  EmptyOutlineSpot,
  WeightBlock,
} from '../../../components/SceneProps';
import { SpeechBubble } from '../../../components/SpeechBubble';
import { StageBackground } from '../../../components/StageBackground';
import { NARRATION_SCRIPT } from '../../../data/narrationScript';
import { PSYCH_SPRINGS } from '../../../styles/psychTheme';

export const EveryoneLeansScene = ({
  config = NARRATION_SCRIPT.scenes.weight,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const showWeight = frame >= config.weightRevealFrame;
  const leanProgress = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: PSYCH_SPRINGS.gesture,
  });

  const weightSqueeze = showWeight
    ? spring({
        frame: Math.max(0, frame - config.weightRevealFrame),
        fps,
        config: PSYCH_SPRINGS.gesture,
      })
    : 0;

  const protagonistScale = interpolate(weightSqueeze, [0, 1], [1.14, 1.07]);
  const leftTilt = interpolate(leanProgress, [0, 1], [0, 11]);
  const rightTilt = interpolate(leanProgress, [0, 1], [0, -11]);

  const cameraScale = interpolate(frame, [0, config.durationInFrames], [1, 1.035], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <StageBackground
        spotlightX="46%"
        spotlightY="82%"
        floorLineY={845}
        showFloorRing={true}
        floorRingWidth={1020}
        floorRingHeight={70}
      />

      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale})`,
          transformOrigin: '50% 60%',
        }}
      >
        {/* Two grey figures leaning onto protagonist from both sides */}
        <Character
          variant="secondary"
          mood="sad"
          pose="standing"
          accessory="glasses"
          scale={1.06}
          x={745}
          y={825}
          tiltDeg={leftTilt}
          animateEntrance={true}
          enterDelay={8}
          blinkOffset={5}
        />

        <Character
          variant="secondary"
          mood="neutral"
          pose="standing"
          accessory="hair-bun"
          scale={1.06}
          x={1175}
          y={825}
          tiltDeg={rightTilt}
          animateEntrance={true}
          enterDelay={14}
          blinkOffset={19}
        />

        {/* Protagonist holding everyone up */}
        <Character
          variant="protagonist"
          mood={showWeight ? 'sad' : 'neutral'}
          pose={showWeight ? 'hugging-self' : 'standing'}
          scale={protagonistScale}
          x={960}
          y={825}
          blinkOffset={1}
        />

        {/* Lean dialogue bubbles */}
        {config.leanBubbles.map((b) => (
          <SpeechBubble
            key={b.text}
            text={b.text}
            variant="external"
            x={b.x}
            y={b.y}
            tailDirection={b.tail}
            delay={b.delay}
            fontSize={31}
            maxWidth={300}
          />
        ))}

        {/* Hidden amber weight + empty dashed spot with nowhere to set it down */}
        <WeightBlock
          label="YOUR WEIGHT"
          x={960}
          y={732}
          delay={config.weightRevealFrame}
        />
        <EmptyOutlineSpot
          label="NOWHERE TO PUT IT"
          x={1555}
          y={825}
          delay={config.weightRevealFrame + 14}
        />
      </AbsoluteFill>

      {!showWeight ? (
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
