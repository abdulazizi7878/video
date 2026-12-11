import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { CaptionHeader } from '../../components/CaptionHeader';
import {
  AmberRibbon,
  ChatUIBox,
  Staircase,
} from '../../components/SceneProps';
import { Character } from '../../components/Character';
import { StageBackground } from '../../components/StageBackground';
import { SCRIPT_CONFIG } from '../../data/script';

export const StairsChatScene = ({
  config = SCRIPT_CONFIG.scenes.stairsChat,
}) => {
  const frame = useCurrentFrame();

  const switchFrame = config.secondaryCaption?.startFrame ?? 126;
  const showSecondaryCaption = Boolean(config.secondaryCaption) && frame >= switchFrame;

  const cameraScale = interpolate(frame, [0, config.durationInFrames], [1, 1.03], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const ribbonOpacity = interpolate(
    frame,
    [config.pauseEndFrame, config.deletingEndFrame],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill>
      <StageBackground
        spotlightX="36%"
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
        <Staircase x={70} y={855} width={1740} height={350} />

        {/* Protagonist sitting on the top stair landing holding phone */}
        <Character
          variant="protagonist"
          mood="sad"
          pose="holding-phone"
          scale={1.06}
          x={355}
          y={545}
          showLegs="dangling"
          blinkOffset={7}
        />

        {/* Amber accent tag on the unspoken emotion */}
        {ribbonOpacity > 0.02 && (
          <div style={{ opacity: ribbonOpacity }}>
            <AmberRibbon
              text={config.ribbonText}
              x={475}
              y={510}
              rotation={-6}
              delay={32}
            />
          </div>
        )}

        {/* Dark-mode chat UI box typing & then deleting */}
        <ChatUIBox
          contactName={config.chatContact}
          message={config.message}
          x={1120}
          y={435}
          width={760}
          height={310}
          typingStartFrame={config.typingStartFrame}
          typingEndFrame={config.typingEndFrame}
          pauseEndFrame={config.pauseEndFrame}
          deletingEndFrame={config.deletingEndFrame}
        />
      </AbsoluteFill>

      {/* Primary Caption -> Secondary Caption */}
      {!showSecondaryCaption ? (
        <CaptionHeader
          text={config.caption.text}
          highlightWords={config.caption.highlightWords}
          delay={4}
          fadeOutStart={switchFrame - 10}
          fadeOutDuration={10}
        />
      ) : (
        <CaptionHeader
          text={config.secondaryCaption.text}
          highlightWords={config.secondaryCaption.highlightWords}
          delay={switchFrame}
        />
      )}
    </AbsoluteFill>
  );
};
