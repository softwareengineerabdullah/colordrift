// Color Drift - Game Engine (Expanded)
// Pure functions for game logic, difficulty scaling, round generation, ranks, and power-ups

import type { CardData, RoundData, DifficultyConfig, RankInfo, GameMode } from './types';
import { getColorsForDifficulty } from './colors';

// --- Rank System ---

export const RANKS: RankInfo[] = [
    { id: 'rookie', label: { tr: 'Çaylak', en: 'Rookie' }, emoji: '🌱', minScore: 0, color: '#6B8299' },
    { id: 'focused', label: { tr: 'Odaklı', en: 'Focused' }, emoji: '🎯', minScore: 300, color: '#4A90D9' },
    { id: 'skilled', label: { tr: 'Yetenekli', en: 'Skilled' }, emoji: '⚡', minScore: 800, color: '#5BC49E' },
    { id: 'elite', label: { tr: 'Elit', en: 'Elite' }, emoji: '🔥', minScore: 1500, color: '#E8A94E' },
    { id: 'master', label: { tr: 'Usta', en: 'Master' }, emoji: '👑', minScore: 3000, color: '#9B7ED8' },
];

export function getRank(score: number): RankInfo {
    let rank = RANKS[0];
    for (const r of RANKS) {
        if (score >= r.minScore) rank = r;
    }
    return rank;
}

export function getNextRank(score: number): RankInfo | null {
    for (const r of RANKS) {
        if (score < r.minScore) return r;
    }
    return null;
}

// --- Difficulty System (Adaptive + Table) ---

const DIFFICULTY_TABLE: { minScore: number; config: DifficultyConfig }[] = [
    { minScore: 0, config: { cardCount: 4, timerMs: 3000, reverseChance: 0 } },
    { minScore: 51, config: { cardCount: 4, timerMs: 2500, reverseChance: 0.05 } },
    { minScore: 151, config: { cardCount: 5, timerMs: 2200, reverseChance: 0.10 } },
    { minScore: 301, config: { cardCount: 5, timerMs: 1800, reverseChance: 0.15 } },
    { minScore: 501, config: { cardCount: 6, timerMs: 1500, reverseChance: 0.20 } },
];

export function getDifficulty(
    score: number,
    roundNumber: number,
    consecutiveErrors: number,
    combo: number,
    mode: GameMode = 'classic'
): DifficultyConfig {
    let base = DIFFICULTY_TABLE[0].config;
    for (const entry of DIFFICULTY_TABLE) {
        if (score >= entry.minScore) {
            base = entry.config;
        }
    }

    let timerMs = base.timerMs;
    let reverseChance = base.reverseChance;

    // First 30 Seconds Hook: rounds 1-3 are always easy
    if (roundNumber <= 3) {
        return {
            cardCount: 4,
            timerMs: 3500,
            reverseChance: 0,
        };
    }

    // Adaptive: consecutive errors → slow down (8%)
    if (consecutiveErrors >= 3) {
        timerMs = Math.round(timerMs * 1.08);
    }

    // Adaptive: high combo → micro speed up (5%)
    if (combo >= 20) {
        timerMs = Math.round(timerMs * 0.95);
    }

    // Adaptive: reverse chance increases slightly with combo
    if (combo >= 10) {
        reverseChance += 0.03;
    }

    // Blitz mode: reverse more frequent, timer slightly tighter
    if (mode === 'blitz') {
        reverseChance *= 1.5;
        timerMs = Math.round(timerMs * 0.9);
    }

    // Zen mode: slower timer, no reverse, max 5 cards
    if (mode === 'zen') {
        timerMs = Math.round(timerMs * 1.5);
        reverseChance = 0;
        return {
            cardCount: Math.min(base.cardCount, 5),
            timerMs: Math.max(timerMs, 2000),
            reverseChance: 0,
        };
    }

    // Minimum timer floor
    timerMs = Math.max(timerMs, 800);

    return {
        cardCount: base.cardCount,
        timerMs,
        reverseChance: Math.min(reverseChance, 0.35),
    };
}

// --- Round Generation ---

function shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

let roundCounter = 0;

export function generateRound(difficulty: DifficultyConfig, score: number): RoundData {
    roundCounter++;
    const availableColors = getColorsForDifficulty(score, difficulty.cardCount + 2);
    const shuffledColors = shuffleArray(availableColors);
    const cardColors = shuffledColors.slice(0, difficulty.cardCount);
    const targetColor = cardColors[Math.floor(Math.random() * cardColors.length)];
    const isReverse = Math.random() < difficulty.reverseChance;

    const cards: CardData[] = cardColors.map((color, i) => ({
        id: `card-${roundCounter}-${i}`,
        color,
    }));

    return {
        targetColor,
        cards: shuffleArray(cards),
        isReverse,
        timerMs: difficulty.timerMs,
    };
}

// --- Answer Checking ---

