import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { linearTiming, TransitionSeries } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { SCRIPT_CONFIG } from '../data/script';
import { PSYCH_COLORS } from '../styles/psychTheme';
import { CarSilenceScene } from '../scenes/psych/CarSilenceScene';
import { CouchScene } from '../scenes/psych/CouchScene';
import { ReplayScene } from '../scenes/psych/ReplayScene';
import { StairsChatScene } from '../scenes/psych/StairsChatScene';

/**
 * Modular Psychology Explainer composition built from script.js.
 * Designed at 1920x1080 (16:9) and cleanly scales to 9:16 portrait when height > width.
 */
export const PsychologyExplainer = ({ script = SCRIPT_CONFIG }) => {
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const transitionTiming = linearTiming({
    durationInFrames: script.transitionFrames,
  });

  // In 9:16 portrait mode, gently scale & center the 1920x1080 stage cleanly
  const stageTransformStyle = isPortrait
    ? {
        position: 'absolute',
        left: '50%',
        top: '50%',
        width: 1920,
        height: 1080,
        transform: `translate(-50%, -50%) scale(${width / 1500})`,
      }
    : {
        position: 'absolute',
        inset: 0,
      };

  return (
    <AbsoluteFill style={{ backgroundColor: PSYCH_COLORS.bg, overflow: 'hidden' }}>
      <div style={stageTransformStyle}>
        <TransitionSeries>
          <TransitionSeries.Sequence
            name="Scene 1 - Couch"
            durationInFrames={script.scenes.couch.durationInFrames}
          >
            <CouchScene config={script.scenes.couch} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={transitionTiming}
          />

          <TransitionSeries.Sequence
            name="Scene 2 - Replay"
            durationInFrames={script.scenes.replay.durationInFrames}
          >
            <ReplayScene config={script.scenes.replay} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={transitionTiming}
          />

          <TransitionSeries.Sequence
            name="Scene 3 - Stairs Chat"
            durationInFrames={script.scenes.stairsChat.durationInFrames}
          >
            <StairsChatScene config={script.scenes.stairsChat} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={transitionTiming}
          />

          <TransitionSeries.Sequence
            name="Scene 4 - Car Silence"
            durationInFrames={script.scenes.carSilence.durationInFrames}
          >
            <CarSilenceScene config={script.scenes.carSilence} />
          </TransitionSeries.Sequence>
        </TransitionSeries>
      </div>
    </AbsoluteFill>
  );
};
