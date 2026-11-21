import React from 'react';
import { Audio, staticFile, useCurrentFrame } from 'remotion';
import { THEME } from '../styles/theme';
import { GlowBackground } from '../components/GlowBackground';
import { SplitScreenLayout } from '../components/SplitScreenLayout';
import { HookScene } from '../scenes/HookScene';
import { WebsiteScene } from '../scenes/WebsiteScene';
import { MobileScene } from '../scenes/MobileScene';
import { BackendScene } from '../scenes/BackendScene';
import { VideoDesktopScene } from '../scenes/VideoDesktopScene';
import { RevealScene } from '../scenes/RevealScene';
import { EndingScene } from '../scenes/EndingScene';

class SafeAudioErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error) {
        console.warn('Audio failed to load or render:', error);
    }

    render() {
        if (this.state.hasError) {
            return null;
        }
        return this.props.children;
    }
}

const NarrationAudio = () => {
    return (
        <SafeAudioErrorBoundary>
            <Audio
                src={staticFile('audio/narration.mp3')}
                volume={1}
            />
        </SafeAudioErrorBoundary>
    );
};

export const MainVideo = () => {
    const frame = useCurrentFrame();

    // Scene-specific accent color orchestration
    let accentColor = THEME.colors.jsYellow;
    if (frame >= THEME.scenes.websites.start && frame < THEME.scenes.websites.end) {
        accentColor = THEME.colors.cyanAccent;
    } else if (frame >= THEME.scenes.mobile.start && frame < THEME.scenes.mobile.end) {
        accentColor = THEME.colors.emeraldAccent;
    } else if (frame >= THEME.scenes.backend.start && frame < THEME.scenes.backend.end) {
        accentColor = THEME.colors.nodeGreen;
    } else if (frame >= THEME.scenes.videoDesktop.start && frame < THEME.scenes.videoDesktop.end) {
        accentColor = THEME.colors.violetAccent;
    } else if (frame >= THEME.scenes.reveal.start && frame < THEME.scenes.reveal.end) {
        accentColor = THEME.colors.cyanAccent;
    } else if (frame >= THEME.scenes.ending.start) {
        accentColor = THEME.colors.jsYellow;
    }

    // Technology Explainer Scenes (rendered inside the top section of SplitScreenLayout)
    const topScenes = (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <GlowBackground accentColor={accentColor} />
            <HookScene />
            <WebsiteScene />
            <MobileScene />
            <BackendScene />
            <VideoDesktopScene />
            <RevealScene />
            <EndingScene />
        </div>
    );

    return (
        <div
            style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                backgroundColor: THEME.colors.bgPrimary,
                overflow: 'hidden',
            }}
        >
            <NarrationAudio />
            <SplitScreenLayout
                topContent={topScenes}
                accentColor={accentColor}
            />
        </div>
    );
};
