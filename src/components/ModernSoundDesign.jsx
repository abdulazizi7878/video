import React from 'react';
import { Audio } from '@remotion/media';
import { interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';

/**
 * Modern Remotion sound-design layer built on @remotion/media <Audio>.
 * Uses CC0/MIT WAV SFX fetched from GitHub skills (remotion-shorts-skill + soundcn)
 * in public/audio/sfx/, with keyframed volume fade-outs and organic playbackRate variation.
 */
const SfxEvent = ({
  src,
  from,
  durationInFrames = 30,
  volume = 0.2,
  playbackRate = 1,
  fadeOutFrames = 0,
}) => {
  const frame = useCurrentFrame();

  const resolvedVolume =
    fadeOutFrames > 0
      ? volume *
        interpolate(
          frame,
          [Math.max(0, durationInFrames - fadeOutFrames), durationInFrames],
          [1, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        )
      : volume;

  return (
    <Sequence from={from} durationInFrames={durationInFrames} layout="none">
      <Audio
        src={staticFile(src)}
        volume={resolvedVolume}
        playbackRate={playbackRate}
      />
    </Sequence>
  );
};

export const ModernSoundDesign = () => {
  // Exact global frame cues aligned to public/audio/narration.mp3 (39.47s)
  // Scene 1: 0..145 | Scene 2: 130..330 | Scene 3: 315..520
  // Scene 4: 505..735 | Scene 5: 720..885 | Scene 6: 870..1215

  // Scene 4 typing ("I'm not okay.") across global 553..627 (local 48..122)
  const typingTicks = [553, 560, 566, 573, 580, 586, 593, 600, 607, 614, 621];
  // Scene 4 backspacing across global 651..699 (local 146..194)
  const deleteTicks = [651, 656, 661, 666, 671, 676, 681, 686, 691, 696];

  return (
    <>
      {/* Primary Narration Voiceover */}
      <Sequence from={0} layout="none">
        <Audio src={staticFile('audio/narration.mp3')} volume={1} />
      </Sequence>

      {/* --- SCENE 1: HOOK (0..130) --- */}
      <SfxEvent
        src="audio/sfx/hit.wav"
        from={2}
        durationInFrames={26}
        volume={0.2}
        fadeOutFrames={10}
      />
      <SfxEvent
        src="audio/sfx/open.wav"
        from={82}
        durationInFrames={16}
        volume={0.14}
        playbackRate={0.95}
      />

      {/* --- SCENE 2: CARRYING EVERYONE'S WEIGHT (130..315) --- */}
      <SfxEvent
        src="audio/sfx/whoosh.wav"
        from={128}
        durationInFrames={16}
        volume={0.18}
      />
      <SfxEvent
        src="audio/sfx/drop.wav"
        from={152}
        durationInFrames={12}
        volume={0.18}
        playbackRate={1.02}
      />
      <SfxEvent
        src="audio/sfx/drop.wav"
        from={172}
        durationInFrames={12}
        volume={0.18}
        playbackRate={0.94}
      />
      <SfxEvent
        src="audio/sfx/bell_impact.wav"
        from={226}
        durationInFrames={54}
        volume={0.19}
        playbackRate={0.92}
        fadeOutFrames={24}
      />

      {/* --- SCENE 3: STRONG MASK (315..505) --- */}
      <SfxEvent
        src="audio/sfx/whoosh.wav"
        from={313}
        durationInFrames={16}
        volume={0.18}
      />
      <SfxEvent
        src="audio/sfx/pop.wav"
        from={333}
        durationInFrames={12}
        volume={0.18}
        playbackRate={1.04}
      />
      <SfxEvent
        src="audio/sfx/pop.wav"
        from={383}
        durationInFrames={12}
        volume={0.17}
        playbackRate={0.96}
      />
      <SfxEvent
        src="audio/sfx/pop.wav"
        from={427}
        durationInFrames={12}
        volume={0.17}
        playbackRate={0.9}
      />
      <SfxEvent
        src="audio/sfx/glass.wav"
        from={436}
        durationInFrames={16}
        volume={0.16}
        playbackRate={0.88}
      />

      {/* --- SCENE 4: NIGHTS WITH PHONE (505..720) --- */}
      <SfxEvent
        src="audio/sfx/whoosh.wav"
        from={503}
        durationInFrames={16}
        volume={0.18}
      />
      <SfxEvent
        src="audio/sfx/open.wav"
        from={523}
        durationInFrames={14}
        volume={0.16}
      />
      {/* Organic typing keystrokes */}
      {typingTicks.map((t, i) => (
        <SfxEvent
          key={`type-${t}`}
          src="audio/sfx/pluck.wav"
          from={t}
          durationInFrames={6}
          volume={0.11}
          playbackRate={0.95 + (i % 4) * 0.04}
        />
      ))}
      {/* Organic backspace/delete keystrokes */}
      {deleteTicks.map((t, i) => (
        <SfxEvent
          key={`del-${t}`}
          src="audio/sfx/back.wav"
          from={t}
          durationInFrames={6}
          volume={0.13}
          playbackRate={1.06 - (i % 3) * 0.05}
        />
      ))}

      {/* --- SCENE 5: LEARNED HURT LESSON (720..870) --- */}
      <SfxEvent
        src="audio/sfx/whoosh.wav"
        from={718}
        durationInFrames={16}
        volume={0.18}
      />
      <SfxEvent
        src="audio/sfx/open.wav"
        from={732}
        durationInFrames={14}
        volume={0.15}
      />
      <SfxEvent
        src="audio/sfx/glass.wav"
        from={754}
        durationInFrames={16}
        volume={0.16}
      />
      <SfxEvent
        src="audio/sfx/bong.wav"
        from={794}
        durationInFrames={14}
        volume={0.2}
        playbackRate={0.85}
      />

      {/* --- SCENE 6: SMILE, EXHAUSTED, JUST NOTICE (870..1215) --- */}
      <SfxEvent
        src="audio/sfx/whoosh.wav"
        from={868}
        durationInFrames={16}
        volume={0.16}
      />
      <SfxEvent
        src="audio/sfx/drop.wav"
        from={882}
        durationInFrames={12}
        volume={0.16}
      />
      <SfxEvent
        src="audio/sfx/pop.wav"
        from={902}
        durationInFrames={12}
        volume={0.17}
      />
      <SfxEvent
        src="audio/sfx/minimize.wav"
        from={968}
        durationInFrames={20}
        volume={0.17}
      />
      <SfxEvent
        src="audio/sfx/glass.wav"
        from={1045}
        durationInFrames={20}
        volume={0.15}
        playbackRate={0.84}
        fadeOutFrames={10}
      />
      <SfxEvent
        src="audio/sfx/bell_impact.wav"
        from={1130}
        durationInFrames={64}
        volume={0.16}
        playbackRate={0.82}
        fadeOutFrames={32}
      />
    </>
  );
};
