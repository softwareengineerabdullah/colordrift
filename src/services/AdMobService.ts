// Color Drift — AdMob Service (Unity Ads Bidding / Mediation Destekli)
// Capacitor-based with web fallback. Handles frequency, session limits, preloading.

import { AD_CONFIG } from './ad-config';
import { FirebaseService } from './FirebaseService';

// ═══ Types ═══

interface AdState {
    gamesCompletedSinceLastInterstitial: number;
    interstitialShownThisSession: number;
    rewardedShownThisSession: number;
    lastInterstitialTime: number;
    interstitialReady: boolean;
    rewardedReady: boolean;
}

interface GameEndFlags {
    usedContinue: boolean;
    usedDoubleOrNothing: boolean;
}

// ═══ Capacitor Plugin Detection ═══

let AdMobPlugin: any = null;

function loadCapacitorPlugin(): boolean {
    try {
        const cap = (window as any).Capacitor;
        if (cap && cap.Plugins && cap.Plugins.AdMob) {
            AdMobPlugin = cap.Plugins.AdMob;
            return true;
        }
        return false;
    } catch {
        return false;
    }
}

// ═══ Service ═══

export class AdMobService {
    private static instance: AdMobService;
    private state: AdState;
    private initialized = false;
    private isNative = false;

    private constructor() {
        this.state = {
            gamesCompletedSinceLastInterstitial: 0,
            interstitialShownThisSession: 0,
            rewardedShownThisSession: 0,
            lastInterstitialTime: 0,
            interstitialReady: false,
            rewardedReady: false,
        };
    }

    static getInstance(): AdMobService {
        if (!AdMobService.instance) {
            AdMobService.instance = new AdMobService();
        }
        return AdMobService.instance;
    }

    // ═══ Initialization (Bidding Destekli) ═══

    async initialize(): Promise<void> {
        if (this.initialized) return;

        if (AD_CONFIG.isRecordingMode) {
            console.log('[AdMob] 🎥 RECORDING MODE ACTIVE. Ads are disabled.');
            this.initialized = true;
            return;
        }

        this.isNative = loadCapacitorPlugin();

        if (this.isNative && AdMobPlugin) {
            try {
                // AdMob ve tüm Bidding (Unity vb.) adaptörlerini başlatır
                await AdMobPlugin.initialize({
                    requestTrackingAuthorization: true,
                    initializeForTesting: AD_CONFIG.isTestMode,
                });
                console.log('[AdMob] Initialized securely with Mediation/Bidding adaptors.');
                
                await this.preloadInterstitial();
                await this.preloadRewarded();
            } catch (err) {
                console.warn('[AdMob] Init failed:', err);
                this.isNative = false;
            }
        } else {
            console.log('[AdMob] Running in web mock mode (No Bidding)');
        }

        this.initialized = true;
    }

    // ═══ Ad Unit IDs ═══

    private get interstitialAdId(): string {
        if (AD_CONFIG.isTestMode) return AD_CONFIG.testInterstitialId;
        return AD_CONFIG.isIOS ? AD_CONFIG.ios.interstitialId : AD_CONFIG.android.interstitialId;
    }

    private get rewardedAdId(): string {
        if (AD_CONFIG.isTestMode) return AD_CONFIG.testRewardedId;
        return AD_CONFIG.isIOS ? AD_CONFIG.ios.rewardedId : AD_CONFIG.android.rewardedId;
    }

    // ═══ Preloading (Teklifli Sistem için Optimize Edildi) ═══

    private async preloadInterstitial(): Promise<void> {
        if (!this.isNative || !AdMobPlugin) return;
        try {
            await AdMobPlugin.prepareInterstitial({ adId: this.interstitialAdId });
            this.state.interstitialReady = true;
            console.log('[AdMob Bidding] Interstitial successfully loaded.');
        } catch (err) {
            console.warn('[AdMob Bidding] Interstitial preload failed:', err);
            this.state.interstitialReady = false;
            // Hata sonrası 5 saniye sonra tekrar dene
            setTimeout(() => { if(!this.state.interstitialReady) this.preloadInterstitial(); }, 5000);
        }
    }

    private async preloadRewarded(): Promise<void> {
        if (!this.isNative || !AdMobPlugin) return;
        try {
            await AdMobPlugin.prepareRewardVideoAd({ adId: this.rewardedAdId });
            this.state.rewardedReady = true;
            console.log('[AdMob Bidding] Rewarded ad successfully loaded.');
        } catch (err) {
            console.warn('[AdMob Bidding] Rewarded preload failed:', err);
            this.state.rewardedReady = false;
            // Hata sonrası 5 saniye sonra tekrar dene
            setTimeout(() => { if(!this.state.rewardedReady) this.preloadRewarded(); }, 5000);
        }
    }

    // ═══ Interstitial ═══

    async reportGameEnd(flags: GameEndFlags): Promise<boolean> {
        this.state.gamesCompletedSinceLastInterstitial++;

        if (flags.usedContinue && AD_CONFIG.skipAfterContinue) return false;
        if (flags.usedDoubleOrNothing && AD_CONFIG.skipAfterDoubleOrNothing) return false;
        
        if (this.state.interstitialShownThisSession >= AD_CONFIG.maxInterstitialsPerSession) return false;
        
        if (this.state.gamesCompletedSinceLastInterstitial < AD_CONFIG.interstitialEveryNGames) return false;

        const timeSinceLast = Date.now() - this.state.lastInterstitialTime;
        if (this.state.lastInterstitialTime > 0 && timeSinceLast < AD_CONFIG.minTimeBetweenInterstitialsMs) return false;

        return new Promise((resolve) => {
            setTimeout(async () => {
                const shown = await this.showInterstitial();
                resolve(shown);
            }, AD_CONFIG.interstitialDelayMs);
        });
    }

