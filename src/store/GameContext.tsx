// Color Drift - Game Context (Meta Expansion)
// Full state management: gameplay, stats, badges, Double or Nothing, streaks

import React, { createContext, useContext, useReducer, useCallback, useRef, useEffect, useMemo } from 'react';
import type { GameState, GamePhase, GameMode, PlayerData, RoundData, PowerUpState, SeasonState, SeasonTier } from '../game';
import {
    generateRound, checkAnswer, calculateScore, getDifficulty,
    isComboMilestone, isPerfectTiming, getBackgroundStyle,
    playCorrect, playWrong, playCombo, playGameOver, playPerfect,
    startComboPulse, stopComboPulse, startReverseDrone, stopReverseDrone,
    resumeAudio, BLITZ_DURATION_MS,
    DEFAULT_LIFETIME_STATS, checkNewBadges, updateDailyStreak,
    hapticLight, hapticMedium,
    initializeDailyMissions, updateMissionProgress, markMissionRewarded, getMissionById,
    getStreakMultiplier,
    initializeSeason, updateSeasonProgress, claimSeasonReward,
} from '../game';
import type { DailyMissionState } from '../game';
import type { Language, Translations } from '../i18n';
import { detectLanguage, getTranslations } from '../i18n';
import { AdMobService } from '../services/AdMobService';
import { FirebaseService } from '../services/FirebaseService';
import { tutorialActiveRef } from './tutorialRef';

// --- LocalStorage ---

function loadPlayerData(): PlayerData {
    try {
        const raw = localStorage.getItem('colordrift_player');
        if (raw) {
            const parsed = JSON.parse(raw);
            return {
                highScore: parsed.highScore ?? 0,
                blitzHighScore: parsed.blitzHighScore ?? 0,
                continueTokens: parsed.continueTokens ?? 0,
                lastDailyBonusDate: parsed.lastDailyBonusDate ?? null,
                gamesPlayed: parsed.gamesPlayed ?? 0,
                lifetimeStats: { ...DEFAULT_LIFETIME_STATS, ...parsed.lifetimeStats },
                badges: parsed.badges ?? [],
                doubleOrNothingDate: parsed.doubleOrNothingDate ?? '',
                doubleOrNothingUses: parsed.doubleOrNothingUses ?? 0,
                themeProgress: parsed.themeProgress ?? {},
                activeTheme: parsed.activeTheme ?? 'default',
                zenHighScore: parsed.zenHighScore ?? 0,
            };
        }
    } catch { /* fallback */ }
    return {
        highScore: 0, blitzHighScore: 0, continueTokens: 0,
        lastDailyBonusDate: null, gamesPlayed: 0,
        lifetimeStats: { ...DEFAULT_LIFETIME_STATS },
        badges: [], doubleOrNothingDate: '', doubleOrNothingUses: 0,
        themeProgress: {}, activeTheme: 'default',
        zenHighScore: 0,
    };
}

function savePlayerData(data: PlayerData) {
    try { localStorage.setItem('colordrift_player', JSON.stringify(data)); } catch { }
}

// --- Initial State ---

const INITIAL_POWERUPS: PowerUpState = {
    slowTimeAvailable: true, slowTimeActive: false,
    secondChanceAvailable: true, secondChanceUsed: false,
    colorHintAvailable: false, extraLifeAvailable: false,
};

function createInitialState(): GameState {
    const p = loadPlayerData();
    const today = new Date().toDateString();
    return {
        phase: 'menu', mode: 'classic', lives: 3, score: 0, combo: 0,
        highScore: p.highScore, blitzHighScore: p.blitzHighScore,
        maxCombo: 0, round: null, roundNumber: 0,
        continueTokens: p.continueTokens, consecutiveErrors: 0,
        sessionStats: { totalCorrect: 0, maxCombo: 0, roundsPlayed: 0, startTime: 0, fastestReaction: Infinity },
        gamesPlayed: p.gamesPlayed, hasUsedContinue: false,
        blitzTimeLeft: BLITZ_DURATION_MS,
        powerUps: { ...INITIAL_POWERUPS },
        inputLocked: false, isTransitioning: false,
        lifetimeStats: p.lifetimeStats,
        badges: { unlockedBadges: p.badges, newlyUnlocked: null },
        doubleOrNothing: {
            usesToday: p.doubleOrNothingDate === today ? p.doubleOrNothingUses : 0,
            lastResetDate: today, isActive: false, originalScore: 0,
        },
        sessionWrongCount: 0,
        activeTheme: p.activeTheme ?? 'default',
        zenHighScore: p.zenHighScore ?? 0,
    };
}

// --- Actions ---

type Action =
    | { type: 'START_GAME'; mode: GameMode }
    | { type: 'NEW_ROUND'; round: RoundData }
    | { type: 'CORRECT_ANSWER'; scoreGain: number; isPerfect: boolean; reactionMs: number; wasReverse: boolean }
    | { type: 'WRONG_ANSWER'; wasReverse: boolean }
    | { type: 'TIME_UP' }
    | { type: 'GAME_OVER' }
    | { type: 'USE_CONTINUE' }
    | { type: 'CLAIM_DAILY_BONUS' }
    | { type: 'CLAIM_AD_BONUS' }
    | { type: 'GO_MENU' }
    | { type: 'GO_STATS' }
    | { type: 'GO_PRIVACY' }
    | { type: 'SET_PHASE'; phase: GamePhase }
    | { type: 'LOCK_INPUT' }
    | { type: 'UNLOCK_INPUT' }
    | { type: 'SET_TRANSITIONING'; val: boolean }
    | { type: 'USE_SLOW_TIME' }
    | { type: 'END_SLOW_TIME' }
    | { type: 'UPDATE_BLITZ_TIME'; timeLeft: number }
    | { type: 'PAUSE' }
    | { type: 'RESUME' }
    | { type: 'START_DOUBLE_OR_NOTHING' }
    | { type: 'DOUBLE_SUCCESS' }
    | { type: 'DOUBLE_FAIL' }
    | { type: 'DISMISS_BADGE' }
    | { type: 'ADD_BONUS_SCORE'; amount: number }
    | { type: 'SET_THEME'; themeId: string };

