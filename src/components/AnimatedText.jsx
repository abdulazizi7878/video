import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../styles/theme';

export const AnimatedText = ({
    tag,
    tagColor,
    text,
    highlightWords = [],
    delay = 0,
    fontSize = 44,
    fontWeight = 700,
    color = THEME.colors.textPrimary,
    align = 'center',
    isEthiopic = true,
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

    const translateY = interpolate(progress, [0, 1], [32, 0]);

    // Highlight keywords in text if provided
    const renderStyledText = () => {
        if (!highlightWords || highlightWords.length === 0) {
            return text;
        }

        // Split text by highlight words safely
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
                            textShadow: `0 0 20px ${matched.color || THEME.colors.jsYellow}66`,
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
            {tag && (
                <div
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '6px 18px',
                        borderRadius: 999,
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        border: `1px solid ${tagColor || THEME.colors.jsYellow}55`,
                        fontFamily: THEME.fonts.mono,
                        fontSize: 16,
                        fontWeight: 700,
                        letterSpacing: 1.5,
                        color: tagColor || THEME.colors.jsYellow,
                        marginBottom: 18,
                        textTransform: 'uppercase',
                        boxShadow: `0 0 18px ${tagColor || THEME.colors.jsYellow}22`,
                    }}
                >
                    <span
                        style={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            backgroundColor: tagColor || THEME.colors.jsYellow,
                        }}
                    />
                    {tag}
                </div>
            )}

            <div
                style={{
                    fontFamily: isEthiopic ? THEME.fonts.ethiopic : THEME.fonts.display,
                    fontSize,
                    fontWeight,
                    lineHeight: isEthiopic ? 1.48 : 1.15,
                    color,
                    textAlign: align,
                    textShadow: '0 4px 18px rgba(0, 0, 0, 0.7)',
                }}
            >
                {renderStyledText()}
            </div>
        </div>
    );
};
