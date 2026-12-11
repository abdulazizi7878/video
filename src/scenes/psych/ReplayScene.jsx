import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { CaptionHeader } from '../../components/CaptionHeader';
import { Character } from '../../components/Character';
import { LivingRoomSet } from '../../components/SceneProps';
import { SpeechBubble } from '../../components/SpeechBubble';
import { StageBackground } from '../../components/StageBackground';
import { ThoughtCloud } from '../../components/ThoughtCloud';
import { SCRIPT_CONFIG } from '../../data/script';

export const ReplayScene = ({ config = SCRIPT_CONFIG.scenes.replay }) => {
  const frame = useCurrentFrame();

  const cameraScale = interpolate(frame, [0, config.durationInFrames], [1.01, 1.04], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const ghostXs = [760, 1030, 1300];
  const ghostAccessories = ['glasses', 'hair-bun', 'none'];

  const firstLine = config.amberLines[0];
  const secondLine = config.amberLines[1];

  return (
    <AbsoluteFill>
      <StageBackground
        spotlightX="30%"
        spotlightY="82%"
        floorLineY={850}
        showFloorRing={true}
        floorRingWidth={1180}
        floorRingHeight={78}
        dimmed={true}
      />

      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale})`,
          transformOrigin: '45% 55%',
        }}
      >
        <LivingRoomSet dimmed={true} />

        {/* Lingering ghost-dashed silhouettes where the friends sat */}
        {ghostXs.map((gx, idx) => (
          <Character
            key={gx}
            variant="ghost-dashed"
            pose="sitting"
            accessory={ghostAccessories[idx]}
            scale={1.04}
            x={gx}
            y={822}
            showLegs="feet"
            opacity={0.45}
            blinkOffset={idx * 11}
          />
        ))}

        {/* Protagonist sitting alone, closed-off and hugging self */}
        <Character
          variant="protagonist"
          mood="closed-off"
          pose="hugging-self"
          scale={1.06}
          x={505}
          y={822}
          showLegs="dangling"
          blinkOffset={5}
        />

        {/* Thought cloud with "◀◀ REPLAY" inside */}
        <ThoughtCloud
          x={1160}
          y={505}
          width={880}
          height={420}
          originX={535}
          originY={585}
          delay={config.cloudStartFrame}
          showReplayHeader={true}
          replayLabel={config.replayLabel}
        >
          {/* Amber-outline version of protagonist inside replay */}
          <Character
            variant="amber-outline"
            pose="standing"
            scale={0.72}
            x={215}
            y={324}
            showLegs="dangling"
            blinkOffset={1}
          />

          {/* Secondary friend with glasses inside replay */}
          <Character
            variant="secondary"
            mood={frame >= config.friendReaction.startFrame ? 'sad' : 'neutral'}
            pose="standing"
            accessory="glasses"
            scale={0.72}
            x={675}
            y={324}
            showLegs="none"
            blinkOffset={14}
          />

          {/* Amber unspoken wishes inside the replay */}
          {firstLine && (
            <SpeechBubble
              text={firstLine.text}
              variant="thought"
              x={465}
              y={215}
              tailDirection="left"
              delay={firstLine.startFrame}
              fadeOutStart={firstLine.endFrame}
              fadeOutDuration={10}
              fontSize={26}
              maxWidth={340}
              paddingX={22}
              paddingY={10}
            />
          )}

          {secondLine && (
            <SpeechBubble
              text={secondLine.text}
              variant="thought"
              x={465}
              y={215}
              tailDirection="left"
              delay={secondLine.startFrame}
              fontSize={26}
              maxWidth={340}
              paddingX={22}
              paddingY={10}
            />
          )}

          {/* Friend's imagined softer response */}
          <SpeechBubble
            text={config.friendReaction.text}
            variant="external"
            x={575}
            y={142}
            tailDirection="bottom-right"
            delay={config.friendReaction.startFrame}
            fontSize={24}
            maxWidth={220}
            paddingX={20}
            paddingY={8}
          />
        </ThoughtCloud>
      </AbsoluteFill>

      <CaptionHeader
        text={config.caption.text}
        highlightWords={config.caption.highlightWords}
        delay={4}
      />
    </AbsoluteFill>
  );
};
