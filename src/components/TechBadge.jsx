import React from 'react';
import { THEME } from '../styles/theme';

export const TechIcon = ({ name, size = 28, color }) => {
    switch (name) {
        case 'js':
            return (
                <div
                    style={{
                        width: size,
                        height: size,
                        borderRadius: size * 0.22,
                        backgroundColor: color || THEME.colors.jsYellow,
                        color: '#07080C',
                        fontFamily: THEME.fonts.display,
                        fontWeight: 900,
                        fontSize: size * 0.52,
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'flex-end',
                        padding: size * 0.08,
                        boxSizing: 'border-box',
                        lineHeight: 1,
                    }}
                >
                    JS
                </div>
            );
        case 'react':
        case 'reactnative':
            return (
                <svg width={size} height={size} viewBox="-11.5 -10.23174 23 20.46348">
                    <circle cx="0" cy="0" r="2.05" fill={color || THEME.colors.cyanAccent} />
                    <g stroke={color || THEME.colors.cyanAccent} strokeWidth="1" fill="none">
                        <ellipse rx="11" ry="4.2" />
                        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                    </g>
                </svg>
            );
        case 'nextjs':
            return (
                <svg width={size} height={size} viewBox="0 0 180 180" fill="none">
                    <mask id="mask0" mask-type="alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180">
                        <circle cx="90" cy="90" r="90" fill="black" />
                    </mask>
                    <g mask="url(#mask0)">
                        <circle cx="90" cy="90" r="90" fill="#000000" stroke="rgba(255,255,255,0.3)" strokeWidth="6" />
                        <path
                            d="M149.508 157.086L69.6055 54H54V125.97H66.8249V69.9572L139.799 164.717C143.208 162.378 146.452 159.824 149.508 157.086Z"
                            fill="url(#paint0_linear)"
                        />
                        <rect x="115" y="54" width="12.8" height="72" fill="url(#paint1_linear)" />
                    </g>
                    <defs>
                        <linearGradient id="paint0_linear" x1="109" y1="116.5" x2="144.5" y2="160.5" gradientUnits="userSpaceOnUse">
                            <stop stopColor="white" />
                            <stop offset="1" stopColor="white" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="paint1_linear" x1="121" y1="54" x2="120.799" y2="106.875" gradientUnits="userSpaceOnUse">
                            <stop stopColor="white" />
                            <stop offset="1" stopColor="white" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                </svg>
            );
        case 'expo':
            return (
                <svg width={size} height={size} viewBox="0 0 24 24" fill={color || THEME.colors.emeraldAccent}>
                    <path d="M12 2L1 21h22L12 2zm0 4.2L19.4 19H4.6L12 6.2z" />
                </svg>
            );
        case 'nodejs':
            return (
                <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
                    <path
                        d="M12 2L3 7.2v10.4L12 22.8l9-5.2V7.2L12 2z"
                        fill="rgba(34, 197, 94, 0.15)"
                        stroke={color || THEME.colors.nodeGreen}
                        strokeWidth="1.8"
                    />
                    <path
                        d="M12 6.5L6.5 9.7v5.6L12 18.5l5.5-3.2V9.7L12 6.5z"
                        fill={color || THEME.colors.nodeGreen}
                    />
                </svg>
            );
        case 'remotion':
            return (
                <div
                    style={{
                        width: size,
                        height: size,
                        borderRadius: size * 0.28,
                        background: 'linear-gradient(135deg, #0B84F3 0%, #00D2FF 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 0 16px rgba(0, 210, 255, 0.4)',
                    }}
                >
                    <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="white">
                        <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                </div>
            );
        case 'electron':
            return (
                <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || THEME.colors.violetAccent} strokeWidth="1.5">
                    <circle cx="12" cy="12" r="2.5" fill={color || THEME.colors.violetAccent} stroke="none" />
                    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
                    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)" />
                    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)" />
                </svg>
            );
        case 'apple':
            return (
                <svg width={size} height={size} viewBox="0 0 24 24" fill={color || '#FFFFFF'}>
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.38c.62-.75 1.04-1.8 0.93-2.85-.9.04-1.99.6-2.63 1.35-.57.66-1.06 1.73-.93 2.76 1 .08 2.02-.51 2.63-1.26z" />
                </svg>
            );
        case 'android':
            return (
                <svg width={size} height={size} viewBox="0 0 24 24" fill={color || THEME.colors.emeraldAccent}>
                    <path d="M6 18c0 .55.45 1 1 1h1v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h2v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h1c.55 0 1-.45 1-1V8H6v10zM3.5 8C2.67 8 2 8.67 2 9.5v6c0 .83.67 1.5 1.5 1.5S5 16.33 5 15.5v-6C5 8.67 4.33 8 3.5 8zm17 0c-.83 0-1.5.67-1.5 1.5v6c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-6c0-.83-.67-1.5-1.5-1.5zm-4.97-4.84l1.3-1.3c.2-.2.2-.51 0-.71-.2-.2-.51-.2-.71 0l-1.48 1.48C13.85 2.23 12.95 2 12 2c-.96 0-1.86.23-2.66.63L7.85 1.14c-.2-.2-.51-.2-.71 0-.2.2-.2.51 0 .71l1.31 1.31C6.73 4.14 5.5 5.92 5.5 8h13c0-2.08-1.23-3.86-2.97-4.84zM10 6c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm4 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
                </svg>
            );
        default:
            return null;
    }
};

export const TechBadge = ({
    icon,
    label,
    accentColor,
    isPill = true,
    fontSize = 24,
    size = 'medium',
    style = {},
}) => {
    const color = accentColor || THEME.colors.jsYellow;
    const padY = size === 'large' ? 14 : size === 'small' ? 8 : 10;
    const padX = size === 'large' ? 30 : size === 'small' ? 18 : 24;
    const iconSize = size === 'large' ? 32 : size === 'small' ? 20 : 26;

    if (!isPill) {
        return (
            <div
                style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 12,
                    ...style,
                }}
            >
                {icon && <TechIcon name={icon} size={iconSize} color={color} />}
                {label && (
                    <span
                        style={{
                            fontFamily: THEME.fonts.display,
                            fontSize,
                            fontWeight: 800,
                            color,
                        }}
                    >
                        {label}
                    </span>
                )}
            </div>
        );
    }

    return (
        <div
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                padding: `${padY}px ${padX}px`,
                borderRadius: 999,
                backgroundColor: 'rgba(17, 23, 38, 0.85)',
                border: `1.5px solid ${color}88`,
                backdropFilter: 'blur(12px)',
                boxShadow: `0 8px 30px rgba(0, 0, 0, 0.45), 0 0 20px ${color}26`,
                ...style,
            }}
        >
            {icon && <TechIcon name={icon} size={iconSize} color={color} />}
            {label && (
                <span
                    style={{
                        fontFamily: THEME.fonts.display,
                        fontSize,
                        fontWeight: 800,
                        color: THEME.colors.textPrimary,
                        letterSpacing: -0.3,
                    }}
                >
                    {label}
                </span>
            )}
        </div>
    );
};
