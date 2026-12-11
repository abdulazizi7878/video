import { loadFont as loadBebasNeue } from '@remotion/google-fonts/BebasNeue';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';

const bebas = loadBebasNeue('normal', {
  weights: ['400'],
  subsets: ['latin'],
});

const inter = loadInter('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

export const PSYCH_CANVAS = {
  width: 1920,
  height: 1080,
  fps: 30,
  // Helper so layouts can adapt cleanly to 9:16 portrait later
  isPortrait: (width, height) => height > width,
  stageScale: (width, height) => (height > width ? width / 1200 : width / 1920),
};

export const PSYCH_COLORS = {
  // Stage & Depth
  bg: '#0B0B0E',
  vignetteEdge: 'rgba(0, 0, 0, 0.82)',
  floorSpotlight: 'rgba(255, 255, 255, 0.065)',
  floorRing: 'rgba(255, 255, 255, 0.14)',

  // Characters
  protagonist: '#F5F5F7',
  protagonistShadow: 'rgba(255, 255, 255, 0.45)',
  secondary: '#74747E',
  secondaryShadow: 'rgba(130, 130, 145, 0.25)',
  faceDetail: '#121216',
  huggingSleeve: '#52525C',

  // Emotional Accent (Warm Amber/Gold)
  amber: '#E8A838',
  amberGlow: 'rgba(232, 168, 56, 0.48)',
  amberSoft: 'rgba(232, 168, 56, 0.14)',

  // Environment Props (thin-stroke minimal vector)
  propStroke: 'rgba(255, 255, 255, 0.35)',
  propStrokeStrong: 'rgba(255, 255, 255, 0.55)',
  propStrokeDim: 'rgba(255, 255, 255, 0.16)',
  propFill: '#121216',
  propFillDark: '#0D0D11',

  // UI & Bubbles
  bubbleBg: '#0D0D11',
  bubbleBorderExternal: '#F5F5F7',
  bubbleBorderThought: '#E8A838',
  captionText: '#D8D8DF',
  captionHighlight: '#FFFFFF',
  captionGlow: 'rgba(255, 255, 255, 0.45)',
  captionHighlightGlow: 'rgba(255, 255, 255, 0.72)',
};

export const PSYCH_FONTS = {
  display: bebas.fontFamily,
  body: inter.fontFamily,
};

export const PSYCH_SPRINGS = {
  smooth: { damping: 16, stiffness: 120, mass: 0.9 },
  bubble: { damping: 14, stiffness: 150, mass: 0.75 },
  gesture: { damping: 15, stiffness: 115, mass: 0.85 },
  cloud: { damping: 16, stiffness: 110, mass: 1.0 },
};

export const PSYCH_FILTERS = {
  protagonistGlow: 'drop-shadow(0 0 12px rgba(255, 255, 255, 0.45))',
  secondaryGlow: 'drop-shadow(0 0 8px rgba(130, 130, 145, 0.25))',
  amberGlow: 'drop-shadow(0 0 10px rgba(232, 168, 56, 0.45))',
  whiteBubbleGlow: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.22))',
  amberBubbleGlow: 'drop-shadow(0 0 12px rgba(232, 168, 56, 0.32))',
  lampGlow: 'drop-shadow(0 0 18px rgba(255, 255, 255, 0.18))',
};
