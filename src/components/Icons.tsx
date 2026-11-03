// Color Drift — Premium SVG Icon System
// All custom icons — NO emojis. Stroke-based, 24x24 grid, stroke-width 2, round caps/joins
// Default color: #EAEAEA

import { memo } from 'react';
import type { ReactNode } from 'react';

interface IconProps {
    size?: number;
    color?: string;
    className?: string;
}

const defaults = { size: 24, color: '#EAEAEA' };

// ─── Play ───
export const PlayIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M6 4l14 8-14 8V4z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
));

// ─── Classic Mode (Crosshair/Target) ───
export const ClassicIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2" />
        <circle cx="12" cy="12" r="4" stroke={color} strokeWidth="2" />
        <line x1="12" y1="2" x2="12" y2="5" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="19" x2="12" y2="22" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="2" y1="12" x2="5" y2="12" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="19" y1="12" x2="22" y2="12" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
));

// ─── Blitz Mode (Lightning) ───
export const BlitzIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
));

// ─── Zen Mode (Lotus/Meditation) ───
export const ZenIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M12 21c0-4-3-7-7-8 4-1 7-4 7-8 0 4 3 7 7 8-4 1-7 4-7 8z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="13" r="2" stroke={color} strokeWidth="1.5" />
    </svg>
));

// ─── Pause ───
export const PauseIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <rect x="6" y="5" width="4" height="14" rx="1" fill={color} />
        <rect x="14" y="5" width="4" height="14" rx="1" fill={color} />
    </svg>
));

// ─── Home ───
export const HomeIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 22V12h6v10" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
));

// ─── Rank (Shield) ───
export const RankIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M12 3l7 4v5c0 4.5-3 8.5-7 9.5-4-1-7-5-7-9.5V7l7-4z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
));

// ─── Stats (Bar Chart) ───
export const StatsIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <line x1="5" y1="20" x2="5" y2="14" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="10" y1="20" x2="10" y2="8" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="15" y1="20" x2="15" y2="11" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="20" y1="20" x2="20" y2="5" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
));

// ─── Reverse (Swap Arrows) ───
export const ReverseIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M7 16l-4-4 4-4" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 12h14" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <path d="M17 8l4 4-4 4" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M21 12H7" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
));

// ─── Slow Time (Hourglass) ───
export const SlowTimeIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M6 2h12" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <path d="M6 22h12" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <path d="M7 2v4l5 6-5 6v4h10v-4l-5-6 5-6V2" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
));

// ─── Double or Nothing (Dice) ───
export const DiceIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <rect x="3" y="3" width="18" height="18" rx="3" stroke={color} strokeWidth="2" />
        <circle cx="8.5" cy="8.5" r="1" fill={color} />
        <circle cx="15.5" cy="8.5" r="1" fill={color} />
        <circle cx="12" cy="12" r="1" fill={color} />
        <circle cx="8.5" cy="15.5" r="1" fill={color} />
        <circle cx="15.5" cy="15.5" r="1" fill={color} />
    </svg>
));

// ─── Heart (Life) ───
export const HeartIcon = memo(({ size = defaults.size, color = defaults.color, className = '', filled = false }: IconProps & { filled?: boolean }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : 'none'} className={`icon ${className}`}>
        <path d="M12 21C12 21 4 15 4 9.5C4 6.46 6.46 4 9.5 4C10.96 4 12 5 12 5C12 5 13.04 4 14.5 4C17.54 4 20 6.46 20 9.5C20 15 12 21 12 21Z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
));

// ─── Back Arrow ───
export const BackIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M15 18l-6-6 6-6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
));

// ─── Close (X) ───
export const CloseIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M18 6L6 18" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <path d="M6 6l12 12" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
));

// ─── Sound On ───
export const SoundOnIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M11 5L6 9H3v6h3l5 4V5z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15.5 8.5a4 4 0 010 7" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <path d="M18 5a8 8 0 010 14" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
));

