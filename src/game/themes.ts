// Color Drift — Theme System
// Defines visual themes with unlock requirements (score milestones + ad views)

export interface ThemeColors {
    cardGlow: string;        // Glow shadow around cards
    cardBorder: string;      // Card border color
    bgTint: string;          // Background tint overlay
    accentColor: string;     // UI accent color
    particleColor: string;   // Particle/confetti color
}

export interface ThemeDefinition {
    id: string;
    name: { tr: string; en: string };
    emoji: string;
    minScore: number;         // Score required to start unlocking
    adsRequired: number;      // Rewarded ads required to fully unlock
    colors: ThemeColors;
    isPrestij: boolean;       // Prestij themes don't require ads (earned by skill)
}

// ═══ Theme Definitions ═══

export const THEMES: ThemeDefinition[] = [
    {
        id: 'default',
        name: { tr: 'Klasik', en: 'Classic' },
        emoji: '⚪',
        minScore: 0,
        adsRequired: 0,
        colors: {
            cardGlow: 'rgba(255,255,255,0.08)',
            cardBorder: 'rgba(255,255,255,0.12)',
            bgTint: 'transparent',
            accentColor: '#EAEAEA',
            particleColor: '#EAEAEA',
        },
        isPrestij: false,
    },
    {
        id: 'neon',
        name: { tr: 'Neon', en: 'Neon' },
        emoji: '💚',
        minScore: 500,
        adsRequired: 3,
        colors: {
            cardGlow: 'rgba(0,255,136,0.25)',
            cardBorder: 'rgba(0,255,136,0.4)',
            bgTint: 'rgba(0,255,136,0.03)',
            accentColor: '#00ff88',
            particleColor: '#00ff88',
        },
        isPrestij: false,
    },
    {
        id: 'ocean',
        name: { tr: 'Okyanus', en: 'Ocean' },
        emoji: '🌊',
        minScore: 1000,
        adsRequired: 5,
        colors: {
            cardGlow: 'rgba(0,136,255,0.25)',
            cardBorder: 'rgba(0,136,255,0.4)',
            bgTint: 'rgba(0,136,255,0.03)',
            accentColor: '#0088ff',
            particleColor: '#0088ff',
        },
        isPrestij: false,
    },
    {
        id: 'sunset',
        name: { tr: 'Gün Batımı', en: 'Sunset' },
        emoji: '🌅',
        minScore: 2000,
        adsRequired: 5,
        colors: {
            cardGlow: 'rgba(255,107,53,0.25)',
            cardBorder: 'rgba(255,107,53,0.4)',
            bgTint: 'rgba(255,107,53,0.03)',
            accentColor: '#ff6b35',
            particleColor: '#ff6b35',
        },
        isPrestij: false,
    },
    {
        id: 'galaxy',
        name: { tr: 'Galaksi', en: 'Galaxy' },
        emoji: '🌌',
        minScore: 3000,
        adsRequired: 7,
        colors: {
            cardGlow: 'rgba(155,89,182,0.3)',
            cardBorder: 'rgba(155,89,182,0.45)',
            bgTint: 'rgba(155,89,182,0.03)',
            accentColor: '#9b59b6',
            particleColor: '#9b59b6',
        },
        isPrestij: false,
    },
    {
        id: 'gold',
        name: { tr: 'Altın', en: 'Gold' },
        emoji: '👑',
        minScore: 5000,
        adsRequired: 10,
        colors: {
            cardGlow: 'rgba(255,215,0,0.3)',
            cardBorder: 'rgba(255,215,0,0.45)',
            bgTint: 'rgba(255,215,0,0.03)',
            accentColor: '#ffd700',
            particleColor: '#ffd700',
        },
        isPrestij: false,
    },
    {
        id: 'diamond',
        name: { tr: 'Elmas', en: 'Diamond' },
        emoji: '💎',
        minScore: 10000,
        adsRequired: 0,
        colors: {
            cardGlow: 'rgba(185,242,255,0.35)',
            cardBorder: 'rgba(185,242,255,0.5)',
            bgTint: 'rgba(185,242,255,0.04)',
            accentColor: '#b9f2ff',
            particleColor: '#b9f2ff',
        },
        isPrestij: true,
    },
];

// ═══ Helper Functions ═══

export function getThemeById(id: string): ThemeDefinition {
    return THEMES.find(t => t.id === id) || THEMES[0];
}

export function isThemeUnlocked(
    theme: ThemeDefinition,
    highScore: number,
    themeProgress: Record<string, number>
): boolean {
    if (theme.id === 'default') return true;
    if (highScore < theme.minScore) return false;
    const adsWatched = themeProgress[theme.id] || 0;
    return adsWatched >= theme.adsRequired;
}

export function canStartUnlocking(theme: ThemeDefinition, highScore: number): boolean {
    return highScore >= theme.minScore;
}

export function getThemeAdProgress(themeId: string, themeProgress: Record<string, number>): number {
    return themeProgress[themeId] || 0;
}

// ═══ Streak Multiplier (co-located for simplicity) ═══

export function getStreakMultiplier(streak: number): number {
    if (streak >= 30) return 1.5;
    if (streak >= 14) return 1.3;
    if (streak >= 7) return 1.2;
    if (streak >= 3) return 1.1;
    return 1.0;
}

export function getStreakLabel(streak: number): string {
    if (streak >= 30) return '👑';
    if (streak >= 14) return '🔥🔥🔥';
    if (streak >= 7) return '🔥🔥';
    if (streak >= 3) return '🔥';
    return '';
}
