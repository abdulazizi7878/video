import { THEME } from './theme';

export const LAYOUT = {
    // Global split ratio: percentage of total vertical height (1920px) allocated to the top section.
    // e.g. 0.50 = 50/50 split (960px / 960px)
    //      0.52 = 52/48 split (998px / 922px) [Recommended default for optimal social video framing]
    //      0.55 = 55/45 split (1056px / 864px)
    splitRatio: 0.52,

    // Top Section (Tech Explainer Scenes) configuration
    topSection: {
        // Natural target design height that scenes were authored for
        referenceHeight: 1000,
        // When true, SplitScreenLayout automatically scales scenes proportionally
        // to fit whatever splitRatio is set, eliminating the need to adjust individual scenes.
        autoScale: true,
        // Maximum allowed scale factor to avoid excessive upscaling
        maxScale: 1.0,
    },

    // Bottom Section (Camera / Speaker Video) configuration
    bottomSection: {
        // Path to camera video file inside public/ (e.g. public/camera/speaker.mp4)
        videoSrc: 'camera/speaker.mp4',
        // Speaker metadata displayed on the lower-third overlay
        speaker: {
            name: 'Alex Rivers',
            title: 'Full-Stack Developer',
            handle: '@alexrivers.dev',
            showOverlay: true,
        },
        // Visual styling for camera viewport
        hud: {
            showRecIndicator: true,
            showAudioMeter: true,
            showViewfinderBrackets: true,
        },
    },

    // Divider Line between Top and Bottom sections
    divider: {
        thickness: 3,
        glow: true,
        showCenterPill: true,
        pillLabel: 'JAVASCRIPT // CAM FEED',
    },
};