// ─── Sound Off ───
export const SoundOffIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M11 5L6 9H3v6h3l5 4V5z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="22" y1="9" x2="16" y2="15" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="16" y1="9" x2="22" y2="15" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
));

// ─── Trophy ───
export const TrophyIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M8 2h8v10a4 4 0 01-8 0V2z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 4h2a2 2 0 012 2v1a4 4 0 01-4 4" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 4H6a2 2 0 00-2 2v1a4 4 0 004 4" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="12" y1="14" x2="12" y2="18" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <path d="M8 22h8" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <path d="M10 18h4" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
));

// ─── Fire (Combo) ───
export const FireIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M12 2c0 4-4 6-4 10a6 6 0 0012 0c0-4-4-6-4-10-1 2-3 3-4 0z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 22a3 3 0 01-3-3c0-2 3-4 3-4s3 2 3 4a3 3 0 01-3 3z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
));

// ─── Ticket (Continue Token) ───
export const TicketIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M2 9V6a2 2 0 012-2h16a2 2 0 012 2v3a2 2 0 000 4v3a2 2 0 01-2 2H4a2 2 0 01-2-2v-3a2 2 0 000-4z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="9" y1="4" x2="9" y2="20" stroke={color} strokeWidth="2" strokeLinecap="round" strokeDasharray="2 3" />
    </svg>
));

// ─── Lock ───
export const LockIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <rect x="5" y="11" width="14" height="10" rx="2" stroke={color} strokeWidth="2" />
        <path d="M8 11V7a4 4 0 018 0v4" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="16" r="1.5" fill={color} />
    </svg>
));

// ─── Gift (Daily Bonus) ───
export const GiftIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <rect x="3" y="8" width="18" height="4" rx="1" stroke={color} strokeWidth="2" />
        <rect x="5" y="12" width="14" height="9" rx="1" stroke={color} strokeWidth="2" />
        <line x1="12" y1="8" x2="12" y2="21" stroke={color} strokeWidth="2" />
        <path d="M12 8C12 8 12 4 9 3s-4 2-3 3 3 2 6 2" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 8c0 0 0-4 3-5s4 2 3 3-3 2-6 2" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
));

// ─── Check ───
export const CheckIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M5 12l5 5L20 7" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
));

// ─── Warning (Reverse Alert) ───
export const WarningIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M12 3L2 21h20L12 3z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="12" y1="9" x2="12" y2="14" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="17.5" r="0.8" fill={color} />
    </svg>
));

// ─── Ad (TV/Screen) ───
export const AdIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <rect x="3" y="4" width="18" height="13" rx="2" stroke={color} strokeWidth="2" />
        <path d="M10 10l4 2.5-4 2.5V10z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="8" y1="21" x2="16" y2="21" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="17" x2="12" y2="21" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
));

// ═══════════════════════════════════════
//  NEW ICONS — Replacing ALL emojis
// ═══════════════════════════════════════

// ─── Crown (Master/King rank) ───
export const CrownIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M3 18h18l-2-12-4 4-3-6-3 6-4-4-2 12z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="3" y1="21" x2="21" y2="21" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
));

// ─── Star (Score/Achievement) ───
export const StarIcon = memo(({ size = defaults.size, color = defaults.color, className = '', filled = false }: IconProps & { filled?: boolean }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : 'none'} className={`icon ${className}`}>
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.27 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
));

// ─── Diamond (Premium/Prestige) ───
export const DiamondIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M6 3h12l4 7-10 12L2 10l4-7z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 10h20" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <path d="M12 22L8 10l4-7 4 7-4 12z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
));

// ─── Gamepad (Play Games) ───
export const GamepadIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M6 11h4M8 9v4" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <circle cx="15" cy="10" r="1" fill={color} />
        <circle cx="18" cy="13" r="1" fill={color} />
        <path d="M2 12c0-3 2-6 6-6h8c4 0 6 3 6 6s-1.5 7-4 8c-1 .4-2-.5-3-2H9c-1 1.5-2 2.4-3 2-2.5-1-4-5-4-8z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
));