export function checkAnswer(selectedColorId: string, targetColorId: string, isReverse: boolean): boolean {
    if (isReverse) {
        return selectedColorId !== targetColorId;
    }
    return selectedColorId === targetColorId;
}

// --- Scoring ---

export function getComboMultiplier(combo: number): number {
    if (combo >= 30) return 4;
    if (combo >= 15) return 3;
    if (combo >= 5) return 2;
    return 1;
}

export function calculateScore(combo: number, isReverse: boolean, isPerfectTiming: boolean, mode: GameMode = 'classic'): number {
    const base = isReverse ? 15 : 10;
    const multiplier = getComboMultiplier(combo);
    const perfectBonus = isPerfectTiming ? 5 : 0;
    const modeMultiplier = mode === 'blitz' ? 1.2 : mode === 'zen' ? 0.8 : 1;
    return Math.round((base + perfectBonus) * multiplier * modeMultiplier);
}

// --- Combo Milestone Check ---

export function isComboMilestone(combo: number): boolean {
    return combo === 5 || combo === 10 || combo === 15 || combo === 20 ||
           combo === 25 || combo === 30 || combo === 40 || combo === 50 ||
           combo === 75 || combo === 100 || combo === 150;
}

// --- Perfect Timing (first 30% of timer) ---

export function isPerfectTiming(elapsedMs: number, totalMs: number): boolean {
    return elapsedMs < totalMs * 0.30;
}

// --- Background Style Shift (Premium Combo Driven) ---

export function getBackgroundStyle(
    score: number,
    combo: number,
    isReverse: boolean,
    mode: GameMode = 'classic'
): string {
    const rank = getRank(score);
    
    // Core hues for each rank to create distinct visual identities
    let baseHue = 220;
    switch (rank.id) {
        case 'rookie': baseHue = 220; break; // Deep Blue/Slate
        case 'focused': baseHue = 190; break; // Cyan/Ocean
        case 'skilled': baseHue = 150; break; // Emerald/Mint
        case 'elite': baseHue = 30; break; // Amber/Gold
        case 'master': baseHue = 280; break; // Royal Purple/Lavender
    }

    // Zen mode overrides: calming teal/green palette
    if (mode === 'zen') {
        const zenHue = 170 + (score % 200) / 10;
        const zenBase = `hsl(${Math.round(zenHue)}, 20%, 8%)`;
        const glowOp = Math.min(0.05 + combo * 0.015, 0.4);
        const glow = `hsla(${Math.round(zenHue)}, 50%, 45%, ${glowOp.toFixed(2)})`;
        return `radial-gradient(circle at 50% 30%, ${glow} 0%, transparent 70%), ${zenBase}`;
    }

    // Dynamic color shifting based on score progression
    const drift = (score % 360) / 5;
    const currentHue = (baseHue + drift) % 360;
    const finalHue = isReverse ? (currentHue + 180) % 360 : currentHue; // Sharp contrast for reverse rounds

    // Base background layer (deep, dark, premium)
    const baseLightness = isReverse ? 8 : mode === 'blitz' ? 7 : 10;
    const baseColor = `hsl(${Math.round(finalHue)}, 25%, ${baseLightness}%)`;

    // Dynamic glow layer based on combo streak
    // The glow expands, brightens, and gets more saturated as the combo builds
    const glowSize = Math.min(25 + combo * 3, 120); // Spreads across screen (max 120%)
    const glowOpacity = Math.min(0.05 + combo * 0.02, 0.6); // Max 60% opacity for intense glow
    const glowSaturation = Math.min(50 + combo * 2.5, 100); // Fully saturated at high combos

    const glowColorCenter = `hsla(${Math.round(finalHue)}, ${Math.round(glowSaturation)}%, 55%, ${glowOpacity.toFixed(2)})`;
    const glowColorMid = `hsla(${Math.round(finalHue)}, ${Math.round(glowSaturation)}%, 45%, ${(glowOpacity * 0.5).toFixed(2)})`;
    const edgeColor = `hsla(${Math.round(finalHue)}, 20%, ${baseLightness}%, 0)`;

    // Additional secondary glow for high combos (top right)
    if (combo >= 10) {
        const secondaryHue = (finalHue + 40) % 360;
        const secondaryGlow = `hsla(${Math.round(secondaryHue)}, 80%, 50%, ${(glowOpacity * 0.4).toFixed(2)})`;
        return `radial-gradient(circle at 15% 15%, ${glowColorCenter} 0%, ${glowColorMid} 40%, ${edgeColor} ${glowSize}%), 
                radial-gradient(circle at 85% 85%, ${secondaryGlow} 0%, ${edgeColor} ${glowSize * 0.8}%), 
                ${baseColor}`;
    }

    // Standard single radial glow for early combos
    return `radial-gradient(circle at 50% 0%, ${glowColorCenter} 0%, ${glowColorMid} 50%, ${edgeColor} ${glowSize}%), ${baseColor}`;
}

// --- Blitz Timer ---

export const BLITZ_DURATION_MS = 60000; // 60 seconds
