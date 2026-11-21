export const FPS = 30;
export const DURATION_IN_SECONDS = 60;
export const DURATION_IN_FRAMES = FPS * DURATION_IN_SECONDS; // 1800
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const THEME = {
    colors: {
        bgPrimary: '#05070B',
        bgElevated: '#0B0F19',
        surface: '#111726',
        surfaceLight: '#182033',
        surfaceBorder: 'rgba(255, 255, 255, 0.08)',
        surfaceBorderGlow: 'rgba(255, 255, 255, 0.18)',
        
        // Brand accents
        jsYellow: '#F7DF1E',
        jsYellowLight: '#FFF275',
        jsYellowSoft: 'rgba(247, 223, 30, 0.14)',
        jsYellowGlow: 'rgba(247, 223, 30, 0.45)',

        cyanAccent: '#38BDF8',
        cyanGlow: 'rgba(56, 189, 248, 0.4)',
        
        emeraldAccent: '#34D399',
        emeraldGlow: 'rgba(52, 211, 153, 0.4)',
        
        nodeGreen: '#22C55E',
        nodeGreenGlow: 'rgba(34, 197, 94, 0.4)',

        violetAccent: '#A78BFA',
        violetGlow: 'rgba(167, 139, 250, 0.4)',

        roseAccent: '#F43F5E',
        roseGlow: 'rgba(244, 63, 94, 0.4)',

        textPrimary: '#F8FAFC',
        textSecondary: '#94A3B8',
        textMuted: '#64748B',
    },
    fonts: {
        display: "'Inter', system-ui, -apple-system, sans-serif",
        ethiopic: "'Noto Sans Ethiopic', 'Inter', system-ui, sans-serif",
        mono: "'JetBrains Mono', 'Fira Code', 'SF Mono', monospace",
    },
    shadows: {
        glowYellow: '0 0 60px rgba(247, 223, 30, 0.35)',
        glowCyan: '0 0 60px rgba(56, 189, 248, 0.35)',
        glowEmerald: '0 0 60px rgba(52, 211, 153, 0.35)',
        glowViolet: '0 0 60px rgba(167, 139, 250, 0.35)',
        cardLarge: '0 30px 80px rgba(0, 0, 0, 0.65), 0 0 1px rgba(255, 255, 255, 0.15)',
    },
    // Exact scene frame windows at 30 FPS
    scenes: {
        hook: { start: 0, end: 240 },             // 0–8s (240 frames)
        websites: { start: 240, end: 510 },       // 8–17s (270 frames)
        mobile: { start: 510, end: 810 },         // 17–27s (300 frames)
        backend: { start: 810, end: 1110 },       // 27–37s (300 frames)
        videoDesktop: { start: 1110, end: 1410 }, // 37–47s (300 frames)
        reveal: { start: 1410, end: 1650 },       // 47–55s (240 frames)
        ending: { start: 1650, end: 1800 },       // 55–60s (150 frames)
    },
};