// ─── Palette (Themes) ───
export const PaletteIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.3-.5-.8-.5-1.2 0-1.1.9-2 2-2h2.4c3 0 5.6-2.5 5.6-5.5C22 5.9 17.5 2 12 2z" stroke={color} strokeWidth="2" />
        <circle cx="7.5" cy="11" r="1.5" fill={color} />
        <circle cx="10" cy="7" r="1.5" fill={color} />
        <circle cx="15" cy="7" r="1.5" fill={color} />
        <circle cx="17.5" cy="11" r="1.5" fill={color} />
    </svg>
));

// ─── Calendar (Season/Weekly) ───
export const CalendarIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <rect x="3" y="4" width="18" height="18" rx="2" stroke={color} strokeWidth="2" />
        <line x1="3" y1="10" x2="21" y2="10" stroke={color} strokeWidth="2" />
        <line x1="8" y1="2" x2="8" y2="6" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="16" y1="2" x2="16" y2="6" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
));

// ─── Shield Badge (Privacy/Security) ───
export const ShieldBadgeIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M12 3L4 7v5c0 5.5 3.5 10 8 11 4.5-1 8-5.5 8-11V7l-8-4z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
));

// ─── Clipboard (Missions/Tasks) ───
export const ClipboardIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <rect x="5" y="4" width="14" height="18" rx="2" stroke={color} strokeWidth="2" />
        <path d="M9 2h6v3a1 1 0 01-1 1h-4a1 1 0 01-1-1V2z" stroke={color} strokeWidth="2" />
        <line x1="9" y1="10" x2="15" y2="10" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="9" y1="14" x2="13" y2="14" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
));

// ─── Timer (Clock/Countdown) ───
export const TimerIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <circle cx="12" cy="13" r="9" stroke={color} strokeWidth="2" />
        <line x1="12" y1="9" x2="12" y2="13" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="13" x2="15" y2="15" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="10" y1="2" x2="14" y2="2" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
));

// ─── Medal Bronze ───
export const MedalBronzeIcon = memo(({ size = defaults.size, color = '#CD7F32', className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <circle cx="12" cy="14" r="7" stroke={color} strokeWidth="2" />
        <circle cx="12" cy="14" r="3.5" stroke={color} strokeWidth="1.5" />
        <path d="M8 2l4 8" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <path d="M16 2l-4 8" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
));

// ─── Medal Silver ───
export const MedalSilverIcon = memo(({ size = defaults.size, color = '#C0C0C0', className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <circle cx="12" cy="14" r="7" stroke={color} strokeWidth="2" />
        <circle cx="12" cy="14" r="3.5" stroke={color} strokeWidth="1.5" />
        <path d="M8 2l4 8" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <path d="M16 2l-4 8" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <path d="M10 13l2 2 2-2" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
));

// ─── Medal Gold ───
export const MedalGoldIcon = memo(({ size = defaults.size, color = '#FFD700', className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <circle cx="12" cy="14" r="7" stroke={color} strokeWidth="2" />
        <path d="M12 10l1.5 3h3.2l-2.6 2 1 3-3.1-2-3.1 2 1-3-2.6-2h3.2z" fill={color} opacity="0.3" stroke={color} strokeWidth="1" />
        <path d="M8 2l4 8" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <path d="M16 2l-4 8" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
));

// ─── Seedling (Rookie rank) ───
export const SeedlingIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M12 22V10" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <path d="M7 14c0-3 2-5 5-5 3 0 5 2 5 5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 10c0-4 3-7 7-7-1 4-4 7-7 7z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 12c0-3-2.5-5.5-5.5-5.5C7 9 9 12 12 12z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
));

// ─── Crosshair (Focused rank) ───
export const CrosshairIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <circle cx="12" cy="12" r="8" stroke={color} strokeWidth="2" />
        <circle cx="12" cy="12" r="3" stroke={color} strokeWidth="2" />
        <line x1="12" y1="2" x2="12" y2="6" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="18" x2="12" y2="22" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="2" y1="12" x2="6" y2="12" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="18" y1="12" x2="22" y2="12" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
));

