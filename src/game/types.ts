// Color Drift - Type Definitions (v2.0 — Season + Zen + PowerUp Shop)

export type GamePhase = 'menu' | 'playing' | 'gameover' | 'stats' | 'doubleOrNothing' | 'privacy';
export type GameMode = 'classic' | 'blitz' | 'zen';

export type ColorId = string;

export interface GameColor {
  id: ColorId;
  hex: string;
  label: { tr: string; en: string };
}

export interface CardData {
  id: string;
  color: GameColor;
}

export interface DifficultyConfig {
  cardCount: number;
  timerMs: number;
  reverseChance: number;
}

export interface RoundData {
  targetColor: GameColor;
  cards: CardData[];
  isReverse: boolean;
  timerMs: number;
}

export interface SessionStats {
  totalCorrect: number;
  maxCombo: number;
  roundsPlayed: number;
  startTime: number;
  fastestReaction: number;
}

export type RankId = 'rookie' | 'focused' | 'skilled' | 'elite' | 'master';

export interface RankInfo {
  id: RankId;
  label: { tr: string; en: string };
  emoji: string;
  minScore: number;
  color: string;
}

export interface PowerUpState {
  slowTimeAvailable: boolean;
  slowTimeActive: boolean;
  secondChanceAvailable: boolean;
  secondChanceUsed: boolean;
  colorHintAvailable: boolean;
  extraLifeAvailable: boolean;
}

// --- Lifetime Stats ---

export interface LifetimeStats {
  totalGames: number;
  totalCorrect: number;
  totalWrong: number;
  bestCombo: number;
  totalCombo: number;
  comboSessions: number;
  reverseAttempts: number;
  reverseSuccess: number;
  classicHighScore: number;
  blitzHighScore: number;
  totalPlayTimeMs: number;
  dailyStreak: number;
  lastPlayDate: string | null;
  perfectGames: number;
  consecutivePerfects: number;
  zenHighScore: number;
}

// --- Mastery Badges ---

export type BadgeId =
  | 'reverse_10' | 'reverse_50'
  | 'combo_25' | 'combo_50'
  | 'precision_5'
  | 'streak_7' | 'games_100'
  | 'speed_demon'
  | 'zen_master';

export interface BadgeDefinition {
  id: BadgeId;
  icon: string;
  label: { tr: string; en: string };
  desc: { tr: string; en: string };
  check: (stats: LifetimeStats) => boolean;
}

export interface BadgeState {
  unlockedBadges: BadgeId[];
  newlyUnlocked: BadgeId | null;
}

// --- Double or Nothing ---

export interface DoubleOrNothingState {
  usesToday: number;
  lastResetDate: string;
  isActive: boolean;
  originalScore: number;
}

// --- Season Challenge ---

export type SeasonTier = 'none' | 'bronze' | 'silver' | 'gold';

export interface SeasonReward {
  tier: SeasonTier;
  target: number;
  emoji: string;
  reward: { type: 'token' | 'theme' | 'badge'; amount: number; themeId?: string };
  label: { tr: string; en: string };
}

export interface SeasonState {
  weekId: string;
  totalScore: number;
  gamesPlayed: number;
  highestTier: SeasonTier;
  claimedTiers: SeasonTier[];
}

// --- Game State ---

export interface GameState {
  phase: GamePhase;
  mode: GameMode;
  lives: number;
  score: number;
  combo: number;
  highScore: number;
  blitzHighScore: number;
  maxCombo: number;
  round: RoundData | null;
  roundNumber: number;
  continueTokens: number;
  consecutiveErrors: number;
  sessionStats: SessionStats;
  gamesPlayed: number;
  hasUsedContinue: boolean;
  blitzTimeLeft: number;
  powerUps: PowerUpState;
  inputLocked: boolean;
  isTransitioning: boolean;
  // Meta
  lifetimeStats: LifetimeStats;
  badges: BadgeState;
  doubleOrNothing: DoubleOrNothingState;
  // Session tracking
  sessionWrongCount: number;
  // Theme
  activeTheme: string;
  // Zen
  zenHighScore: number;
}

export interface PlayerData {
  highScore: number;
  blitzHighScore: number;
  continueTokens: number;
  lastDailyBonusDate: string | null;
  gamesPlayed: number;
  lifetimeStats: LifetimeStats;
  badges: BadgeId[];
  doubleOrNothingDate: string;
  doubleOrNothingUses: number;
  // Theme
  themeProgress: Record<string, number>;
  activeTheme: string;
  // Zen
  zenHighScore: number;
  // Season
  season?: SeasonState;
}

