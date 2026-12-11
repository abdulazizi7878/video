import React from 'react';
import { Composition, Folder } from 'remotion';
import { MainVideo } from './compositions/MainVideo';
import { PsychologyExplainer } from './compositions/PsychologyExplainer';
import { StrongOneExplainer } from './compositions/StrongOneExplainer';
import { NARRATION_SCRIPT } from './data/narrationScript';
import {
  getTotalExplainerDuration,
  SCRIPT_CONFIG,
} from './data/script';
import { CarSilenceScene } from './scenes/psych/CarSilenceScene';
import { CouchScene } from './scenes/psych/CouchScene';
import { ReplayScene } from './scenes/psych/ReplayScene';
import { StairsChatScene } from './scenes/psych/StairsChatScene';
import { EveryoneLeansScene } from './scenes/psych/narrated/EveryoneLeansScene';
import { HookAloneScene } from './scenes/psych/narrated/HookAloneScene';
import { HurtLessonScene } from './scenes/psych/narrated/HurtLessonScene';
import { JustNoticeScene } from './scenes/psych/narrated/JustNoticeScene';
import { PhoneNightScene } from './scenes/psych/narrated/PhoneNightScene';
import { StrongMaskScene } from './scenes/psych/narrated/StrongMaskScene';
import { PSYCH_CANVAS } from './styles/psychTheme';
import {
  DURATION_IN_FRAMES,
  FPS,
  HEIGHT,
  WIDTH,
} from './styles/theme';

export const RemotionRoot = () => {
  const totalPsychDuration = getTotalExplainerDuration(SCRIPT_CONFIG);

  return (
    <>
      <Composition
        id="StrongOneExplainer"
        component={StrongOneExplainer}
        durationInFrames={NARRATION_SCRIPT.totalFrames}
        fps={PSYCH_CANVAS.fps}
        width={PSYCH_CANVAS.width}
        height={PSYCH_CANVAS.height}
      />

      <Composition
        id="PsychologyExplainer"
        component={PsychologyExplainer}
        durationInFrames={totalPsychDuration}
        fps={PSYCH_CANVAS.fps}
        width={PSYCH_CANVAS.width}
        height={PSYCH_CANVAS.height}
      />

      <Folder name="Narrated-Scenes">
        <Composition
          id="N1-HookAlone"
          component={HookAloneScene}
          durationInFrames={NARRATION_SCRIPT.scenes.hook.durationInFrames}
          fps={PSYCH_CANVAS.fps}
          width={PSYCH_CANVAS.width}
          height={PSYCH_CANVAS.height}
        />
        <Composition
          id="N2-EveryoneLeans"
          component={EveryoneLeansScene}
          durationInFrames={NARRATION_SCRIPT.scenes.weight.durationInFrames}
          fps={PSYCH_CANVAS.fps}
          width={PSYCH_CANVAS.width}
          height={PSYCH_CANVAS.height}
        />
        <Composition
          id="N3-StrongMask"
          component={StrongMaskScene}
          durationInFrames={NARRATION_SCRIPT.scenes.strongMask.durationInFrames}
          fps={PSYCH_CANVAS.fps}
          width={PSYCH_CANVAS.width}
          height={PSYCH_CANVAS.height}
        />
        <Composition
          id="N4-PhoneNight"
          component={PhoneNightScene}
          durationInFrames={NARRATION_SCRIPT.scenes.phoneNight.durationInFrames}
          fps={PSYCH_CANVAS.fps}
          width={PSYCH_CANVAS.width}
          height={PSYCH_CANVAS.height}
        />
        <Composition
          id="N5-HurtLesson"
          component={HurtLessonScene}
          durationInFrames={NARRATION_SCRIPT.scenes.hurtLesson.durationInFrames}
          fps={PSYCH_CANVAS.fps}
          width={PSYCH_CANVAS.width}
          height={PSYCH_CANVAS.height}
        />
        <Composition
          id="N6-JustNotice"
          component={JustNoticeScene}
          durationInFrames={NARRATION_SCRIPT.scenes.justNotice.durationInFrames}
          fps={PSYCH_CANVAS.fps}
          width={PSYCH_CANVAS.width}
          height={PSYCH_CANVAS.height}
        />
      </Folder>

      <Folder name="Psychology-Scenes">
        <Composition
          id="Scene1-Couch"
          component={CouchScene}
          durationInFrames={SCRIPT_CONFIG.scenes.couch.durationInFrames}
          fps={PSYCH_CANVAS.fps}
          width={PSYCH_CANVAS.width}
          height={PSYCH_CANVAS.height}
        />
        <Composition
          id="Scene2-Replay"
          component={ReplayScene}
          durationInFrames={SCRIPT_CONFIG.scenes.replay.durationInFrames}
          fps={PSYCH_CANVAS.fps}
          width={PSYCH_CANVAS.width}
          height={PSYCH_CANVAS.height}
        />
        <Composition
          id="Scene3-StairsChat"
          component={StairsChatScene}
          durationInFrames={SCRIPT_CONFIG.scenes.stairsChat.durationInFrames}
          fps={PSYCH_CANVAS.fps}
          width={PSYCH_CANVAS.width}
          height={PSYCH_CANVAS.height}
        />
        <Composition
          id="Scene4-CarSilence"
          component={CarSilenceScene}
          durationInFrames={SCRIPT_CONFIG.scenes.carSilence.durationInFrames}
          fps={PSYCH_CANVAS.fps}
          width={PSYCH_CANVAS.width}
          height={PSYCH_CANVAS.height}
        />
      </Folder>

      <Composition
        id="MyComp"
        component={MainVideo}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