// ─── Bolt (Skilled rank) ───
export const BoltIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" fill={color} opacity="0.2" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
));

// ─── Refresh (Reverse/Swap) ───
export const RefreshIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M4 4v5h5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 20v-5h-5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 9a9 9 0 0115.3-4.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <path d="M20 15a9 9 0 01-15.3 4.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
));

// ─── Shuffle (Random swap) ───
export const ShuffleIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M2 18h3.5c2 0 3.5-1 4.5-3l2-4c1-2 2.5-3 4.5-3H20" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <path d="M2 6h3.5c2 0 3.5 1 4.5 3" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <path d="M16 18h4" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <path d="M18 5l2 3-2 3" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18 15l2 3-2 3" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
));

// ─── Target Check (Correct/Success) ───
export const TargetCheckIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2" />
        <path d="M8 12l3 3 5-6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
));

// ─── Celebration (Party/All Done) ───
export const CelebrationIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M4 22L10 8l6 8-12 6z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 5l1-2" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <path d="M19 9l2-1" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <path d="M18 4l1 1" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <circle cx="17" cy="14" r="1" fill={color} />
        <circle cx="20" cy="6" r="1" fill={color} />
    </svg>
));

// ─── Share (External link/Share) ───
export const ShareIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <circle cx="18" cy="5" r="3" stroke={color} strokeWidth="2" />
        <circle cx="6" cy="12" r="3" stroke={color} strokeWidth="2" />
        <circle cx="18" cy="19" r="3" stroke={color} strokeWidth="2" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
));

// ─── Camera (Screenshot/Share) ───
export const CameraIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2v11z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="13" r="4" stroke={color} strokeWidth="2" />
    </svg>
));

// ─── Stadium (Veteran badge) ───
export const StadiumIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <ellipse cx="12" cy="9" rx="10" ry="5" stroke={color} strokeWidth="2" />
        <path d="M2 9v6c0 2.8 4.5 5 10 5s10-2.2 10-5V9" stroke={color} strokeWidth="2" />
        <line x1="12" y1="4" x2="12" y2="2" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="2" x2="10" y2="3" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="2" x2="14" y2="3" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
));

// ─── Ocean Wave (Theme) ───
export const WaveIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <path d="M2 12c2-2 4-4 6-4s4 4 6 4 4-4 6-4" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <path d="M2 17c2-2 4-4 6-4s4 4 6 4 4-4 6-4" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
    </svg>
));

// ─── Sun (Sunset Theme) ───
export const SunIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <circle cx="12" cy="12" r="5" stroke={color} strokeWidth="2" />
        <line x1="12" y1="1" x2="12" y2="3" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="21" x2="12" y2="23" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="1" y1="12" x2="3" y2="12" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="21" y1="12" x2="23" y2="12" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
));

// ─── Galaxy (Stars/Space Theme) ───
export const GalaxyIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <circle cx="12" cy="12" r="2" fill={color} />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke={color} strokeWidth="1.5" transform="rotate(-30 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke={color} strokeWidth="1.5" transform="rotate(30 12 12)" />
        <circle cx="5" cy="5" r="1" fill={color} opacity="0.5" />
        <circle cx="19" cy="8" r="0.8" fill={color} opacity="0.5" />
        <circle cx="17" cy="19" r="0.6" fill={color} opacity="0.5" />
    </svg>
));

// ─── Neon Circle (Neon Theme) ───
export const NeonIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <circle cx="12" cy="12" r="8" stroke={color} strokeWidth="2" />
        <circle cx="12" cy="12" r="4" stroke={color} strokeWidth="1.5" opacity="0.6" />
        <circle cx="12" cy="12" r="1.5" fill={color} />
    </svg>
));

