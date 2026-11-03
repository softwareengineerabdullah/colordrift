// Color Drift - Daily Missions System
// 8 görev havuzu, her gün 3 tanesi rastgele seçilir

import type { LifetimeStats } from './types';

export type MissionType =
    | 'playGames'
    | 'getCombo'
    | 'reverseSuccess'
    | 'getScore'
    | 'perfectGame'
    | 'fastReaction'
    | 'totalCorrect'
    | 'usePowerUp';

export interface MissionDefinition {
    id: string;
    type: MissionType;
    target: number;
    emoji: string;
    label: { tr: string; en: string };
    reward: { type: 'token' | 'wheelSpin' | 'doubleScore'; amount: number };
    rewardLabel: { tr: string; en: string };
}

export interface MissionProgress {
    missionId: string;
    current: number;
    target: number;
    completed: boolean;
    rewarded: boolean;
}

export interface DailyMissionState {
    date: string;
    missions: MissionProgress[];
    /** Snapshot of stats at mission generation time */
    baselineStats: {
        totalGames: number;
        totalCorrect: number;
        bestCombo: number;
        reverseSuccess: number;
        perfectGames: number;
    };
}

// --- Mission Pool ---

const MISSION_POOL: MissionDefinition[] = [
    {
        id: 'play5', type: 'playGames', target: 5, emoji: '🎮',
        label: { tr: '5 oyun oyna', en: 'Play 5 games' },
        reward: { type: 'token', amount: 1 },
        rewardLabel: { tr: '+1 Token', en: '+1 Token' },
    },
    {
        id: 'play3', type: 'playGames', target: 3, emoji: '🎮',
        label: { tr: '3 oyun oyna', en: 'Play 3 games' },
        reward: { type: 'wheelSpin', amount: 1 },
        rewardLabel: { tr: 'Çark Hakkı', en: 'Wheel Spin' },
    },
    {
        id: 'combo10', type: 'getCombo', target: 10, emoji: '🔥',
        label: { tr: '10 kombo yap', en: 'Get 10 combo' },
        reward: { type: 'token', amount: 1 },
        rewardLabel: { tr: '+1 Token', en: '+1 Token' },
    },
    {
        id: 'combo25', type: 'getCombo', target: 25, emoji: '🔥',
        label: { tr: '25 kombo yap', en: 'Get 25 combo' },
        reward: { type: 'doubleScore', amount: 1 },
        rewardLabel: { tr: '2x Skor', en: '2x Score' },
    },
    {
        id: 'reverse3', type: 'reverseSuccess', target: 3, emoji: '🔄',
        label: { tr: '3 ters turu başar', en: 'Win 3 reverse rounds' },
        reward: { type: 'token', amount: 1 },
        rewardLabel: { tr: '+1 Token', en: '+1 Token' },
    },
    {
        id: 'correct20', type: 'totalCorrect', target: 20, emoji: '✅',
        label: { tr: '20 doğru cevap ver', en: 'Get 20 correct answers' },
        reward: { type: 'wheelSpin', amount: 1 },
        rewardLabel: { tr: 'Çark Hakkı', en: 'Wheel Spin' },
    },
    {
        id: 'perfect1', type: 'perfectGame', target: 1, emoji: '💎',
        label: { tr: 'Kusursuz oyun oyna', en: 'Play a perfect game' },
        reward: { type: 'doubleScore', amount: 1 },
        rewardLabel: { tr: '2x Skor', en: '2x Score' },
    },
    {
        id: 'score500', type: 'getScore', target: 500, emoji: '⭐',
        label: { tr: '500 puan topla', en: 'Score 500 points' },
        reward: { type: 'token', amount: 1 },
        rewardLabel: { tr: '+1 Token', en: '+1 Token' },
    },
];

// --- Daily Mission Generation ---

/** Deterministic daily seed from date string */
function dateSeed(dateStr: string): number {
    let hash = 0;
    for (let i = 0; i < dateStr.length; i++) {
        hash = ((hash << 5) - hash) + dateStr.charCodeAt(i);
        hash |= 0;
    }
    return Math.abs(hash);
}

