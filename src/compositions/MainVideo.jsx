import React from 'react';
import { Audio, staticFile, useCurrentFrame } from 'remotion';
import { THEME } from '../styles/theme';
import { SpatialPresenterLayout } from '../components/SpatialPresenterLayout';
import { ProjectSoundTrack } from '../components/SoundEffects';
import { HookScene } from '../scenes/HookScene';
import { WebsiteScene } from '../scenes/WebsiteScene';
import { MobileScene } from '../scenes/MobileScene';
import { BackendScene } from '../scenes/BackendScene';
import { RemotionScene } from '../scenes/RemotionScene';
import { DesktopOutroScene } from '../scenes/DesktopOutroScene';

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
                src={staticFile('audio/speaker.mp3')}
                volume={1}
            />
        </SafeAudioErrorBoundary>
    );
};

export const MainVideo = () => {
    const frame = useCurrentFrame();

    // Dynamic accent color across the 4080 frames (136.0s)
    let accentColor = THEME.colors.jsYellow;
    if (frame >= THEME.scenes.websites.start && frame < THEME.scenes.websites.end) {
        accentColor = THEME.colors.cyanAccent;
    } else if (frame >= THEME.scenes.mobile.start && frame < THEME.scenes.mobile.end) {
        accentColor = THEME.colors.emeraldAccent;
    } else if (frame >= THEME.scenes.backend.start && frame < THEME.scenes.backend.end) {
        accentColor = THEME.colors.nodeGreen;
    } else if (frame >= THEME.scenes.remotion.start && frame < THEME.scenes.remotion.end) {
        accentColor = THEME.colors.violetAccent;
    } else if (frame >= THEME.scenes.desktopOutro.start) {
        accentColor = THEME.colors.jsYellow;
    }

    // Background Spatial Layer: Graphics that exist behind the presenter's body
    const backgroundScenes = (
        <>
            <HookScene layer="background" />
            <WebsiteScene layer="background" />
            <MobileScene layer="background" />
            <BackendScene layer="background" />
            <RemotionScene layer="background" />
            <DesktopOutroScene layer="background" />
        </>
    );

    // Foreground Spatial Layer: 3D Graphics that float around, beside, and in front of the presenter
    const foregroundScenes = (
        <>
            <HookScene layer="foreground" />
            <WebsiteScene layer="foreground" />
            <MobileScene layer="foreground" />
            <BackendScene layer="foreground" />
            <RemotionScene layer="foreground" />
            <DesktopOutroScene layer="foreground" />
        </>
    );

    return (
        <div
            style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                backgroundColor: '#07080C',
                overflow: 'hidden',
            }}
        >
            <NarrationAudio />
            <ProjectSoundTrack />
            <SpatialPresenterLayout
                accentColor={accentColor}
                backgroundContent={backgroundScenes}
                foregroundContent={foregroundScenes}
            />
        </div>
    );
};
