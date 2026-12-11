import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { linearTiming, TransitionSeries } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { ModernSoundDesign } from '../components/ModernSoundDesign';
import { NARRATION_SCRIPT } from '../data/narrationScript';
import { EveryoneLeansScene } from '../scenes/psych/narrated/EveryoneLeansScene';
import { HookAloneScene } from '../scenes/psych/narrated/HookAloneScene';
import { HurtLessonScene } from '../scenes/psych/narrated/HurtLessonScene';
import { JustNoticeScene } from '../scenes/psych/narrated/JustNoticeScene';
import { PhoneNightScene } from '../scenes/psych/narrated/PhoneNightScene';
import { StrongMaskScene } from '../scenes/psych/narrated/StrongMaskScene';
import { PSYCH_COLORS } from '../styles/psychTheme';

/**
 * Full narration-synced Psychology Explainer ("The Strong One" / narration.mp3).
 * Uses @remotion/media Audio + modern GitHub SFX assets and original visual storytelling.
 */
export const StrongOneExplainer = ({ script = NARRATION_SCRIPT }) => {
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const transitionTiming = linearTiming({
    durationInFrames: script.transitionFrames,
  });

  const stageStyle = isPortrait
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
      <ModernSoundDesign />

      <div style={stageStyle}>
        <TransitionSeries>
          <TransitionSeries.Sequence
            name="1. Not Being Alone"
            durationInFrames={script.scenes.hook.durationInFrames}
          >
            <HookAloneScene config={script.scenes.hook} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={transitionTiming}
          />

          <TransitionSeries.Sequence
            name="2. Everyone Leans On You"
            durationInFrames={script.scenes.weight.durationInFrames}
          >
            <EveryoneLeansScene config={script.scenes.weight} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={transitionTiming}
          />

          <TransitionSeries.Sequence
            name="3. People Call You Strong"
            durationInFrames={script.scenes.strongMask.durationInFrames}
          >
            <StrongMaskScene config={script.scenes.strongMask} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={transitionTiming}
          />

          <TransitionSeries.Sequence
            name="4. Nights At Your Phone"
            durationInFrames={script.scenes.phoneNight.durationInFrames}
          >
            <PhoneNightScene config={script.scenes.phoneNight} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={transitionTiming}
          />

          <TransitionSeries.Sequence
            name="5. Needing People Hurts"
            durationInFrames={script.scenes.hurtLesson.durationInFrames}
          >
            <HurtLessonScene config={script.scenes.hurtLesson} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={transitionTiming}
          />

          <TransitionSeries.Sequence
            name="6. Just Notice"
            durationInFrames={script.scenes.justNotice.durationInFrames}
          >
            <JustNoticeScene config={script.scenes.justNotice} />
          </TransitionSeries.Sequence>
        </TransitionSeries>
      </div>
    </AbsoluteFill>
  );
};