function reducer(state: GameState, action: Action): GameState {
    switch (action.type) {
        case 'START_GAME':
            return {
                ...state,
                phase: 'playing', mode: action.mode,
                lives: action.mode === 'blitz' ? 999 : 3,
                score: 0, combo: 0, maxCombo: 0, roundNumber: 0,
                consecutiveErrors: 0, hasUsedContinue: false,
                blitzTimeLeft: BLITZ_DURATION_MS,
                powerUps: { ...INITIAL_POWERUPS },
                inputLocked: false, isTransitioning: false,
                sessionWrongCount: 0,
                sessionStats: {
                    totalCorrect: 0, maxCombo: 0, roundsPlayed: 0,
                    startTime: Date.now(), fastestReaction: Infinity,
                },
                doubleOrNothing: {
                    ...state.doubleOrNothing,
                    isActive: false, originalScore: 0,
                },
            };

        case 'NEW_ROUND':
            return { ...state, round: action.round, roundNumber: state.roundNumber + 1 };

        case 'CORRECT_ANSWER': {
            const nc = state.combo + 1;
            const nmc = Math.max(state.maxCombo, nc);
            const ns = state.score + action.scoreGain;
            const hs = state.mode === 'classic' ? Math.max(state.highScore, ns) : state.highScore;
            const bhs = state.mode === 'blitz' ? Math.max(state.blitzHighScore, ns) : state.blitzHighScore;
            const zhs = state.mode === 'zen' ? Math.max(state.zenHighScore, ns) : state.zenHighScore;
            const fr = action.reactionMs < state.sessionStats.fastestReaction ? action.reactionMs : state.sessionStats.fastestReaction;

            // Update lifetime stats
            const ls = { ...state.lifetimeStats };
            ls.totalCorrect++;
            ls.bestCombo = Math.max(ls.bestCombo, nc);
            ls.classicHighScore = hs;
            ls.blitzHighScore = bhs;
            if (action.wasReverse) {
                ls.reverseAttempts++;
                ls.reverseSuccess++;
            }

            return {
                ...state, score: ns, combo: nc, maxCombo: nmc,
                highScore: hs, blitzHighScore: bhs, zenHighScore: zhs, consecutiveErrors: 0,
                lifetimeStats: ls,
                sessionStats: {
                    ...state.sessionStats, totalCorrect: state.sessionStats.totalCorrect + 1,
                    maxCombo: nmc, roundsPlayed: state.sessionStats.roundsPlayed + 1, fastestReaction: fr,
                },
            };
        }

        case 'WRONG_ANSWER': {
            const ls = { ...state.lifetimeStats };
            ls.totalWrong++;
            if (action.wasReverse) ls.reverseAttempts++;

            if (state.mode === 'blitz') {
                return {
                    ...state, combo: 0, consecutiveErrors: state.consecutiveErrors + 1,
                    sessionWrongCount: state.sessionWrongCount + 1, lifetimeStats: ls,
                    sessionStats: { ...state.sessionStats, roundsPlayed: state.sessionStats.roundsPlayed + 1 },
                };
            }
            if (state.lives === 1 && state.powerUps.secondChanceAvailable && !state.powerUps.secondChanceUsed) {
                return {
                    ...state, combo: 0, consecutiveErrors: state.consecutiveErrors + 1,
                    sessionWrongCount: state.sessionWrongCount + 1, lifetimeStats: ls,
                    powerUps: { ...state.powerUps, secondChanceAvailable: false, secondChanceUsed: true },
                    sessionStats: { ...state.sessionStats, roundsPlayed: state.sessionStats.roundsPlayed + 1 },
                };
            }
            const nl = state.lives - 1;
            return {
                ...state, lives: nl, combo: 0, consecutiveErrors: state.consecutiveErrors + 1,
                phase: nl <= 0 ? 'gameover' : state.phase,
                sessionWrongCount: state.sessionWrongCount + 1, lifetimeStats: ls,
                sessionStats: { ...state.sessionStats, roundsPlayed: state.sessionStats.roundsPlayed + 1 },
            };
        }

        case 'TIME_UP': {
            const ls = { ...state.lifetimeStats };
            ls.totalWrong++;

            if (state.mode === 'blitz') {
                return { ...state, combo: 0, consecutiveErrors: state.consecutiveErrors + 1, lifetimeStats: ls, sessionWrongCount: state.sessionWrongCount + 1 };
            }
            if (state.lives === 1 && state.powerUps.secondChanceAvailable && !state.powerUps.secondChanceUsed) {
                return {
                    ...state, combo: 0, consecutiveErrors: state.consecutiveErrors + 1,
                    sessionWrongCount: state.sessionWrongCount + 1, lifetimeStats: ls,
                    powerUps: { ...state.powerUps, secondChanceAvailable: false, secondChanceUsed: true },
                };
            }
            const nl = state.lives - 1;
            return {
                ...state, lives: nl, combo: 0, consecutiveErrors: state.consecutiveErrors + 1,
                phase: nl <= 0 ? 'gameover' : state.phase,
                sessionWrongCount: state.sessionWrongCount + 1, lifetimeStats: ls,
            };
        }

        case 'GAME_OVER': {
            const ng = state.gamesPlayed + 1;
            let ls = { ...state.lifetimeStats };
            ls.totalGames++;
            const playTime = Date.now() - state.sessionStats.startTime;
            ls.totalPlayTimeMs += playTime;
            if (state.maxCombo > 0) { ls.totalCombo += state.maxCombo; ls.comboSessions++; }
            ls = updateDailyStreak(ls);

            // Perfect game tracking
            if (state.sessionWrongCount === 0 && state.sessionStats.totalCorrect > 0) {
                ls.perfectGames++;
                ls.consecutivePerfects++;
            } else {
                ls.consecutivePerfects = 0;
            }

            // Check for new badges
            const newBadge = checkNewBadges(ls, state.badges.unlockedBadges);
            const updatedBadges = newBadge ? [...state.badges.unlockedBadges, newBadge] : state.badges.unlockedBadges;

            savePlayerData({
                ...loadPlayerData(),
                highScore: state.highScore, blitzHighScore: state.blitzHighScore,
                zenHighScore: state.zenHighScore,
                continueTokens: state.continueTokens,
                gamesPlayed: ng, lifetimeStats: ls, badges: updatedBadges,
                doubleOrNothingDate: state.doubleOrNothing.lastResetDate,
                doubleOrNothingUses: state.doubleOrNothing.usesToday,
            });

            return {
                ...state, phase: 'gameover', gamesPlayed: ng,
                lifetimeStats: ls,
                badges: { unlockedBadges: updatedBadges, newlyUnlocked: newBadge },
            };
        }

        case 'USE_CONTINUE':
            return {
                ...state, lives: 3,
                phase: 'playing', hasUsedContinue: true, consecutiveErrors: 0,
            };

        case 'CLAIM_DAILY_BONUS': {
            const nt = state.continueTokens + 1;
            const pd = loadPlayerData();
            savePlayerData({ ...pd, continueTokens: nt, lastDailyBonusDate: new Date().toDateString() });
            return { ...state, continueTokens: nt };
        }

        case 'CLAIM_AD_BONUS': {
            const nt = state.continueTokens + 1;
            const pd = loadPlayerData();
            savePlayerData({ ...pd, continueTokens: nt });
            return { ...state, continueTokens: nt };
        }

        case 'GO_MENU':
            return { ...state, phase: 'menu', round: null };

        case 'GO_STATS':
            return { ...state, phase: 'stats' };

        case 'GO_PRIVACY':
            return { ...state, phase: 'privacy' };

        case 'SET_PHASE':
            return { ...state, phase: action.phase };

        case 'LOCK_INPUT':
            return { ...state, inputLocked: true };
        case 'UNLOCK_INPUT':
            return { ...state, inputLocked: false };
        case 'SET_TRANSITIONING':
            return { ...state, isTransitioning: action.val };
        case 'USE_SLOW_TIME':
            return { ...state, powerUps: { ...state.powerUps, slowTimeAvailable: false, slowTimeActive: true } };
        case 'END_SLOW_TIME':
            return { ...state, powerUps: { ...state.powerUps, slowTimeActive: false } };

        case 'UPDATE_BLITZ_TIME':
            return { ...state, blitzTimeLeft: action.timeLeft, phase: action.timeLeft <= 0 ? 'gameover' : state.phase };

        case 'PAUSE':
            return { ...state, inputLocked: true };
        case 'RESUME':
            return { ...state, inputLocked: false };

        case 'START_DOUBLE_OR_NOTHING':
            return {
                ...state,
                phase: 'doubleOrNothing',
                round: null, // Clear old round so timer doesn't immediately trigger DOUBLE_FAIL
                inputLocked: false,
                doubleOrNothing: {
                    ...state.doubleOrNothing,
                    isActive: true, originalScore: state.score,
                    usesToday: state.doubleOrNothing.usesToday + 1,
                },
            };

        case 'DOUBLE_SUCCESS': {
            const doubled = state.doubleOrNothing.originalScore * 2;
            const hs = Math.max(state.highScore, doubled);
            const ls = { ...state.lifetimeStats, classicHighScore: hs };
            savePlayerData({
                ...loadPlayerData(), highScore: hs, lifetimeStats: ls,
                doubleOrNothingUses: state.doubleOrNothing.usesToday,
                doubleOrNothingDate: state.doubleOrNothing.lastResetDate,
            });
            return {
                ...state, phase: 'gameover', score: doubled, highScore: hs,
                lifetimeStats: ls,
                doubleOrNothing: { ...state.doubleOrNothing, isActive: false },
            };
        }

        case 'DOUBLE_FAIL': {
            savePlayerData({
                ...loadPlayerData(),
                doubleOrNothingUses: state.doubleOrNothing.usesToday,
                doubleOrNothingDate: state.doubleOrNothing.lastResetDate,
            });
            return {
                ...state, phase: 'gameover', score: 0,
                doubleOrNothing: { ...state.doubleOrNothing, isActive: false },
            };
        }

        case 'DISMISS_BADGE':
            return { ...state, badges: { ...state.badges, newlyUnlocked: null } };

        case 'ADD_BONUS_SCORE': {
            const ns = state.score + action.amount;
            const hs = state.mode === 'classic' ? Math.max(state.highScore, ns) : state.highScore;
            const bhs = state.mode === 'blitz' ? Math.max(state.blitzHighScore, ns) : state.blitzHighScore;
            savePlayerData({
                ...loadPlayerData(),
                highScore: hs, blitzHighScore: bhs,
            });
            return { ...state, score: ns, highScore: hs, blitzHighScore: bhs };
        }

        case 'SET_THEME': {
            const pd = loadPlayerData();
            savePlayerData({ ...pd, activeTheme: action.themeId });
            return { ...state, activeTheme: action.themeId };
        }

        default:
            return state;
    }
}

