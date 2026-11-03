// Color Drift — Firebase Analytics & Crashlytics Service
// Capacitor native with web mock fallback

// ═══ Plugin Detection ═══

let AnalyticsPlugin: any = null;
let CrashlyticsPlugin: any = null;
let isNative = false;

function loadPlugins(): void {
    try {
        const cap = (window as any).Capacitor;
        if (cap?.Plugins) {
            if (cap.Plugins.FirebaseAnalytics) {
                AnalyticsPlugin = cap.Plugins.FirebaseAnalytics;
            }
            if (cap.Plugins.FirebaseCrashlytics) {
                CrashlyticsPlugin = cap.Plugins.FirebaseCrashlytics;
            }
            isNative = !!(AnalyticsPlugin || CrashlyticsPlugin);
        }
    } catch {
        isNative = false;
    }
}

// ═══ Service ═══

class FirebaseService {
    private static instance: FirebaseService;
    private initialized = false;

    private constructor() {}

    static getInstance(): FirebaseService {
        if (!FirebaseService.instance) {
            FirebaseService.instance = new FirebaseService();
        }
        return FirebaseService.instance;
    }

    // ═══ Initialize ═══

    async initialize(): Promise<void> {
        if (this.initialized) return;
        loadPlugins();

        // Firebase GoogleService-Info.plist has been added, so iOS can initialize naturally

        // Firebase GoogleService-Info.plist has been added, so iOS can initialize naturally

        if (isNative) {
            try {
                // Enable analytics & crashlytics collection
                if (AnalyticsPlugin) {
                    await AnalyticsPlugin.setEnabled({ enabled: true });
                }
                if (CrashlyticsPlugin) {
                    await CrashlyticsPlugin.setEnabled({ enabled: true });
                }
                console.log('[Firebase] ✅ Analytics & Crashlytics initialized.');
            } catch (err) {
                console.warn('[Firebase] Init failed:', err);
            }
        } else {
            console.log('[Firebase] Running in web mock mode.');
        }

        this.initialized = true;
    }

    // ═══ Analytics — Log Event ═══

    private async logEvent(name: string, params?: Record<string, any>): Promise<void> {
        if (isNative && AnalyticsPlugin) {
            try {
                await AnalyticsPlugin.logEvent({ name, params: params || {} });
            } catch (err) {
                console.warn(`[Firebase Analytics] logEvent(${name}) failed:`, err);
            }
        } else {
            console.log(`[Firebase Mock] 📊 ${name}`, params || '');
        }
    }

    // ═══ Analytics — Screen View ═══

    async setScreen(screenName: string): Promise<void> {
        if (isNative && AnalyticsPlugin) {
            try {
                await AnalyticsPlugin.setCurrentScreen({ screenName });
            } catch { /* ignore */ }
        }
    }

    // ═══ Crashlytics — Custom Keys ═══

    async setCrashlyticsKey(key: string, value: string): Promise<void> {
        if (isNative && CrashlyticsPlugin) {
            try {
                await CrashlyticsPlugin.setCustomKey({
                    key,
                    value,
                    type: 'string',
                });
            } catch { /* ignore */ }
        }
    }

    async setCrashlyticsUserId(userId: string): Promise<void> {
        if (isNative && CrashlyticsPlugin) {
            try {
                await CrashlyticsPlugin.setUserId({ userId });
            } catch { /* ignore */ }
        }
    }

    // ═══ Crashlytics — Log & Record ═══

    async logCrashlytics(message: string): Promise<void> {
        if (isNative && CrashlyticsPlugin) {
            try {
                await CrashlyticsPlugin.log({ message });
            } catch { /* ignore */ }
        }
    }

    async recordException(message: string, code?: number): Promise<void> {
        if (isNative && CrashlyticsPlugin) {
            try {
                await CrashlyticsPlugin.recordException({
                    message,
                    ...(code !== undefined && { code }),
                });
            } catch { /* ignore */ }
        } else {
            console.error(`[Firebase Mock] 💥 Exception: ${message}`);
        }
    }

    // ════════════════════════════════════════════
    //   GAME EVENTS
    // ════════════════════════════════════════════

    // --- App Lifecycle ---

    logAppOpen() {
        this.logEvent('app_open');
    }

    // --- Game Flow ---

    logGameStart(mode: string) {
        this.logEvent('game_start', { mode });
        this.setCrashlyticsKey('last_mode', mode);
    }

    logGameOver(params: {
        mode: string;
        score: number;
        maxCombo: number;
        roundNumber: number;
        durationMs: number;
        wrongCount: number;
    }) {
        this.logEvent('game_over', {
            mode: params.mode,
            score: params.score,
            max_combo: params.maxCombo,
            rounds: params.roundNumber,
            duration_seconds: Math.round(params.durationMs / 1000),
            wrong_count: params.wrongCount,
        });
        this.setCrashlyticsKey('last_score', String(params.score));
    }

    logNewHighScore(mode: string, score: number) {
        this.logEvent('new_high_score', { mode, score });
    }

    // --- Continue & Double or Nothing ---

    logContinueUsed(score: number) {
        this.logEvent('continue_used', { score });
    }

    logDoubleOrNothing(result: 'win' | 'fail', originalScore: number) {
        this.logEvent('double_or_nothing', { result, original_score: originalScore });
    }

    // --- Ads ---

    logAdRewardedWatched(placement: string) {
        this.logEvent('ad_rewarded_watched', { placement });
    }

    logAdInterstitialShown() {
        this.logEvent('ad_interstitial_shown');
    }

    logAdBannerShown() {
        this.logEvent('ad_banner_shown');
    }

    // --- Lucky Wheel ---

    logWheelSpin(reward: string) {
        this.logEvent('wheel_spin', { reward });
    }

    // --- Daily Bonus ---

    logDailyBonusClaimed() {
        this.logEvent('daily_bonus_claimed');
    }

    // --- Missions ---

    logMissionCompleted(missionId: string) {
        this.logEvent('mission_completed', { mission_id: missionId });
    }

    logMissionRewardClaimed(missionId: string, rewardType: string) {
        this.logEvent('mission_reward_claimed', { mission_id: missionId, reward_type: rewardType });
    }

    // --- Themes ---

    logThemeUnlocked(themeId: string) {
        this.logEvent('theme_unlocked', { theme_id: themeId });
    }

    logThemeEquipped(themeId: string) {
        this.logEvent('theme_equipped', { theme_id: themeId });
    }

    // --- Ad for Theme ---

    logThemeAdWatched(themeId: string) {
        this.logEvent('theme_ad_watched', { theme_id: themeId });
    }
}

export { FirebaseService };
