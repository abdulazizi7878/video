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
import { THEME } from '../styles/theme';

/**
 * Master volume presets designed to sit comfortably behind narration.
 * Narration remains at volume 1.0, while SFX are mixed at 0.12 - 0.35.
 */
export const SFX_VOLUMES = {
    micro: 0.12,   // subtle clicks, shutter, typing
    subtle: 0.20,  // UI toggles, switches, telemetry cues
    normal: 0.28,  // whooshes, page turns, card entrances
    accent: 0.35,  // dings, notifications, hero reveals
};

/**
 * Map of semantic sound effect names to @remotion/sfx assets
 */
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
 * Plays a sound effect at an exact frame offset.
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
 * Declarative multi-event sound track:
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

/**
 * Master Project Soundtrack:
 * Precisely aligned with the 4080-frame narration timeline and visual triggers.
 */
export const ProjectSoundTrack = () => {
    const { scenes } = THEME;

    const cues = [
        // Camera Viewfinder initialization
        { at: 2, type: 'shutter', volume: SFX_VOLUMES.micro },

        // --- SCENE 1: HOOK (0–540) ---
        { at: scenes.hook.start + 0, type: 'whoosh', volume: SFX_VOLUMES.normal },
        { at: scenes.hook.start + 18, type: 'whip', volume: SFX_VOLUMES.subtle },
        { at: scenes.hook.start + 120, type: 'switch', volume: SFX_VOLUMES.subtle }, // Web satellite
        { at: scenes.hook.start + 170, type: 'switch', volume: SFX_VOLUMES.subtle }, // Mobile satellite
        { at: scenes.hook.start + 220, type: 'switch', volume: SFX_VOLUMES.subtle }, // Backend satellite
        { at: scenes.hook.start + 270, type: 'switch', volume: SFX_VOLUMES.subtle }, // Video satellite
        { at: scenes.hook.start + 330, type: 'ding', volume: SFX_VOLUMES.accent },   // Desktop satellite & full constellation

        // --- SCENE 2: WEB DEVELOPMENT, REACT & NEXT.JS (540–1050) ---
        { at: scenes.websites.start + 0, type: 'pageTurn', volume: SFX_VOLUMES.normal },
        { at: scenes.websites.start + 20, type: 'switch', volume: SFX_VOLUMES.subtle },
        { at: scenes.websites.start + 100, type: 'whoosh', volume: SFX_VOLUMES.normal }, // Browser reveal
        { at: scenes.websites.start + 140, type: 'click', volume: SFX_VOLUMES.subtle },
        { at: scenes.websites.start + 320, type: 'ding', volume: SFX_VOLUMES.accent },   // Next.js fullstack dock

        // --- SCENE 3: MOBILE, REACT NATIVE & EXPO (1050–2265) ---
        { at: scenes.mobile.start + 0, type: 'whoosh', volume: SFX_VOLUMES.normal },
        { at: scenes.mobile.start + 30, type: 'switch', volume: SFX_VOLUMES.subtle },
        { at: scenes.mobile.start + 330, type: 'pageTurn', volume: SFX_VOLUMES.normal }, // Kotlin vs Swift contrast
        { at: scenes.mobile.start + 630, type: 'whip', volume: SFX_VOLUMES.normal },     // Expo single codebase unification
        { at: scenes.mobile.start + 680, type: 'ding', volume: SFX_VOLUMES.accent },     // Dual sync preview
        { at: scenes.mobile.start + 930, type: 'switch', volume: SFX_VOLUMES.subtle },   // Universal Web expansion

        // --- SCENE 4: BACKEND & NODE.JS (2265–3120) ---
        { at: scenes.backend.start + 0, type: 'pageTurn', volume: SFX_VOLUMES.normal },
        { at: scenes.backend.start + 25, type: 'switch', volume: SFX_VOLUMES.subtle },
        { at: scenes.backend.start + 315, type: 'whoosh', volume: SFX_VOLUMES.normal },  // REST API pipeline
        { at: scenes.backend.start + 350, type: 'click', volume: SFX_VOLUMES.subtle },
        { at: scenes.backend.start + 555, type: 'ding', volume: SFX_VOLUMES.accent },    // Security verification shield

        // --- SCENE 5: REMOTION (3120–3555) ---
        { at: scenes.remotion.start + 0, type: 'whoosh', volume: SFX_VOLUMES.normal },
        { at: scenes.remotion.start + 35, type: 'click', volume: SFX_VOLUMES.subtle },   // Scrubber engage
        { at: scenes.remotion.start + 120, type: 'ding', volume: SFX_VOLUMES.accent },

        // --- SCENE 6: DESKTOP & OUTRO (3555–4080) ---
        { at: scenes.desktopOutro.start + 0, type: 'pageTurn', volume: SFX_VOLUMES.normal },
        { at: scenes.desktopOutro.start + 30, type: 'switch', volume: SFX_VOLUMES.subtle },
        { at: scenes.desktopOutro.start + 315, type: 'whip', volume: SFX_VOLUMES.normal }, // Outro finale converge
        { at: scenes.desktopOutro.start + 345, type: 'ding', volume: SFX_VOLUMES.accent }, // Follow for more pill
    ];

    return <SoundTrack cues={cues} />;
};
