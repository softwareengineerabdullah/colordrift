// Color Drift — Season Challenge System
// Haftalık hedefler ile oyuncu bağlılığını artır

import type { SeasonState, SeasonTier, SeasonReward } from './types';

// --- Week ID ---

function getWeekId(): string {
    const now = new Date();
    const jan1 = new Date(now.getFullYear(), 0, 1);
    const dayOfYear = Math.floor((now.getTime() - jan1.getTime()) / 86400000);
    const weekNum = Math.ceil((dayOfYear + jan1.getDay() + 1) / 7);
    return `${now.getFullYear()}-W${String(weekNum).padStart(2, '0')}`;
}

// --- Season Rewards (tier targets) ---

export function getSeasonRewards(): SeasonReward[] {
    return [
        {
            tier: 'bronze', target: 3000, emoji: '🥉',
            reward: { type: 'token', amount: 2 },
            label: { tr: '2 Token', en: '2 Tokens' },
        },
        {
            tier: 'silver', target: 8000, emoji: '🥈',
            reward: { type: 'token', amount: 5 },
            label: { tr: '5 Token + Çark', en: '5 Tokens + Spin' },
        },
        {
            tier: 'gold', target: 15000, emoji: '🥇',
            reward: { type: 'token', amount: 10 },
            label: { tr: '10 Token + Özel Rozet', en: '10 Tokens + Badge' },
        },
    ];
}

export function getSeasonTarget(): number {
    return getSeasonRewards()[2].target; // gold target
}

// --- Storage ---

const SEASON_KEY = 'colordrift_season';

function loadSeason(): SeasonState | null {
    try {
        const raw = localStorage.getItem(SEASON_KEY);
        if (raw) return JSON.parse(raw);
    } catch { /* */ }
    return null;
}

function saveSeason(state: SeasonState) {
    try { localStorage.setItem(SEASON_KEY, JSON.stringify(state)); } catch { /* */ }
}

// --- Init / Update ---

export function initializeSeason(): SeasonState {
    const weekId = getWeekId();
    const existing = loadSeason();
    if (existing && existing.weekId === weekId) return existing;

    // New week — reset
    const fresh: SeasonState = {
        weekId,
        totalScore: 0,
        gamesPlayed: 0,
        highestTier: 'none',
        claimedTiers: [],
    };
    saveSeason(fresh);
    return fresh;
}

export function updateSeasonProgress(season: SeasonState, gameScore: number): SeasonState {
    const weekId = getWeekId();
    if (season.weekId !== weekId) return initializeSeason();

    const newTotal = season.totalScore + gameScore;
    const newGames = season.gamesPlayed + 1;
    const rewards = getSeasonRewards();

    let highest: SeasonTier = 'none';
    for (const r of rewards) {
        if (newTotal >= r.target) highest = r.tier;
    }

    const updated: SeasonState = {
        ...season,
        totalScore: newTotal,
        gamesPlayed: newGames,
        highestTier: highest,
    };
    saveSeason(updated);
    return updated;
}

export function claimSeasonReward(season: SeasonState, tier: SeasonTier): SeasonState {
    if (season.claimedTiers.includes(tier)) return season;
    const updated = { ...season, claimedTiers: [...season.claimedTiers, tier] };
    saveSeason(updated);
    return updated;
}

export function canClaimTier(season: SeasonState, tier: SeasonTier): boolean {
    const rewards = getSeasonRewards();
    const reward = rewards.find(r => r.tier === tier);
    if (!reward) return false;
    return season.totalScore >= reward.target && !season.claimedTiers.includes(tier);
}

export function getSeasonProgress(season: SeasonState): number {
    const goldTarget = getSeasonTarget();
    return Math.min(100, Math.round((season.totalScore / goldTarget) * 100));
}

export function getDaysLeftInWeek(): number {
    const now = new Date();
    const dayOfWeek = now.getDay(); // 0=Sun
    return dayOfWeek === 0 ? 0 : 7 - dayOfWeek;
}
