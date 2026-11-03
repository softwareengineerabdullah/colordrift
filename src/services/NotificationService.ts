// Color Drift — Push Notification Service (v2)
// Oyuncuyu oyuna çeken, merak uyandıran bildirimler

export class NotificationService {
    private static instance: NotificationService;
    private initialized = false;

    static getInstance(): NotificationService {
        if (!NotificationService.instance) {
            NotificationService.instance = new NotificationService();
        }
        return NotificationService.instance;
    }

    async initialize(): Promise<void> {
        if (this.initialized) return;

        try {
            const cap = (window as any).Capacitor;
            if (!cap?.isNativePlatform?.()) return;

            const { LocalNotifications } = await import('@capacitor/local-notifications');

            const perm = await LocalNotifications.requestPermissions();
            if (perm.display !== 'granted') return;

            this.initialized = true;
            await this.cancelAll();
            await this.scheduleAll();

            console.log('[Notif] Scheduled');
        } catch (e) {
            console.log('[Notif] Not available:', e);
        }
    }

    private async cancelAll(): Promise<void> {
        try {
            const { LocalNotifications } = await import('@capacitor/local-notifications');
            const pending = await LocalNotifications.getPending();
            if (pending.notifications.length > 0) await LocalNotifications.cancel(pending);
        } catch { /* */ }
    }

    async scheduleAll(): Promise<void> {
        if (!this.initialized) return;

        try {
            const { LocalNotifications } = await import('@capacitor/local-notifications');
            const now = new Date();
            const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            const isTR = navigator.language?.startsWith('tr');

            // Helper: create date for today/tomorrow at given hour
            const atHour = (h: number, m = 0): Date => {
                const d = new Date(today);
                d.setHours(h, m, 0, 0);
                if (d.getTime() < now.getTime()) d.setDate(d.getDate() + 1);
                return d;
            };

            const notifications = [
                // 1. Sabah — Günlük bonus + merak
                {
                    id: 2001,
                    title: 'Color Drift 🎁',
                    body: isTR
                        ? pick(['Günlük hediye seni bekliyor! Aç ve kazan', 'Bedava token hazır! Bugün şansını dene', 'Günlük ödülünü almayı unutma 💎'])
                        : pick(['Your daily gift is waiting!', 'Free tokens ready! Try your luck', "Don't forget your daily reward 💎"]),
                    schedule: { at: atHour(9, 30), allowWhileIdle: true },
                },
                // 2. Öğlen — Challenge / Rekabet
                {
                    id: 2002,
                    title: 'Color Drift ⚡',
                    body: isTR
                        ? pick(['Bugün 50 combo yapabilir misin? 🔥', 'Rekorunu kırmak için mükemmel gün!', 'Hızlı bir Blitz tur? 60 sn yeter!'])
                        : pick(['Can you hit 50 combo today? 🔥', 'Perfect day to break your record!', 'Quick Blitz round? 60 sec is all it takes!']),
                    schedule: { at: atHour(12, 0), allowWhileIdle: true },
                },
                // 3. Öğleden sonra — FOMO / Sezon
                {
                    id: 2003,
                    title: 'Color Drift 🏆',
                    body: isTR
                        ? pick(['Haftalık sezon bitiyor! Ödüllerini topla', 'Gold hedefine kaç puan kaldı? Kontrol et!', 'Sezon ödüllerini kaçırma! ⏰'])
                        : pick(['Weekly season ending soon! Grab rewards', 'How close to Gold? Check now!', "Don't miss season rewards! ⏰"]),
                    schedule: { at: atHour(14, 30), allowWhileIdle: true },
                },
                // 4. İkindi — Zen mode & rahatlatıcı
                {
                    id: 2004,
                    title: 'Color Drift 🧘',
                    body: isTR
                        ? pick(['Molaya ihtiyacın mı var? Zen modunu dene', 'Rahatla, sonsuz can ile oyna 🌿', '5 dakika Zen modu, stresin ilacı!'])
                        : pick(['Need a break? Try Zen mode', 'Relax with infinite lives 🌿', '5 min of Zen mode = stress relief!']),
                    schedule: { at: atHour(16, 0), allowWhileIdle: true },
                },
                // 5. Akşam — Ana oyun çağrısı
                {
                    id: 2005,
                    title: 'Color Drift 🎮',
                    body: isTR
                        ? pick(['Akşam combo zamanı! En iyi performansın akşam', 'Bugün kaç renk bildin? Daha çok olabilir!', 'Reflekslerin hazır mı? Test zamanı 💪'])
                        : pick(['Evening combo time! Peak performance hour', 'How many colors today? You can do more!', 'Reflexes ready? Time to test 💪']),
                    schedule: { at: atHour(19, 0), allowWhileIdle: true },
                },
                // 6. Gece — Çark / Bonus
                {
                    id: 2006,
                    title: 'Color Drift 🎰',
                    body: isTR
                        ? pick(['Çark çevirmedin bugün! Hediye kaçmasın', 'Şans çarkında büyük ödül seni bekliyor', 'Son şans! Çarkı çevir, token kazan 🎁'])
                        : pick(["You haven't spun the wheel today!", 'Big reward waiting on the wheel', 'Last chance! Spin & win tokens 🎁']),
                    schedule: { at: atHour(21, 0), allowWhileIdle: true },
                },
                // 7. Seri koruma — 22 saat sonra
                {
                    id: 2007,
                    title: 'Color Drift 🔥',
                    body: isTR
                        ? pick(['Günlük serin tehlikede! 1 oyun oyna, serini koru', 'Serin sıfırlanmak üzere 😢 Hemen gir!', 'Streak kaybetme! Sadece 1 oyun yeter'])
                        : pick(['Your streak is at risk! Play 1 game to save it', 'Streak about to reset 😢 Jump in!', "Don't lose your streak! Just 1 game"]),
                    schedule: { at: new Date(now.getTime() + 22 * 60 * 60 * 1000), allowWhileIdle: true },
                },
            ];

            await LocalNotifications.schedule({
                notifications: notifications.map(n => ({
                    ...n,
                    sound: 'default',
                    smallIcon: 'ic_stat_icon_config_sample',
                })),
            });
        } catch (e) {
            console.log('[Notif] Schedule error:', e);
        }
    }
}

function pick(arr: string[]): string {
    return arr[Math.floor(Math.random() * arr.length)];
}
