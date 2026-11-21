import React from 'react';
import { Audio, Sequence } from 'remotion';
import {
    whoosh,
    whip,
    mouseClick,
    uiSwitch,
    ding,
    pageTurn,
    shutterModern,
} from '@remotion/sfx';

// Master volume presets designed to sit comfortably behind narration
export const SFX_VOLUMES = {
    micro: 0.12,   // very subtle clicks, typing, micro-interactions
    subtle: 0.20,  // UI toggles, switches, ambient cues
    normal: 0.28,  // whooshes, page turns, card entrances
    accent: 0.35,  // dings, notifications, hero reveals
};

// Map of semantic sound effect names to @remotion/sfx assets
export const SFX_ASSETS = {
    whoosh,
    whip,
    click: mouseClick,
    mouseClick,
    switch: uiSwitch,
    uiSwitch,
    ding,
    pageTurn,
    shutter: shutterModern,
    shutterModern,
};

/**
 * Reusable SoundCue component:
 * Mounts a sound effect at an exact frame offset within its parent container.
 */
export const SoundCue = ({
    type = 'whoosh',
    src,
    at = 0,
    volume = SFX_VOLUMES.normal,
    playbackRate = 1,
}) => {
    const audioSrc = src || SFX_ASSETS[type] || whoosh;

    return (
        <Sequence from={at} layout="none">
            <Audio
                src={audioSrc}
                volume={volume}
                playbackRate={playbackRate}
            />
        </Sequence>
    );
};

/**
 * Multi-event sound track helper:
 * Allows defining a list of sound events declaratively:
 * <SoundTrack cues={[{ at: 0, type: 'whoosh' }, { at: 20, type: 'ding', volume: 0.3 }]} />
 */
export const SoundTrack = ({ cues = [] }) => {
    return (
        <>
            {cues.map((cue, index) => (
                <SoundCue
                    key={`${cue.type}-${cue.at}-${index}`}
                    at={cue.at}
                    type={cue.type}
                    src={cue.src}
                    volume={cue.volume ?? SFX_VOLUMES.normal}
                    playbackRate={cue.playbackRate ?? 1}
                />
            ))}
        </>
    );
};