    private async showInterstitial(): Promise<boolean> {
        if (AD_CONFIG.isRecordingMode) {
            console.log('[AdMob Mock] 🎥 Recording mode: skipped interstitial');
            this.onInterstitialShown();
            return false;
        }

        if (this.isNative && AdMobPlugin) {
            try {
                if (!this.state.interstitialReady) {
                    await this.preloadInterstitial();
                }
                await AdMobPlugin.showInterstitial();
                this.onInterstitialShown();
                FirebaseService.getInstance().logAdInterstitialShown();
                
                // Arka planda bir sonrakini Bidding ile hazırla
                setTimeout(() => this.preloadInterstitial(), 1000);
                return true;
            } catch (err) {
                console.warn('[AdMob Bidding] Interstitial show failed:', err);
                this.preloadInterstitial();
                return false;
            }
        }

        console.log('[AdMob Mock] 📺 Interstitial shown');
        this.onInterstitialShown();
        FirebaseService.getInstance().logAdInterstitialShown();
        return true;
    }

    private onInterstitialShown() {
        this.state.gamesCompletedSinceLastInterstitial = 0;
        this.state.interstitialShownThisSession++;
        this.state.lastInterstitialTime = Date.now();
        this.state.interstitialReady = false;
    }

    // ═══ Rewarded ═══

    async showRewardedAd(): Promise<boolean> {
        if (AD_CONFIG.isRecordingMode) {
            console.log('[AdMob Mock] 🎥 Recording mode: auto-granting reward');
            this.onRewardedShown();
            return true; // Immediately grant reward
        }

        if (this.state.rewardedShownThisSession >= AD_CONFIG.maxRewardedPerSession) return false;

        if (this.isNative && AdMobPlugin) {
            try {
                if (!this.state.rewardedReady) {
                    await this.preloadRewarded();
                }

                const result = await AdMobPlugin.showRewardVideoAd();
                if (result) {
                    this.onRewardedShown();
                    FirebaseService.getInstance().logAdRewardedWatched('native');
                    setTimeout(() => this.preloadRewarded(), 1000); // Bir sonrakini Bidding ile hızlı çek
                    return true;
                }
                return false;
            } catch (err) {
                console.warn('[AdMob Bidding] Rewarded show failed:', err);
                this.preloadRewarded();
                return false;
            }
        }

        console.log('[AdMob Mock] 🎬 Rewarded ad started...');
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log('[AdMob Mock] ✅ Rewarded ad completed.');
                this.onRewardedShown();
                FirebaseService.getInstance().logAdRewardedWatched('mock');
                resolve(true);
            }, 1500);
        });
    }

    private onRewardedShown() {
        this.state.rewardedShownThisSession++;
        this.state.rewardedReady = false;
    }

    // ═══ Status ═══

    canShowRewarded(): boolean {
        return this.state.rewardedShownThisSession < AD_CONFIG.maxRewardedPerSession;
    }

    getSessionStats() {
        return {
            interstitialsShown: this.state.interstitialShownThisSession,
            rewardedShown: this.state.rewardedShownThisSession,
            gamesPlayed: this.state.gamesCompletedSinceLastInterstitial,
        };
    }

    // ═══ Banner (iOS Only) ═══

    private get bannerAdId(): string {
        if (AD_CONFIG.isTestMode) return 'ca-app-pub-3940256099942544/2435281174'; // Test banner ID
        return AD_CONFIG.isIOS ? AD_CONFIG.ios.bannerId : AD_CONFIG.android.bannerId;
    }

    async showBanner(): Promise<void> {
        if (AD_CONFIG.isRecordingMode) {
            console.log('[AdMob] 🎥 Recording mode: skipping banner');
            return;
        }

        // Only show on iOS
        if (!AD_CONFIG.showBannerOnIOS || !AD_CONFIG.isIOS) {
            console.log('[AdMob] Banner disabled (not iOS or config off)');
            return;
        }

        if (!this.isNative || !AdMobPlugin) {
            console.log('[AdMob Mock] Banner would show here (native only)');
            return;
        }

        const bannerId = this.bannerAdId;
        if (!bannerId) {
            console.warn('[AdMob] No banner ad ID configured');
            return;
        }

        try {
            await AdMobPlugin.showBanner({
                adId: bannerId,
                adSize: 'ADAPTIVE_BANNER',
                position: 'BOTTOM_CENTER',
                margin: 0,
                isTesting: AD_CONFIG.isTestMode,
            });
            console.log('[AdMob] Banner shown successfully');
            FirebaseService.getInstance().logAdBannerShown();
        } catch (err) {
            console.warn('[AdMob] Banner show failed:', err);
        }
    }

    async hideBanner(): Promise<void> {
        if (!this.isNative || !AdMobPlugin) return;
        try {
            await AdMobPlugin.hideBanner();
            console.log('[AdMob] Banner hidden');
        } catch (err) {
            console.warn('[AdMob] Banner hide failed:', err);
        }
    }

    async removeBanner(): Promise<void> {
        if (!this.isNative || !AdMobPlugin) return;
        try {
            await AdMobPlugin.removeBanner();
            console.log('[AdMob] Banner removed');
        } catch (err) {
            console.warn('[AdMob] Banner remove failed:', err);
        }
    }
}
