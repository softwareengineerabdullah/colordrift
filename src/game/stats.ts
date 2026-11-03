// Color Drift - Stats & Achievements Module

import type { LifetimeStats, BadgeDefinition, BadgeId } from './types';

// --- Default Stats ---

export const DEFAULT_LIFETIME_STATS: LifetimeStats = {
    totalGames: 0,
    totalCorrect: 0,
    totalWrong: 0,
    bestCombo: 0,
    totalCombo: 0,
    comboSessions: 0,
    reverseAttempts: 0,
    reverseSuccess: 0,
    classicHighScore: 0,
    blitzHighScore: 0,
    totalPlayTimeMs: 0,
    dailyStreak: 0,
    lastPlayDate: null,
    perfectGames: 0,
    consecutivePerfects: 0,
    zenHighScore: 0,
};

// --- Badge Definitions ---

export const BADGES: BadgeDefinition[] = [
    {
        id: 'reverse_10',
        icon: '🔄',
        label: { tr: 'Ters Başlangıç', en: 'Reverse Starter' },
        desc: { tr: '10 ters turu başarıyla tamamla', en: 'Complete 10 reverse rounds' },
        check: (s) => s.reverseSuccess >= 10,
    },
    {
        id: 'reverse_50',
        icon: '🔀',
        label: { tr: 'Ters Usta', en: 'Reverse Master' },
        desc: { tr: '50 ters turu başarıyla tamamla', en: 'Complete 50 reverse rounds' },
        check: (s) => s.reverseSuccess >= 50,
    },
    {
        id: 'combo_25',
        icon: '🔥',
        label: { tr: 'Combo Avcısı', en: 'Combo Hunter' },
        desc: { tr: '25 combo yap', en: 'Reach 25 combo' },
        check: (s) => s.bestCombo >= 25,
    },
    {
        id: 'combo_50',
        icon: '💎',
        label: { tr: 'Combo Ustası', en: 'Combo Master' },
        desc: { tr: '50 combo yap', en: 'Reach 50 combo' },
        check: (s) => s.bestCombo >= 50,
    },
    {
        id: 'precision_5',
        icon: '🎯',
        label: { tr: 'Keskin Nişancı', en: 'Precision Player' },
        desc: { tr: '5 oyunu hatasız bitir', en: 'Finish 5 games with no mistakes' },
        check: (s) => s.consecutivePerfects >= 5,
    },
    {
        id: 'streak_7',
        icon: '📅',
        label: { tr: 'Haftalık Seri', en: 'Weekly Streak' },
        desc: { tr: '7 gün üst üste oyna', en: 'Play 7 days in a row' },
        check: (s) => s.dailyStreak >= 7,
    },
    {
        id: 'games_100',
        icon: '🏟️',
        label: { tr: 'Veteran', en: 'Veteran' },
        desc: { tr: '100 oyun oyna', en: 'Play 100 games' },
        check: (s) => s.totalGames >= 100,
    },
    {
        id: 'speed_demon',
        icon: '⚡',
        label: { tr: 'Hız Şeytanı', en: 'Speed Demon' },
        desc: { tr: 'Blitz modda 2000+ skor yap', en: 'Score 2000+ in Blitz mode' },
        check: (s) => s.blitzHighScore >= 2000,
    },
    {
        id: 'zen_master',
        icon: '🧘',
        label: { tr: 'Zen Ustası', en: 'Zen Master' },
        desc: { tr: 'Zen modda 1000+ skor yap', en: 'Score 1000+ in Zen mode' },
        check: (s) => s.zenHighScore >= 1000,
    },
];

// --- Check for new badges ---

export function checkNewBadges(stats: LifetimeStats, currentBadges: BadgeId[]): BadgeId | null {
    for (const badge of BADGES) {
        if (!currentBadges.includes(badge.id) && badge.check(stats)) {
            return badge.id;
        }
    }
    return null;
}

// --- Update daily streak ---

export function updateDailyStreak(stats: LifetimeStats): LifetimeStats {
    const today = new Date().toDateString();

    if (stats.lastPlayDate === today) {
        return stats; // Already played today
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const wasYesterday = stats.lastPlayDate === yesterday.toDateString();

    return {
        ...stats,
        dailyStreak: wasYesterday ? stats.dailyStreak + 1 : 1,
        lastPlayDate: today,
    };
}

// --- Computed stats ---

export function getAverageCombo(stats: LifetimeStats): number {
    if (stats.comboSessions === 0) return 0;
    return Math.round(stats.totalCombo / stats.comboSessions);
}

export function getReverseRate(stats: LifetimeStats): number {
    if (stats.reverseAttempts === 0) return 0;
    return Math.round((stats.reverseSuccess / stats.reverseAttempts) * 100);
}

// --- Haptic Feedback (Production mobile) ---

export function hapticLight() {
    if ('vibrate' in navigator) {
        navigator.vibrate(10);
    }
}

export function hapticMedium() {
    if ('vibrate' in navigator) {
        navigator.vibrate(25);
    }
}

export function hapticHeavy() {
    if ('vibrate' in navigator) {
        navigator.vibrate([15, 30, 15]);
    }
}
