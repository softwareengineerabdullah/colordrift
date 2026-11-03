// Color Drift — Ad Configuration
// Central config for all ad-related settings. Easy to modify without touching logic.

export const AD_CONFIG = {
    // ═══ Real AdMob IDs (Production) ═══
    android: {
        appId: 'ca-app-pub-8510509699688125~9770112297',
        interstitialId: 'ca-app-pub-8510509699688125/3204703948',
        rewardedId: 'ca-app-pub-8510509699688125/1155612335',
        bannerId: '', // Android'de banner yok
    },
    ios: {
        appId: 'ca-app-pub-8510509699688125~2048665211',
        interstitialId: 'ca-app-pub-8510509699688125/3721778881',
        rewardedId: 'ca-app-pub-8510509699688125/2408697213',
        bannerId: 'ca-app-pub-8510509699688125/8346185274', // iOS banner
    },

    // ═══ Google Test IDs (Development) ═══
    testInterstitialId: 'ca-app-pub-3940256099942544/1033173712',
    testRewardedId: 'ca-app-pub-3940256099942544/5224354917',

    // ═══ Environment ═══
    // true in dev, false in production build
    get isTestMode(): boolean {
        try {
            return import.meta.env?.DEV ?? false;
        } catch {
            return false;
        }
    },

    // ═══ Recording Mode ═══
    // Video çekimleri için (ios/android) reklamları kapatır. TestFlight/App Store için FALSE olmalı.
    isRecordingMode: false,

    // ═══ Platform Detection ═══
    get isIOS(): boolean {
        try {
            const cap = (window as any).Capacitor;
            return cap?.getPlatform?.() === 'ios';
        } catch {
            return false;
        }
    },

    // ═══ Frequency Rules ═══
    interstitialEveryNGames: 1,       // Show interstitial every N completed games (changed from 2 to 1 for more ads)
    maxInterstitialsPerSession: 10,   // Max interstitials per app session (increased)
    maxRewardedPerSession: 10,        // Max rewarded ads per app session (increased)

    // ═══ Exclusion Rules ═══
    skipAfterContinue: true,          // Don't show interstitial if player used continue
    skipAfterDoubleOrNothing: true,   // Don't show interstitial after DoN round

    // ═══ Timing ═══
    interstitialDelayMs: 600,         // Wait before showing interstitial (let gameover render)
    minTimeBetweenInterstitialsMs: 30_000, // Minimum 30s between interstitials (decreased from 60s)

    // ═══ Banner ═══
    showBannerOnIOS: true,             // Only show banner on iOS

    // ═══ Package ═══
    packageName: 'com.tolakstudio.colordrift',
} as const;