// ─── Circle Dot (Default/Classic Theme) ───
export const CircleDotIcon = memo(({ size = defaults.size, color = defaults.color, className = '' }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`icon ${className}`}>
        <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2" />
        <circle cx="12" cy="12" r="3" fill={color} />
    </svg>
));

// ═══════════════════════════════════════
//  Rank Icon Renderer — maps rank ID to SVG icon
// ═══════════════════════════════════════

export function RankSvgIcon({ rankId, size = 16, color = '#EAEAEA' }: { rankId: string; size?: number; color?: string }): ReactNode {
    switch (rankId) {
        case 'rookie':   return <SeedlingIcon size={size} color={color} />;
        case 'focused':  return <CrosshairIcon size={size} color={color} />;
        case 'skilled':  return <BoltIcon size={size} color={color} />;
        case 'elite':    return <FireIcon size={size} color={color} />;
        case 'master':   return <CrownIcon size={size} color={color} />;
        default:         return <CircleDotIcon size={size} color={color} />;
    }
}

// ═══════════════════════════════════════
//  Theme Icon Renderer — maps theme ID to SVG icon
// ═══════════════════════════════════════

export function ThemeSvgIcon({ themeId, size = 18, color = '#EAEAEA' }: { themeId: string; size?: number; color?: string }): ReactNode {
    switch (themeId) {
        case 'default':  return <CircleDotIcon size={size} color={color} />;
        case 'neon':     return <NeonIcon size={size} color={color} />;
        case 'ocean':    return <WaveIcon size={size} color={color} />;
        case 'sunset':   return <SunIcon size={size} color={color} />;
        case 'galaxy':   return <GalaxyIcon size={size} color={color} />;
        case 'gold':     return <CrownIcon size={size} color={color} />;
        case 'diamond':  return <DiamondIcon size={size} color={color} />;
        default:         return <CircleDotIcon size={size} color={color} />;
    }
}

// ═══════════════════════════════════════
//  Mission Icon Renderer — maps mission emoji to SVG icon
// ═══════════════════════════════════════

export function MissionSvgIcon({ missionId, size = 18, color = '#EAEAEA' }: { missionId: string; size?: number; color?: string }): ReactNode {
    switch (missionId) {
        case 'play5':
        case 'play3':     return <GamepadIcon size={size} color={color} />;
        case 'combo10':
        case 'combo25':   return <FireIcon size={size} color={color} />;
        case 'reverse3':  return <RefreshIcon size={size} color={color} />;
        case 'correct20': return <TargetCheckIcon size={size} color={color} />;
        case 'perfect1':  return <DiamondIcon size={size} color={color} />;
        case 'score500':  return <StarIcon size={size} color={color} />;
        default:          return <StarIcon size={size} color={color} />;
    }
}

// ═══════════════════════════════════════
//  Badge Icon Renderer — maps badge ID to SVG icon
// ═══════════════════════════════════════

export function BadgeSvgIcon({ badgeId, size = 20, color = '#EAEAEA' }: { badgeId: string; size?: number; color?: string }): ReactNode {
    switch (badgeId) {
        case 'reverse_10':   return <RefreshIcon size={size} color={color} />;
        case 'reverse_50':   return <ShuffleIcon size={size} color={color} />;
        case 'combo_25':     return <FireIcon size={size} color={color} />;
        case 'combo_50':     return <DiamondIcon size={size} color={color} />;
        case 'precision_5':  return <CrosshairIcon size={size} color={color} />;
        case 'streak_7':     return <CalendarIcon size={size} color={color} />;
        case 'games_100':    return <StadiumIcon size={size} color={color} />;
        case 'speed_demon':  return <BoltIcon size={size} color={color} />;
        case 'zen_master':   return <ZenIcon size={size} color={color} />;
        default:             return <StarIcon size={size} color={color} />;
    }
}
