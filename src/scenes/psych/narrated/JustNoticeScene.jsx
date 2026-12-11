import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { CaptionHeader } from '../../../components/CaptionHeader';
import { Character } from '../../../components/Character';
import { TwoChairs } from '../../../components/SceneProps';
import { SpeechBubble } from '../../../components/SpeechBubble';
import { StageBackground } from '../../../components/StageBackground';
import { NARRATION_SCRIPT } from '../../../data/narrationScript';

export const JustNoticeScene = ({
  config = NARRATION_SCRIPT.scenes.justNotice,
}) => {
  const frame = useCurrentFrame();

  const isExhausted = frame >= config.exhaustedFrame;
  const isBegging = frame >= config.noticeDelay;

  const friendOpacity = isExhausted
    ? interpolate(
        frame,
        [config.exhaustedFrame, config.exhaustedFrame + 32],
        [1, 0.36],
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
      )
    : 1;

  // Gentle closing fade to black at the very end of narration
  const endFade = interpolate(
    frame,
    [config.durationInFrames - 28, config.durationInFrames - 4],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const cameraScale = interpolate(frame, [0, config.durationInFrames], [1, 1.045], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Active caption phase across the final 12 seconds
  let activeCaption = config.caption1;
  let captionFadeOut = config.caption1.end - 8;
  if (frame >= config.caption4.start) {
    activeCaption = config.caption4;
    captionFadeOut = null;
  } else if (frame >= config.caption3.start) {
    activeCaption = config.caption3;
    captionFadeOut = config.caption3.end - 8;
  } else if (frame >= config.caption2.start) {
    activeCaption = config.caption2;
    captionFadeOut = config.caption2.end - 8;
  }

  return (
    <AbsoluteFill style={{ opacity: endFade }}>
      <StageBackground
        spotlightX={isBegging ? '36%' : '50%'}
        spotlightY="82%"
        floorLineY={845}
        showFloorRing={true}
        floorRingWidth={isBegging ? 560 : 940}
        floorRingHeight={68}
        dimmed={isExhausted}
      />

      <AbsoluteFill
        style={{
          transform: `scale(${cameraScale})`,
          transformOrigin: '45% 60%',
        }}
      >
        <TwoChairs leftX={640} rightX={1280} y={845} showCenterLamp={true} />

        {/* Protagonist: forces smile -> drops to exhausted -> silently begs someone to notice */}
        <Character
          variant="protagonist"
          mood={isExhausted ? 'sad' : 'smiling'}
          pose={isExhausted ? 'hugging-self' : 'sitting'}
          scale={1.08}
          x={640}
          y={722}
          showLegs="dangling"
          blinkOffset={4}
        />

        {/* Friend on opposite chair */}
        <Character
          variant="secondary"
          mood={isExhausted ? 'neutral' : 'smiling'}
          pose="sitting"
          accessory="glasses"
          scale={1.06}
          x={1280}
          y={722}
          showLegs="dangling"
          opacity={friendOpacity}
          blinkOffset={16}
        />

        {/* Friend asks how you are */}
        <SpeechBubble
          text={config.friendAsk}
          variant="external"
          x={1220}
          y={415}
          tailDirection="bottom-right"
          delay={config.friendAskDelay}
          fadeOutStart={config.exhaustedFrame - 10}
          fadeOutDuration={10}
          fontSize={31}
        />

        {/* Protagonist forced external "I'M GOOD!" */}
        <SpeechBubble
          text={config.protagonistSmileLine}
          variant="external"
          x={700}
          y={415}
          tailDirection="bottom-left"
          delay={config.protagonistSmileDelay}
          fadeOutStart={config.exhaustedFrame - 8}
          fadeOutDuration={8}
          fontSize={32}
        />

        {/* Exhausted amber inner truth */}
        <SpeechBubble
          text={config.exhaustedThought}
          variant="thought"
          x={695}
          y={415}
          tailDirection="bottom-left"
          delay={config.exhaustedFrame + 4}
          fadeOutStart={config.noticeDelay - 12}
          fadeOutDuration={12}
          fontSize={30}
        />

        {/* Quietly begging someone to notice without asking */}
        <SpeechBubble
          text={config.noticeThought}
          variant="thought"
          x={715}
          y={415}
          tailDirection="bottom-left"
          delay={config.noticeDelay}
          fadeOutStart={config.noticeFadeOut}
          fadeOutDuration={22}
          fontSize={30}
          maxWidth={380}
        />
      </AbsoluteFill>

      <CaptionHeader
        key={activeCaption.text}
        text={activeCaption.text}
        highlightWords={activeCaption.highlightWords}
        delay={activeCaption.start}
        fadeOutStart={captionFadeOut}
        fadeOutDuration={8}
      />
    </AbsoluteFill>
  );
};
