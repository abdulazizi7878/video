import { THEME } from './theme';

export const LAYOUT = {
    // Mode: Full-frame cinematic spatial presenter (no split screen)
    mode: 'spatial-presenter',
    
    // Canvas dimensions (Full vertical 9:16)
    canvas: {
        width: 1080,
        height: 1920,
        perspective: 1200,
        perspectiveOrigin: '50% 45%',
    },

    // Presenter camera footage settings
    presenter: {
        videoSrc: 'camera/speaker.mp4',
        fullFrame: true,
        fit: 'cover',
        // Studio cinematic color grading
        grading: {
            contrast: 1.04,
            brightness: 1.02,
            saturate: 1.05,
        },
        // Spatial anchor coordinates (derived from camera framing)
        anchors: {
            overhead: { x: 540, y: 220 },      // Prime space above head
            leftFlank: { x: 260, y: 640 },     // Space to the left of cheek / shoulder
            rightFlank: { x: 820, y: 640 },    // Space to the right of cheek / shoulder
            lowerLeft: { x: 220, y: 1100 },    // Beside lower torso
            lowerRight: { x: 860, y: 1100 },   // Beside lower torso
        },
        // Depth planes in 3D z-space (in pixels)
        depthPlanes: {
            deepBackground: -400,
            behindPresenter: -160,
            presenterPlane: 0,
            foreMidground: 120,
            foreClose: 280,
        },
    },

    // Atmospheric lighting & lens effects
    atmosphere: {
        enableGlow: true,
        enableVignette: true,
        enableLensGlint: true,
        enableParallax: true,
    },
};
