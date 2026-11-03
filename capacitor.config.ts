import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
    appId: 'com.tolakstudio.colordrift',
    appName: 'Color Drift',
    webDir: 'dist',
    server: {
        androidScheme: 'https',
        iosScheme: 'https',
    },
    android: {
        backgroundColor: '#0e1017',
    },
    ios: {
        backgroundColor: '#0e1017',
        contentInset: 'always',
        scheme: 'App',
    },
    plugins: {
        AdMob: {
            androidAppId: 'ca-app-pub-8510509699688125~9770112297',
            iosAppId: 'ca-app-pub-8510509699688125~2048665211',
        },
    },
};

export default config;
