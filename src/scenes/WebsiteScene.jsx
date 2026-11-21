import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../styles/theme';
import { SceneTransition } from '../components/SceneTransition';
import { AnimatedText } from '../components/AnimatedText';
import { BrowserWindow } from '../components/BrowserWindow';
import { TechBadge } from '../components/TechBadge';

export const WebsiteScene = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const localFrame = Math.max(0, frame - THEME.scenes.websites.start);

    // Spring entrance for browser window
    const browserSpring = spring({
        frame: localFrame,
        fps,
        config: { damping: 18, stiffness: 120 },
    });

    const morphProgress = interpolate(localFrame, [20, 100], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return (
        <SceneTransition
            startFrame={THEME.scenes.websites.start}
            endFrame={THEME.scenes.websites.end}
        >
            <AnimatedText
                tag="02 // WEB DEVELOPMENT"
                tagColor={THEME.colors.cyanAccent}
                text="ያ ቋንቋ JavaScript ነው። በReact እና Next.js ውብ እና ፈጣን ዌብሳይቶችን መገንባት ትችላለህ።"
                highlightWords={[
                    { word: 'JavaScript', color: THEME.colors.jsYellow },
                    { word: 'React', color: THEME.colors.cyanAccent },
                    { word: 'Next.js', color: '#FFFFFF' },
                    { word: 'ፈጣን ዌብሳይቶችን', color: THEME.colors.emeraldAccent },
                ]}
                fontSize={38}
                fontWeight={700}
                style={{ marginBottom: 20 }}
            />

            {/* Framework Badges */}
            <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
                <TechBadge
                    icon="react"
                    label="React 19"
                    accentColor={THEME.colors.cyanAccent}
                    size="medium"
                />
                <TechBadge
                    icon="nextjs"
                    label="Next.js 15"
                    accentColor="#FFFFFF"
                    size="medium"
                />
                <TechBadge
                    icon="js"
                    label="Turbopack"
                    accentColor={THEME.colors.jsYellow}
                    size="medium"
                />
            </div>

            {/* Interactive Browser Window */}
            <div
                style={{
                    transform: `scale(${interpolate(browserSpring, [0, 1], [0.94, 1])})`,
                    opacity: interpolate(localFrame, [0, 12], [0, 1], {
                        extrapolateLeft: 'clamp',
                        extrapolateRight: 'clamp',
                    }),
                }}
            >
                <BrowserWindow
                    width={940}
                    height={580}
                    url="universe.nextjs.org"
                    morphProgress={morphProgress}
                />
            </div>
        </SceneTransition>
    );
};
