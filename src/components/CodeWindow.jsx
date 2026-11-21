import React from 'react';
import { THEME } from '../styles/theme';

export const CodeWindow = ({
    title = 'VideoComposition.jsx',
    breadcrumb = 'src > compositions > VideoComposition.jsx',
    lines = [],
    width = 920,
    height = 440,
    activeLine = 2,
    style = {},
}) => {
    return (
        <div
            style={{
                width,
                height,
                borderRadius: 24,
                backgroundColor: 'rgba(11, 14, 23, 0.95)',
                border: '1.5px solid rgba(255, 255, 255, 0.1)',
                boxShadow: '0 25px 70px rgba(0, 0, 0, 0.7), 0 0 35px rgba(247, 223, 30, 0.1)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                backdropFilter: 'blur(16px)',
                ...style,
            }}
        >
            {/* Window title bar & tabs */}
            <div
                style={{
                    height: 50,
                    padding: '0 20px',
                    backgroundColor: '#090B12',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                {/* Traffic buttons */}
                <div style={{ display: 'flex', gap: 8 }}>
                    <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
                    <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
                    <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#27C93F' }} />
                </div>

                {/* Active Tab */}
                <div
                    style={{
                        padding: '6px 18px',
                        borderRadius: 8,
                        backgroundColor: 'rgba(255, 255, 255, 0.06)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        fontFamily: THEME.fonts.mono,
                        fontSize: 15,
                        color: THEME.colors.textPrimary,
                    }}
                >
                    <span style={{ color: THEME.colors.cyanAccent }}>⚛</span>
                    <span>{title}</span>
                </div>

                <div style={{ fontFamily: THEME.fonts.mono, fontSize: 13, color: THEME.colors.textMuted }}>
                    UTF-8 • JSX
                </div>
            </div>

            {/* Breadcrumb line */}
            <div
                style={{
                    padding: '8px 24px',
                    backgroundColor: 'rgba(255, 255, 255, 0.02)',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                    fontFamily: THEME.fonts.mono,
                    fontSize: 13,
                    color: THEME.colors.textMuted,
                }}
            >
                {breadcrumb}
            </div>

            {/* Code lines container */}
            <div
                style={{
                    flex: 1,
                    padding: '20px 24px',
                    fontFamily: THEME.fonts.mono,
                    fontSize: 21,
                    lineHeight: 1.65,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                    overflow: 'hidden',
                }}
            >
                {lines.map((line, index) => {
                    const isCurrent = index + 1 === activeLine;
                    return (
                        <div
                            key={index}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 20,
                                padding: '4px 12px',
                                borderRadius: 8,
                                backgroundColor: isCurrent ? 'rgba(247, 223, 30, 0.08)' : 'transparent',
                                borderLeft: isCurrent ? `3px solid ${THEME.colors.jsYellow}` : '3px solid transparent',
                            }}
                        >
                            <span
                                style={{
                                    color: isCurrent ? THEME.colors.jsYellow : THEME.colors.textMuted,
                                    width: 30,
                                    userSelect: 'none',
                                    fontSize: 16,
                                    textAlign: 'right',
                                }}
                            >
                                {index + 1}
                            </span>
                            <span style={{ color: line.color || THEME.colors.textPrimary, flex: 1 }}>
                                {line.text}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
