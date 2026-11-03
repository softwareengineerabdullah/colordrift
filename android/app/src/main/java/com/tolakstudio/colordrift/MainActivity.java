package com.tolakstudio.colordrift;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

import com.tiktok.TikTokBusinessSdk;
import com.tiktok.TikTokBusinessSdk.TTConfig;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        
        try {
            // Android SDK'sında TikTok App ID ve Access Token yapılandırması
            TTConfig ttConfig = new TTConfig(getApplicationContext())
                .setAppId("7635715116092522504");
            TikTokBusinessSdk.initializeSdk(ttConfig);
            TikTokEvents.trackLaunchApp();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
