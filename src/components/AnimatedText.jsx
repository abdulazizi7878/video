import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../styles/theme';

export const AnimatedText = ({
    text,
    highlightWords = [],
    delay = 0,
    fontSize = 44,
    fontWeight = 700,
    color = THEME.colors.textPrimary,
    align = 'center',
    isEthiopic = false,
    maxWidth = 960,
    style = {},
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const f = Math.max(0, frame - delay);

    const progress = spring({
        frame: f,
        fps,
        config: { damping: 160, stiffness: 130 },
    });

    const opacity = interpolate(f, [0, 10], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    const translateY = interpolate(progress, [0, 1], [24, 0]);

    const renderStyledText = () => {
        if (!highlightWords || highlightWords.length === 0) {
            return text;
        }

        const regexParts = highlightWords.map((hw) => hw.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
        const regex = new RegExp(`(${regexParts.join('|')})`, 'g');
        const parts = text.split(regex);

        return parts.map((part, index) => {
            const matched = highlightWords.find((hw) => hw.word === part);
            if (matched) {
                return (
                    <span
                        key={index}
                        style={{
                            color: matched.color || THEME.colors.jsYellow,
                            fontWeight: 800,
                        }}
                    >
                        {part}
                    </span>
                );
            }
            return <React.Fragment key={index}>{part}</React.Fragment>;
        });
    };

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: align === 'center' ? 'center' : align === 'left' ? 'flex-start' : 'flex-end',
                maxWidth,
                opacity,
                transform: `translateY(${translateY}px)`,
                ...style,
            }}
        >
            <div
                style={{
                    fontFamily: isEthiopic ? THEME.fonts.ethiopic : THEME.fonts.display,
                    fontSize,
                    fontWeight,
                    lineHeight: isEthiopic ? 1.48 : 1.15,
                    color,
                    textAlign: align,
                }}
            >
                {renderStyledText()}
            </div>
        </div>
    );
};