/** Seeded pseudo-random (simple LCG) */
function seededRandom(seed: number): () => number {
    let s = seed;
    return () => {
        s = (s * 1664525 + 1013904223) & 0x7fffffff;
        return s / 0x7fffffff;
    };
}

export function generateDailyMissions(dateStr: string): MissionDefinition[] {
    const rng = seededRandom(dateSeed(dateStr));
    const pool = [...MISSION_POOL];
    const selected: MissionDefinition[] = [];

    // Pick 3 unique missions
    for (let i = 0; i < 3 && pool.length > 0; i++) {
        const idx = Math.floor(rng() * pool.length);
        selected.push(pool[idx]);
        pool.splice(idx, 1);
    }

    return selected;
}

// --- Mission Progress Checking ---

export function checkMissionProgress(
    mission: MissionDefinition,
    currentStats: LifetimeStats,
    baselineStats: DailyMissionState['baselineStats'],
    sessionHighScore: number,
): number {
    switch (mission.type) {
        case 'playGames':
            return currentStats.totalGames - baselineStats.totalGames;
        case 'getCombo':
            return currentStats.bestCombo; // Best combo ever achieved (absolute)
        case 'reverseSuccess':
            return currentStats.reverseSuccess - baselineStats.reverseSuccess;
        case 'getScore':
            return sessionHighScore; // Highest score in session today
        case 'perfectGame':
            return currentStats.perfectGames - baselineStats.perfectGames;
        case 'totalCorrect':
            return currentStats.totalCorrect - baselineStats.totalCorrect;
        default:
            return 0;
    }
}

// --- LocalStorage ---

const MISSION_STORAGE_KEY = 'colordrift_missions';

export function loadMissionState(): DailyMissionState | null {
    try {
        const raw = localStorage.getItem(MISSION_STORAGE_KEY);
        if (raw) return JSON.parse(raw);
    } catch { /* ignore */ }
    return null;
}

export function saveMissionState(state: DailyMissionState): void {
    try {
        localStorage.setItem(MISSION_STORAGE_KEY, JSON.stringify(state));
    } catch { /* ignore */ }
}

export function getMissionById(id: string): MissionDefinition | undefined {
    return MISSION_POOL.find(m => m.id === id);
}

export function initializeDailyMissions(stats: LifetimeStats): DailyMissionState {
    const today = new Date().toDateString();
    const existing = loadMissionState();

    // If missions already exist for today, return them
    if (existing && existing.date === today) {
        return existing;
    }

    // Generate new missions for today
    const definitions = generateDailyMissions(today);
    const state: DailyMissionState = {
        date: today,
        missions: definitions.map(def => ({
            missionId: def.id,
            current: 0,
            target: def.target,
            completed: false,
            rewarded: false,
        })),
        baselineStats: {
            totalGames: stats.totalGames,
            totalCorrect: stats.totalCorrect,
            bestCombo: stats.bestCombo,
            reverseSuccess: stats.reverseSuccess,
            perfectGames: stats.perfectGames,
        },
    };

    saveMissionState(state);
    return state;
}

/** Update mission progress after a game ends */
export function updateMissionProgress(
    missionState: DailyMissionState,
    currentStats: LifetimeStats,
    sessionHighScore: number,
): DailyMissionState {
    const today = new Date().toDateString();
    if (missionState.date !== today) return missionState;

    const definitions = generateDailyMissions(today);
    const updatedMissions = missionState.missions.map(mp => {
        if (mp.rewarded) return mp; // Already rewarded, skip

        const def = definitions.find(d => d.id === mp.missionId);
        if (!def) return mp;

        const progress = checkMissionProgress(def, currentStats, missionState.baselineStats, sessionHighScore);
        const current = Math.min(progress, mp.target);
        const completed = current >= mp.target;

        return { ...mp, current, completed };
    });

    const updated = { ...missionState, missions: updatedMissions };
    saveMissionState(updated);
    return updated;
}

/** Mark a mission as rewarded */
export function markMissionRewarded(missionState: DailyMissionState, missionId: string): DailyMissionState {
    const updated = {
        ...missionState,
        missions: missionState.missions.map(mp =>
            mp.missionId === missionId ? { ...mp, rewarded: true } : mp
        ),
    };
    saveMissionState(updated);
    return updated;
}
