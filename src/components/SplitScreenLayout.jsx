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

    const splitRatio = layoutConfig?.splitRatio ?? 0.52;
    const topHeight = Math.round(HEIGHT * splitRatio);
    const bottomHeight = HEIGHT - topHeight;

    const refHeight = layoutConfig?.topSection?.referenceHeight || 950;
    const autoScale = layoutConfig?.topSection?.autoScale ?? true;
    const maxScale = layoutConfig?.topSection?.maxScale || 1.0;
    const scale = autoScale ? Math.min(maxScale, topHeight / refHeight) : 1.0;

    const divider = layoutConfig?.divider || {};
    const dividerThickness = divider.thickness || 2;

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

            {/* DIVIDER LINE */}
            <div
                style={{
                    position: 'absolute',
                    top: topHeight - Math.floor(dividerThickness / 2),
                    left: 0,
                    right: 0,
                    height: dividerThickness,
                    backgroundColor: accentColor,
                    boxShadow: divider.glow ? `0 0 14px ${accentColor}66, 0 0 24px ${accentColor}33` : 'none',
                    zIndex: 25,
                }}
            />

            {/* BOTTOM SECTION: Camera / Speaker Feed */}
            <div
                style={{
                    position: 'absolute',
                    top: topHeight,
                    left: 0,
                    width: WIDTH,
                    height: bottomHeight,
                    overflow: 'hidden',
                    backgroundColor: THEME.colors.surfaceLight,
                    zIndex: 2,
                }}
            >
                {bottomContent || <CameraSection accentColor={accentColor} />}
            </div>
        </div>
    );
};
