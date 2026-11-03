package com.tolakstudio.colordrift;

import com.tiktok.TikTokBusinessSdk;

public class TikTokEvents {

    public static void trackLaunchApp() {
        try {
            TikTokBusinessSdk.trackEvent("LaunchAPP");
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public static void trackAchieveLevel() {
        try {
            TikTokBusinessSdk.trackEvent("AchieveLevel");
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public static void trackUnlockAchievement() {
        try {
            TikTokBusinessSdk.trackEvent("UnlockAchievement");
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public static void trackCompleteTutorial() {
        try {
            TikTokBusinessSdk.trackEvent("CompleteTutorial");
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public static void trackAdImpression() {
        try {
            TikTokBusinessSdk.trackEvent("InAppADImpr");
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public static void trackAdClick() {
        try {
            TikTokBusinessSdk.trackEvent("InAppADClick");
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public static void trackPurchase(String productId, String productName, double price, String currency) {
        try {
            // TikTok Business SDK trackEvent accepts JSONObject for properties
            org.json.JSONObject properties = new org.json.JSONObject();
            properties.put("content_id", productId);
            properties.put("content_name", productName);
            properties.put("value", price);
            properties.put("currency", currency != null ? currency : "USD");

            TikTokBusinessSdk.trackEvent("Purchase", properties);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
