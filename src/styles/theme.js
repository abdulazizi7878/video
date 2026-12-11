export const FPS = 30;
export const DURATION_IN_SECONDS = 136; // 136 seconds (matched to verified speaker audio 135.86s + breathing room)
export const DURATION_IN_FRAMES = FPS * DURATION_IN_SECONDS; // 4080 frames
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const THEME = {
    colors: {
        // Sophisticated Light Theme Base Palette
        bgPrimary: '#F8F9FB',        // Warm soft ivory / off-white canvas
        bgElevated: '#FFFFFF',       // Clean white surface
        surface: '#FFFFFF',          // Card & container surface
        surfaceLight: '#F1F5F9',     // Subtle slate tint for sections/headers
        surfaceBorder: 'rgba(15, 23, 42, 0.08)',      // Refined light border
        surfaceBorderGlow: 'rgba(15, 23, 42, 0.14)',  // Subtle contrast border
        
        // Brand accents with rich contrast for light backgrounds
        jsYellow: '#EAB308',         // Rich golden amber (crisp & readable on light)
        jsYellowLight: '#FDE047',
        jsYellowSoft: 'rgba(234, 179, 8, 0.12)',
        jsYellowGlow: 'rgba(234, 179, 8, 0.30)',

        cyanAccent: '#0284C7',       // Rich sky cyan with strong contrast
        cyanGlow: 'rgba(2, 132, 199, 0.20)',
        
        emeraldAccent: '#059669',    // Vibrant emerald
        emeraldGlow: 'rgba(5, 150, 105, 0.20)',
        
        nodeGreen: '#16A34A',        // Node.js green
        nodeGreenGlow: 'rgba(22, 163, 74, 0.20)',

        violetAccent: '#7C3AED',     // Deep violet / purple
        violetGlow: 'rgba(124, 58, 237, 0.20)',

        roseAccent: '#E11D48',
        roseGlow: 'rgba(225, 29, 72, 0.20)',

        // Typography: Dark charcoal & slate for maximum legibility
        textPrimary: '#0F172A',      // Dark slate charcoal
        textSecondary: '#475569',    // Refined slate
        textMuted: '#94A3B8',        // Subtle gray
    },
    fonts: {
        display: "'Inter', system-ui, -apple-system, sans-serif",
        ethiopic: "'Noto Sans Ethiopic', 'Inter', system-ui, sans-serif",
        mono: "'JetBrains Mono', 'Fira Code', 'SF Mono', monospace",
    },
    shadows: {
        glowYellow: '0 12px 35px rgba(234, 179, 8, 0.25)',
        glowCyan: '0 12px 35px rgba(2, 132, 199, 0.20)',
        glowEmerald: '0 12px 35px rgba(5, 150, 105, 0.20)',
        glowViolet: '0 12px 35px rgba(124, 58, 237, 0.20)',
        cardLarge: '0 20px 45px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.04)',
        cardSoft: '0 10px 25px rgba(15, 23, 42, 0.05), 0 1px 3px rgba(15, 23, 42, 0.03)',
    },
    // Exact narration-aligned scene frame windows at 30 FPS across 4080 frames (136.0s)
    scenes: {
        hook: { start: 0, end: 540 },              // 0s – 18.0s (540 frames) - One language for Web, Mobile, Backend, Video, Desktop
        websites: { start: 540, end: 1050 },       // 18.0s – 35.0s (510 frames) - JS, React frontend, Next.js full-stack
        mobile: { start: 1050, end: 2265 },        // 35.0s – 75.5s (1215 frames) - React Native, Kotlin contrast, Expo cross-platform & Web
        backend: { start: 2265, end: 3120 },       // 75.5s – 104.0s (855 frames) - Node.js runtime, REST APIs, Auth & Verification
        remotion: { start: 3120, end: 3555 },      // 104.0s – 118.5s (435 frames) - Code-driven video creation with Remotion
        desktopOutro: { start: 3555, end: 4080 },  // 118.5s – 136.0s (525 frames) - Electron desktop applications & Outro Follow CTA
    },
};
