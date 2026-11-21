import React from 'react';
import { useCurrentFrame } from 'remotion';
import { THEME, WIDTH, HEIGHT } from '../styles/theme';
import { LAYOUT } from '../styles/layout';
import { CameraSection } from './CameraSection';

export const SplitScreenLayout = ({
    topContent,
    bottomContent,
    accentColor = THEME.colors.jsYellow,
    layoutConfig = LAYOUT,
}) => {
    const frame = useCurrentFrame();

    // 1. Calculate section heights dynamically from global split ratio
    const splitRatio = layoutConfig?.splitRatio ?? 0.52;
    const topHeight = Math.round(HEIGHT * splitRatio);
    const bottomHeight = HEIGHT - topHeight;

    // 2. Responsive scaling for the top section:
    // When the user adjusts splitRatio, the top section scales its content proportionally
    // to fit the available height, eliminating the need to modify individual scenes.
    const refHeight = layoutConfig?.topSection?.referenceHeight || 950;
    const autoScale = layoutConfig?.topSection?.autoScale ?? true;
    const maxScale = layoutConfig?.topSection?.maxScale || 1.0;
    const scale = autoScale ? Math.min(maxScale, topHeight / refHeight) : 1.0;

    const divider = layoutConfig?.divider || {};
    const dividerThickness = divider.thickness || 3;

    // Global reel progress 0% to 100% across 1800 frames
    const overallProgress = Math.min(100, Math.max(0, (frame / 1800) * 100));

    return (
        <div
            style={{
                position: 'relative',
                width: WIDTH,
                height: HEIGHT,
                backgroundColor: THEME.colors.bgPrimary,
                overflow: 'hidden',
            }}
        >
            {/* Global Top HUD Header */}
            <div
                style={{
                    position: 'absolute',
                    top: 20,
                    left: 48,
                    right: 48,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontFamily: THEME.fonts.mono,
                    fontSize: 16,
                    letterSpacing: 2,
                    color: 'rgba(255, 255, 255, 0.55)',
                    zIndex: 35,
                    pointerEvents: 'none',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div
                        style={{
                            width: 9,
                            height: 9,
                            borderRadius: '50%',
                            backgroundColor: accentColor,
                            boxShadow: `0 0 12px ${accentColor}`,
                        }}
                    />
                    <span>JAVASCRIPT ECOSYSTEM</span>
                </div>
                <div style={{ color: THEME.colors.jsYellow, fontWeight: 700 }}>
                    60 FPS • 4K READY
                </div>
            </div>

            {/* TOP SECTION: Tech Explainer Scenes */}
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: WIDTH,
                    height: topHeight,
                    overflow: 'hidden',
                    backgroundColor: THEME.colors.bgPrimary,
                    zIndex: 2,
                }}
            >
                {/* Scaled Scene Viewport */}
                <div
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        width: WIDTH,
                        height: refHeight,
                        transform: `translate(-50%, -50%) scale(${scale})`,
                        transformOrigin: 'center center',
                    }}
                >
                    {topContent}
                </div>
            </div>

            {/* DIVIDER LINE WITH GLOW & CENTER HUD PILL */}
            <div
                style={{
                    position: 'absolute',
                    top: topHeight - Math.floor(dividerThickness / 2),
                    left: 0,
                    right: 0,
                    height: dividerThickness,
                    backgroundColor: accentColor,
                    boxShadow: divider.glow ? `0 0 18px ${accentColor}, 0 0 35px ${accentColor}66` : 'none',
                    zIndex: 25,
                }}
            >
                {divider.showCenterPill && (
                    <div
                        style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            padding: '4px 20px',
                            borderRadius: 999,
                            backgroundColor: '#07090E',
                            border: `1.5px solid ${accentColor}`,
                            fontFamily: THEME.fonts.mono,
                            fontSize: 12,
                            fontWeight: 800,
                            color: accentColor,
                            letterSpacing: 2,
                            whiteSpace: 'nowrap',
                            boxShadow: `0 0 20px ${accentColor}44, 0 4px 15px rgba(0,0,0,0.8)`,
                        }}
                    >
                        {divider.pillLabel || 'JAVASCRIPT // CAM FEED'}
                    </div>
                )}
            </div>

            {/* BOTTOM SECTION: Replaceable Camera Video / Speaker Feed */}
            <div
                style={{
                    position: 'absolute',
                    top: topHeight,
                    left: 0,
                    width: WIDTH,
                    height: bottomHeight,
                    overflow: 'hidden',
                    backgroundColor: '#07090E',
                    zIndex: 2,
                }}
            >
                {bottomContent || <CameraSection accentColor={accentColor} />}
            </div>

            {/* Global Bottom Social Progress Bar */}
            <div
                style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 5,
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    zIndex: 40,
                }}
            >
                <div
                    style={{
                        width: `${overallProgress}%`,
                        height: '100%',
                        background: `linear-gradient(90deg, ${THEME.colors.jsYellow} 0%, ${accentColor} 100%)`,
                        boxShadow: `0 0 12px ${accentColor}`,
                    }}
                />
            </div>
        </div>
    );
};