// --- Context ---

interface GameContextValue {
    state: GameState;
    t: Translations;
    lang: Language;
    soundEnabled: boolean;
    startGame: (mode: GameMode) => void;
    selectColor: (colorId: string) => void;
    handleTimeUp: () => void;
    useContinue: () => void;
    watchAdForContinue: () => Promise<boolean>;
    showRewardedAdOnly: () => Promise<boolean>;
    grantBonusToken: () => void;
    claimDailyBonus: () => void;
    watchAdForDailyExtra: () => Promise<boolean>;
    goToMenu: () => void;
    goToStats: () => void;
    goToPrivacy: () => void;
    toggleSound: () => void;
    useSlowTime: () => void;
    startDoubleOrNothing: () => void;
    dismissBadge: () => void;
    addBonusScore: (amount: number) => void;
    showInterstitialAndReplay: (mode: GameMode) => void;
    setActiveTheme: (themeId: string) => void;
    watchAdForTheme: (themeId: string) => Promise<boolean>;
    themeProgress: Record<string, number>;
    backgroundColor: string;
    isNewHighScore: boolean;
    canClaimDailyBonus: boolean;
    scorePopup: { value: number; key: number } | null;
    perfectPopup: boolean;
    showComboMilestone: number | null;
    roundStartTime: number;
    canDoubleOrNothing: boolean;
    arcadePopup: { word: string; key: number; color: string } | null;
    missionState: DailyMissionState | null;
    claimMissionReward: (missionId: string) => Promise<void>;
    seasonState: SeasonState | null;
    claimSeasonTier: (tier: SeasonTier) => Promise<void>;
    resetRoundTimer: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export function useGame(): GameContextValue {
    const ctx = useContext(GameContext);
    if (!ctx) throw new Error('useGame must be used within GameProvider');
    return ctx;
}

export function GameProvider({ children }: { children: React.ReactNode }) {
    const [state, dispatch] = useReducer(reducer, undefined, createInitialState);
    const [lang] = React.useState<Language>(detectLanguage);
    const [soundEnabled, setSoundEnabled] = React.useState(true);
    const [scorePopup, setScorePopup] = React.useState<{ value: number; key: number } | null>(null);
    const [perfectPopup, setPerfectPopup] = React.useState(false);
    const [showComboMilestone, setShowComboMilestone] = React.useState<number | null>(null);
    const [arcadePopup, setArcadePopup] = React.useState<{ word: string; key: number; color: string } | null>(null);
    const roundStartTimeRef = useRef(0);
    const [roundStartTime, setRoundStartTime] = React.useState(0);
    const [missionState, setMissionState] = React.useState<DailyMissionState | null>(null);
    const [themeProgress, setThemeProgress] = React.useState<Record<string, number>>(() => loadPlayerData().themeProgress ?? {});
    const [seasonState, setSeasonState] = React.useState<SeasonState | null>(null);

    const t = useMemo(() => getTranslations(lang), [lang]);
    const stateRef = useRef(state);
    stateRef.current = state;
    const adService = useRef(AdMobService.getInstance());
    const firebaseService = useRef(FirebaseService.getInstance());
    const usedDoNThisGameRef = useRef(false);
    const blitzTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const slowTimeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const pausedAtRef = useRef<number | null>(null);
    const blitzPausedRemainingRef = useRef<number>(0);
    const timeUpHandledRef = useRef(false);

    // Initialize ads + Firebase + Season on mount
    useEffect(() => {
        adService.current.initialize().then(() => {
            // Show banner after initialization (iOS only)
            adService.current.showBanner();
        });
        firebaseService.current.initialize();
        firebaseService.current.logAppOpen();
        setSeasonState(initializeSeason());
    }, []);

    // Hide banner during gameplay, show on menu/gameover
    useEffect(() => {
        if (state.phase === 'playing' || state.phase === 'doubleOrNothing') {
            adService.current.hideBanner();
        } else {
            adService.current.showBanner();
        }
    }, [state.phase]);

    // Initialize daily missions on mount
    useEffect(() => {
        const ms = initializeDailyMissions(state.lifetimeStats);
        setMissionState(ms);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // --- Visibility Change ---
    useEffect(() => {
        const handle = () => {
            const s = stateRef.current;
            if (s.phase !== 'playing' && s.phase !== 'doubleOrNothing') return;
            if (document.hidden) {
                dispatch({ type: 'PAUSE' });
                pausedAtRef.current = Date.now();
                if (s.mode === 'blitz' && blitzTimerRef.current) {
                    clearInterval(blitzTimerRef.current);
                    blitzTimerRef.current = null;
                    blitzPausedRemainingRef.current = s.blitzTimeLeft;
                }
                stopComboPulse(); stopReverseDrone();
            } else {
                dispatch({ type: 'RESUME' });
                if (pausedAtRef.current) {
                    const d = Date.now() - pausedAtRef.current;
                    pausedAtRef.current = null;
                    roundStartTimeRef.current += d;
                    setRoundStartTime(roundStartTimeRef.current);
                }
                if (s.mode === 'blitz' && blitzPausedRemainingRef.current > 0) {
                    const rem = blitzPausedRemainingRef.current;
                    const rt = Date.now();
                    blitzTimerRef.current = setInterval(() => {
                        const tl = Math.max(0, rem - (Date.now() - rt));
                        dispatch({ type: 'UPDATE_BLITZ_TIME', timeLeft: tl });
                        if (tl <= 0) {
                            if (blitzTimerRef.current) clearInterval(blitzTimerRef.current);
                            if (soundEnabled) playGameOver();
                            dispatch({ type: 'GAME_OVER' });
                        }
                    }, 100);
                }
                resumeAudio();
            }
        };
        document.addEventListener('visibilitychange', handle);
        return () => document.removeEventListener('visibilitychange', handle);
    }, [soundEnabled]);

    // --- Generate round ---
    const generateNextRound = useCallback(() => {
        dispatch({ type: 'SET_TRANSITIONING', val: true });
        setTimeout(() => {
            const s2 = stateRef.current;
            const diff = getDifficulty(s2.score, s2.roundNumber + 1, s2.consecutiveErrors, s2.combo, s2.mode);
            if (s2.powerUps.slowTimeActive) diff.timerMs = Math.round(diff.timerMs * 1.4);
            const round = generateRound(diff, s2.score);
            dispatch({ type: 'NEW_ROUND', round });
            dispatch({ type: 'SET_TRANSITIONING', val: false });
            const now = Date.now();
            roundStartTimeRef.current = now;
            setRoundStartTime(now);
            timeUpHandledRef.current = false;
            if (round.isReverse && soundEnabled) startReverseDrone(); else stopReverseDrone();
        }, 120);
    }, [soundEnabled]);

    // --- Start Game ---
    const startGame = useCallback((mode: GameMode) => {
        resumeAudio(); stopComboPulse(); stopReverseDrone();
        usedDoNThisGameRef.current = false;
        dispatch({ type: 'START_GAME', mode });
        firebaseService.current.logGameStart(mode);
        firebaseService.current.setScreen('game');
        setTimeout(() => {
            const d = getDifficulty(0, 1, 0, 0, mode);
            const r = generateRound(d, 0);
            dispatch({ type: 'NEW_ROUND', round: r });
            if (!tutorialActiveRef.current) {
                const now = Date.now();
                roundStartTimeRef.current = now;
                setRoundStartTime(now);
            }
            timeUpHandledRef.current = false;
        }, 100);
        if (mode === 'blitz') {
            const st = Date.now();
            blitzTimerRef.current = setInterval(() => {
                const rem = Math.max(0, BLITZ_DURATION_MS - (Date.now() - st));
                dispatch({ type: 'UPDATE_BLITZ_TIME', timeLeft: rem });
                if (rem <= 0) {
                    if (blitzTimerRef.current) clearInterval(blitzTimerRef.current);
                    if (soundEnabled) playGameOver();
                    dispatch({ type: 'GAME_OVER' });
                }
            }, 100);
        }
    }, [soundEnabled]);

    useEffect(() => {
        if (state.phase !== 'playing' && blitzTimerRef.current) {
            clearInterval(blitzTimerRef.current); blitzTimerRef.current = null;
        }
    }, [state.phase]);

    // --- Select Color ---
    const selectColor = useCallback((colorId: string) => {
        const s = stateRef.current;
        if (!s.round || s.phase !== 'playing' || s.inputLocked || s.isTransitioning) return;

        dispatch({ type: 'LOCK_INPUT' });
        setTimeout(() => dispatch({ type: 'UNLOCK_INPUT' }), 150);

        const wasReverse = s.round.isReverse;
        const isCorrect = checkAnswer(colorId, s.round.targetColor.id, wasReverse);
        const elapsed = Date.now() - roundStartTimeRef.current;
        const perfect = isPerfectTiming(elapsed, s.round.timerMs);

        if (isCorrect) {
            const baseScore = calculateScore(s.combo + 1, wasReverse, perfect, s.mode);
            const streakMult = getStreakMultiplier(s.lifetimeStats.dailyStreak);
            const scoreGain = Math.round(baseScore * streakMult);
            if (soundEnabled) { playCorrect(); if (perfect) playPerfect(); }
            hapticLight();
            dispatch({ type: 'CORRECT_ANSWER', scoreGain, isPerfect: perfect, reactionMs: elapsed, wasReverse });
            setScorePopup({ value: scoreGain, key: Date.now() });
            setTimeout(() => setScorePopup(null), 800);
            if (perfect) { setPerfectPopup(true); setTimeout(() => setPerfectPopup(false), 600); }
            const nc = s.combo + 1;
            if (isComboMilestone(nc)) {
                if (soundEnabled) playCombo(nc);
                setShowComboMilestone(nc);
                setTimeout(() => setShowComboMilestone(null), 1000);
                
                // Arcade Popup Logic (Expanded Vocabulary & Score Synergy)
                const rankColor = s.round ? getBackgroundStyle(s.score, nc, s.round.isReverse, s.mode) : '#E8A94E';
                
                // Tier-based word pools — each tier has multiple words for variety
                const trTiers = [
                    // Tier 0: combo 5+ (entry level)
                    [{ word: 'GÜZEL!', color: '#4A90D9' }, { word: 'İYİ GİDİYOR!', color: '#5BC49E' }, { word: 'DEVAM!', color: '#3DBDA7' }],
                    // Tier 1: combo 10+
                    [{ word: 'HARİKA!', color: '#5BC49E' }, { word: 'SÜPERSİN!', color: '#4A90D9' }, { word: 'AFERN!', color: '#2BD9A5' }],
                    // Tier 2: combo 15+ or score 500+
                    [{ word: 'ŞAHANE!', color: '#2BD9A5' }, { word: 'MUAZZAM!', color: '#06B6D4' }, { word: 'BOMBA!', color: '#E8A94E' }],
                    // Tier 3: combo 25+ or score 1000+
                    [{ word: 'MÜKEMMEL!', color: '#E8A94E' }, { word: 'OLAĞANÜSTÜ!', color: '#D97706' }, { word: 'TAM İSABET!', color: '#FFD700' }],
                    // Tier 4: combo 35+ or score 2000+
                    [{ word: 'KUSURSUZ!', color: '#FFD700' }, { word: 'FIRTINA!', color: '#F59E0B' }, { word: 'YOK BÖYLE!', color: '#E8A94E' }],
                    // Tier 5: combo 50+ or score 3000+
                    [{ word: 'İNANILMAZ!', color: '#9B7ED8' }, { word: 'CANAVAR!', color: '#8B5CF6' }, { word: 'ÇİLGINCA!', color: '#D946EF' }],
                    // Tier 6: combo 75+ or score 5000+
                    [{ word: 'EFSANE!', color: '#E8655A' }, { word: 'PATRON!', color: '#DC2626' }, { word: 'TANRI GİBİ!', color: '#B91C1C' }],
                    // Tier 7: combo 100+ or score 7500+
                    [{ word: 'DESTANSİ!', color: '#FF4500' }, { word: 'EFSANEVİ!', color: '#FF6B35' }, { word: 'YIKICI!', color: '#E74C3C' }],
                    // Tier 8: combo 150+ or score 10000+
                    [{ word: 'DURDURULAMAZ!', color: '#FF1493' }, { word: 'İMKANSIZ!', color: '#FF0080' }, { word: 'TANRISAL!', color: '#FF69B4' }],
                ];
                
                const enTiers = [
                    [{ word: 'NICE!', color: '#4A90D9' }, { word: 'SWEET!', color: '#5BC49E' }, { word: 'SMOOTH!', color: '#3DBDA7' }],
                    [{ word: 'AWESOME!', color: '#5BC49E' }, { word: 'SICK!', color: '#4A90D9' }, { word: 'DOPE!', color: '#2BD9A5' }],
                    [{ word: 'SUPERB!', color: '#2BD9A5' }, { word: 'BRILLIANT!', color: '#06B6D4' }, { word: 'ON FIRE!', color: '#E8A94E' }],
                    [{ word: 'PERFECT!', color: '#E8A94E' }, { word: 'INCREDIBLE!', color: '#D97706' }, { word: 'MAGNIFICENT!', color: '#FFD700' }],
                    [{ word: 'FLAWLESS!', color: '#FFD700' }, { word: 'SAVAGE!', color: '#F59E0B' }, { word: 'UNREAL!', color: '#E8A94E' }],
                    [{ word: 'INSANE!', color: '#9B7ED8' }, { word: 'BEAST MODE!', color: '#8B5CF6' }, { word: 'WILD!', color: '#D946EF' }],
                    [{ word: 'LEGENDARY!', color: '#E8655A' }, { word: 'GODLIKE!', color: '#DC2626' }, { word: 'MYTHIC!', color: '#B91C1C' }],
                    [{ word: 'EPIC!', color: '#FF4500' }, { word: 'SUPREME!', color: '#FF6B35' }, { word: 'TITAN!', color: '#E74C3C' }],
                    [{ word: 'UNSTOPPABLE!', color: '#FF1493' }, { word: 'IMMORTAL!', color: '#FF0080' }, { word: 'INFINITE!', color: '#FF69B4' }],
                ];
                
                const tiers = lang === 'tr' ? trTiers : enTiers;
                
                let tierIndex = 0;
                
                // Progression logic based on combo and score milestones
                if (nc >= 150 || s.score > 10000) tierIndex = 8;
                else if (nc >= 100 || s.score > 7500) tierIndex = 7;
                else if (nc >= 75 || s.score > 5000) tierIndex = 6;
                else if (nc >= 50 || s.score > 3000) tierIndex = 5;
                else if (nc >= 35 || s.score > 2000) tierIndex = 4;
                else if (nc >= 25 || s.score > 1000) tierIndex = 3;
                else if (nc >= 15 || s.score > 500) tierIndex = 2;
                else if (nc >= 10) tierIndex = 1;
                else tierIndex = 0;

                // Pick random word from the tier for variety
                const tierWords = tiers[tierIndex];
                const picked = tierWords[Math.floor(Math.random() * tierWords.length)];

                // Match the glow color from rank logic, or fallback to the local array color
                const matchedColor = rankColor.match(/hsla?\([^)]+\)/)?.[0] || picked.color;

                setArcadePopup({ word: picked.word, color: matchedColor, key: Date.now() });
                setTimeout(() => setArcadePopup(null), 1200);
            }
            if (nc >= 5 && soundEnabled) startComboPulse();
            setTimeout(() => generateNextRound(), 400);
        } else {
            if (soundEnabled) playWrong();
            hapticMedium();
            stopComboPulse();
            dispatch({ type: 'WRONG_ANSWER', wasReverse });
            const willDie = s.mode === 'classic' && s.lives === 1 &&
                !(s.powerUps.secondChanceAvailable && !s.powerUps.secondChanceUsed);
            if (willDie) {
                if (soundEnabled) playGameOver();
                stopReverseDrone();
                dispatch({ type: 'GAME_OVER' });
            } else {
                setTimeout(() => generateNextRound(), 600);
            }
        }
    }, [soundEnabled, generateNextRound]);

    // --- Double or Nothing ---
    const handleDoNSelect = useCallback((colorId: string) => {
        const s = stateRef.current;
        if (!s.round || s.phase !== 'doubleOrNothing' || s.inputLocked) return;

        dispatch({ type: 'LOCK_INPUT' });
        const isCorrect = checkAnswer(colorId, s.round.targetColor.id, s.round.isReverse);

        if (isCorrect) {
            if (soundEnabled) playCorrect();
            hapticLight();
            dispatch({ type: 'DOUBLE_SUCCESS' });
            firebaseService.current.logDoubleOrNothing('win', s.doubleOrNothing.originalScore || s.score);
        } else {
            if (soundEnabled) playWrong();
            hapticMedium();
            dispatch({ type: 'DOUBLE_FAIL' });
            firebaseService.current.logDoubleOrNothing('fail', s.doubleOrNothing.originalScore || s.score);
        }
    }, [soundEnabled]);

    const startDoubleOrNothing = useCallback(() => {
        const s = stateRef.current;
        if (s.doubleOrNothing.usesToday >= 3 || s.mode !== 'classic' || s.score <= 0) return;
        usedDoNThisGameRef.current = true;
        dispatch({ type: 'START_DOUBLE_OR_NOTHING' });
        setTimeout(() => {
            const s2 = stateRef.current;
            const diff = getDifficulty(s2.score, s2.roundNumber, 0, 0, 'classic');
            const round = generateRound(diff, s2.score);
            dispatch({ type: 'NEW_ROUND', round });
            const now = Date.now();
            roundStartTimeRef.current = now;
            setRoundStartTime(now);
            timeUpHandledRef.current = false;
        }, 200);
    }, []);

    // --- Time Up ---
    const handleTimeUp = useCallback(() => {
        if (timeUpHandledRef.current) return;
        if (tutorialActiveRef.current) return;
        timeUpHandledRef.current = true;

        const s = stateRef.current;

        // Double or Nothing timeout → fail
        if (s.phase === 'doubleOrNothing') {
            if (soundEnabled) playWrong();
            dispatch({ type: 'DOUBLE_FAIL' });
            return;
        }

        if (s.phase !== 'playing' || s.inputLocked) return;
        if (soundEnabled) playWrong();
        stopComboPulse();
        dispatch({ type: 'TIME_UP' });
        const willDie = s.mode === 'classic' && s.lives === 1 &&
            !(s.powerUps.secondChanceAvailable && !s.powerUps.secondChanceUsed);
        if (willDie) {
            if (soundEnabled) playGameOver();
            stopReverseDrone();
            dispatch({ type: 'GAME_OVER' });
        } else {
            setTimeout(() => generateNextRound(), 600);
        }
    }, [soundEnabled, generateNextRound]);

    // --- Slow Time ---
    const useSlowTime = useCallback(() => {
        const s = stateRef.current;
        if (!s.powerUps.slowTimeAvailable || s.powerUps.slowTimeActive) return;
        dispatch({ type: 'USE_SLOW_TIME' });
        slowTimeTimerRef.current = setTimeout(() => dispatch({ type: 'END_SLOW_TIME' }), 3000);
    }, []);

    useEffect(() => {
        if (state.phase !== 'playing' && slowTimeTimerRef.current) {
            clearTimeout(slowTimeTimerRef.current); slowTimeTimerRef.current = null;
        }
    }, [state.phase]);

    // --- Continue ---
    const useContinue = useCallback(() => {
        dispatch({ type: 'USE_CONTINUE' });
        firebaseService.current.logContinueUsed(stateRef.current.score);
        setTimeout(() => generateNextRound(), 300);
    }, [generateNextRound]);

    const watchAdForContinue = useCallback(async () => {
        const ok = await adService.current.showRewardedAd();
        if (ok) dispatch({ type: 'CLAIM_AD_BONUS' });
        return ok;
    }, []);

    // Raw rewarded ad — no auto token grant (for LuckyWheel etc.)
    const showRewardedAdOnly = useCallback(async () => {
        return adService.current.showRewardedAd();
    }, []);

    // Grant +1 token without showing ad (for applying wheel/mission rewards)
    const grantBonusToken = useCallback(() => {
        dispatch({ type: 'CLAIM_AD_BONUS' });
    }, []);

    // --- Daily Bonus ---
    const canClaimDailyBonus = useMemo(() => {
        const p = loadPlayerData();
        return p.lastDailyBonusDate !== new Date().toDateString();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [state.phase, state.continueTokens]);

    const claimDailyBonus = useCallback(() => {
        dispatch({ type: 'CLAIM_DAILY_BONUS' });
        firebaseService.current.logDailyBonusClaimed();
    }, []);
    const watchAdForDailyExtra = useCallback(async () => {
        const ok = await adService.current.showRewardedAd();
        if (ok) dispatch({ type: 'CLAIM_AD_BONUS' });
        return ok;
    }, []);

    // --- Navigation ---
    const goToMenu = useCallback(() => {
        stopComboPulse(); stopReverseDrone();
        if (blitzTimerRef.current) clearInterval(blitzTimerRef.current);
        dispatch({ type: 'GO_MENU' });
        firebaseService.current.setScreen('menu');
    }, []);

    const goToStats = useCallback(() => dispatch({ type: 'GO_STATS' }), []);
    const goToPrivacy = useCallback(() => dispatch({ type: 'GO_PRIVACY' }), []);
    const dismissBadge = useCallback(() => dispatch({ type: 'DISMISS_BADGE' }), []);

    // --- Reset Round Timer (called when tutorial is dismissed) ---
    const resetRoundTimer = useCallback(() => {
        const now = Date.now();
        roundStartTimeRef.current = now;
        setRoundStartTime(now);
        timeUpHandledRef.current = false;
    }, []);

    // --- Bonus Score (for +500 ad reward) ---
    const addBonusScore = useCallback((amount: number) => {
        dispatch({ type: 'ADD_BONUS_SCORE', amount });
    }, []);

    // --- Interstitial Before Replay ---
    const showInterstitialAndReplay = useCallback(async (mode: GameMode) => {
        // Try to show interstitial, then start game regardless
        try {
            await adService.current.reportGameEnd({
                usedContinue: stateRef.current.hasUsedContinue,
                usedDoubleOrNothing: usedDoNThisGameRef.current,
            });
        } catch { /* continue regardless */ }
        // Start fresh game — ensure clean state by calling startGame directly
        startGame(mode);
    }, [startGame]);

    // --- Theme Functions ---
    const setActiveTheme = useCallback((themeId: string) => {
        dispatch({ type: 'SET_THEME', themeId });
        firebaseService.current.logThemeEquipped(themeId);
    }, []);

    const watchAdForTheme = useCallback(async (themeId: string) => {
        const ok = await adService.current.showRewardedAd();
        if (ok) {
            setThemeProgress(prev => {
                const updated = { ...prev, [themeId]: (prev[themeId] || 0) + 1 };
                const pd = loadPlayerData();
                savePlayerData({ ...pd, themeProgress: updated });
                return updated;
            });
        }
        return ok;
    }, []);

    const toggleSound = useCallback(() => {
        setSoundEnabled(prev => { if (prev) { stopComboPulse(); stopReverseDrone(); } return !prev; });
    }, []);

    // Update daily missions + season on game over
    useEffect(() => {
        if (state.phase === 'gameover') {
            // Log game over analytics
            firebaseService.current.logGameOver({
                mode: state.mode,
                score: state.score,
                maxCombo: state.maxCombo,
                roundNumber: state.roundNumber,
                durationMs: Date.now() - state.sessionStats.startTime,
                wrongCount: state.sessionWrongCount,
            });
            if (state.score === (state.mode === 'classic' ? state.highScore : state.blitzHighScore) && state.score > 0) {
                firebaseService.current.logNewHighScore(state.mode, state.score);
            }
            firebaseService.current.setScreen('gameover');

            // Update daily missions progress
            if (missionState) {
                const highScore = state.mode === 'classic' ? state.highScore : state.blitzHighScore;
                const updated = updateMissionProgress(missionState, state.lifetimeStats, highScore);
                setMissionState(updated);
            }

            // Update season progress
            if (seasonState && state.score > 0) {
                const updatedSeason = updateSeasonProgress(seasonState, state.score);
                setSeasonState(updatedSeason);
            }
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [state.phase]);

    // Computed
    const backgroundColor = useMemo(() =>
        state.round ? getBackgroundStyle(state.score, state.combo, state.round.isReverse, state.mode) : 'hsl(220, 15%, 12%)'
        , [state.score, state.combo, state.round?.isReverse, state.mode]);

    const isNewHighScore = useMemo(() => {
        const ch = state.mode === 'classic' ? state.highScore
            : state.mode === 'blitz' ? state.blitzHighScore
            : state.zenHighScore;
        return state.phase === 'gameover' && state.score === ch && state.score > 0;
    }, [state.phase, state.score, state.highScore, state.blitzHighScore, state.zenHighScore, state.mode]);

    const canDoubleOrNothing = useMemo(() =>
        state.mode === 'classic' && state.score > 0 && state.doubleOrNothing.usesToday < 3 && !state.doubleOrNothing.isActive
        , [state.mode, state.score, state.doubleOrNothing]);

    // --- Mission Reward ---
    const claimMissionReward = useCallback(async (missionId: string) => {
        if (!missionState) return;
        const def = getMissionById(missionId);
        if (!def) return;

        // Watch rewarded ad
        const adOk = await adService.current.showRewardedAd();
        if (!adOk) return;

        // Apply reward
        switch (def.reward.type) {
            case 'token':
                dispatch({ type: 'CLAIM_AD_BONUS' });
                break;
            case 'wheelSpin': {
                // Grant extra wheel spin by reducing today's used count
                const today = new Date().toDateString();
                const wheelDate = localStorage.getItem('wheelSpinsDate');
                if (wheelDate === today) {
                    const current = parseInt(localStorage.getItem('wheelSpinsCount') || '0', 10);
                    localStorage.setItem('wheelSpinsCount', String(Math.max(0, current - 1)));
                }
                break;
            }
            case 'doubleScore':
                // Future: could set a flag for next game
                break;
        }

        // Mark mission as rewarded
        const updated = markMissionRewarded(missionState, missionId);
        setMissionState(updated);
    }, [missionState]);

    // --- Season Tier Claim ---
    const claimSeasonTier = useCallback(async (tier: SeasonTier) => {
        if (!seasonState) return;
        // Watch rewarded ad for seasonal reward
        const adOk = await adService.current.showRewardedAd();
        if (!adOk) return;

        // Grant tokens based on tier
        const tokenAmounts: Record<string, number> = { bronze: 2, silver: 5, gold: 10 };
        const amount = tokenAmounts[tier] || 1;
        for (let i = 0; i < amount; i++) {
            dispatch({ type: 'CLAIM_AD_BONUS' });
        }

        const updated = claimSeasonReward(seasonState, tier);
        setSeasonState(updated);
    }, [seasonState]);

    // Combined selectColor for both playing & DoN phases
    const combinedSelectColor = useCallback((colorId: string) => {
        const s = stateRef.current;
        if (s.phase === 'doubleOrNothing') handleDoNSelect(colorId);
        else selectColor(colorId);
    }, [selectColor, handleDoNSelect]);

    const value = useMemo<GameContextValue>(() => ({
        state, t, lang, soundEnabled,
        startGame, selectColor: combinedSelectColor, handleTimeUp, useContinue, watchAdForContinue,
        showRewardedAdOnly, grantBonusToken,
        claimDailyBonus, watchAdForDailyExtra, goToMenu, goToStats, goToPrivacy, toggleSound, useSlowTime,
        startDoubleOrNothing, dismissBadge, addBonusScore, showInterstitialAndReplay,
        setActiveTheme, watchAdForTheme, themeProgress,
        backgroundColor, isNewHighScore, canClaimDailyBonus, canDoubleOrNothing,
        scorePopup, perfectPopup, showComboMilestone, roundStartTime, arcadePopup,
        missionState, claimMissionReward,
        seasonState, claimSeasonTier,
        resetRoundTimer,
    }), [state, t, lang, soundEnabled, startGame, combinedSelectColor, handleTimeUp, useContinue,
        watchAdForContinue, showRewardedAdOnly, grantBonusToken, claimDailyBonus, watchAdForDailyExtra, goToMenu, goToStats, goToPrivacy, toggleSound,
        useSlowTime, startDoubleOrNothing, dismissBadge, addBonusScore, showInterstitialAndReplay,
        setActiveTheme, watchAdForTheme, themeProgress,
        backgroundColor, isNewHighScore,
        canClaimDailyBonus, canDoubleOrNothing, scorePopup, perfectPopup, showComboMilestone, roundStartTime, arcadePopup,
        missionState, claimMissionReward,
        seasonState, claimSeasonTier, resetRoundTimer]);

    return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}
