import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { CaptionHeader } from '../../../components/CaptionHeader';
import { Character } from '../../../components/Character';
import { BarrierWall } from '../../../components/SceneProps';
import { SpeechBubble } from '../../../components/SpeechBubble';
import { StageBackground } from '../../../components/StageBackground';
import { ThoughtCloud } from '../../../components/ThoughtCloud';
import { NARRATION_SCRIPT } from '../../../data/narrationScript';

export const HurtLessonScene = ({
  config = NARRATION_SCRIPT.scenes.hurtLesson,
}) => {
  const frame = useCurrentFrame();

  const cameraScale = interpolate(frame, [0, config.durationInFrames], [1, 1.035], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <StageBackground
        spotlightX="28%"
        spotlightY="82%"
        floorLineY={845}
        showFloorRing={true}
        floorRingWidth={460}
        floorRingHeight={64}
        dimmed={true}
      />

      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale})`,
          transformOrigin: '45% 55%',
        }}
      >
        {/* Present protagonist closed off, hugging self */}
        <Character
          variant="protagonist"
          mood="closed-off"
          pose="hugging-self"
          scale={1.08}
          x={465}
          y={825}
          showLegs="dangling"
          blinkOffset={5}
        />

        {/* Memory cloud showing why they stopped asking */}
        <ThoughtCloud
          x={1165}
          y={505}
          width={880}
          height={420}
          originX={500}
          originY={595}
          delay={config.cloudStart}
          showReplayHeader={true}
          replayLabel="LEARNED"
        >
          {/* Vulnerable amber outline reaching out */}
          <Character
            variant="amber-outline"
            pose="pointing"
            pointDirection="right"
            scale={0.72}
            x={210}
            y={324}
            showLegs="standing"
            blinkOffset={1}
          />

          {/* Thin-line wall rising between them */}
          <BarrierWall x={445} y={324} height={210} delay={config.wallDelay} />

          {/* Secondary figure turning cold */}
          <Character
            variant="secondary"
            mood={frame >= config.rejectDelay ? 'squinting' : 'neutral'}
            pose="standing"
            accessory="glasses"
            scale={0.72}
            x={675}
            y={324}
            showLegs="standing"
            blinkOffset={14}
          />

          <SpeechBubble
            text={config.askLine}
            variant="thought"
            x={330}
            y={150}
            tailDirection="bottom-left"
            delay={config.askDelay}
            fontSize={25}
            maxWidth={240}
            paddingX={20}
            paddingY={8}
          />

          <SpeechBubble
            text={config.rejectLine}
            variant="external"
            x={575}
            y={150}
            tailDirection="bottom-right"
            delay={config.rejectDelay}
            fontSize={25}
            maxWidth={260}
            paddingX={20}
            paddingY={8}
          />
        </ThoughtCloud>
      </AbsoluteFill>

      <CaptionHeader
        text={config.caption.text}
        highlightWords={config.caption.highlightWords}
        delay={config.caption.start}
      />
    </AbsoluteFill>
  );
};
