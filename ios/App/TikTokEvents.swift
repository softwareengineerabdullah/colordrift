import Foundation
import TikTokBusinessSDK

/// ColorDrift oyunu için TikTok event tracking helper
struct TikTokEvents {

    // MARK: - Oyun Eventleri

    /// Uygulama açıldığında çağır (AppDelegate'den otomatik çağrılıyor)
    static func trackLaunchApp() {
        let event = TikTokBaseEvent(eventName: TTEventName.launchAPP.rawValue)
        TikTokBusiness.trackTTEvent(event)
    }

    /// Yeni seviye tamamlandığında çağır
    static func trackAchieveLevel() {
        let event = TikTokBaseEvent(eventName: TTEventName.achieveLevel.rawValue)
        TikTokBusiness.trackTTEvent(event)
    }

    /// Başarım açıldığında çağır
    static func trackUnlockAchievement() {
        let event = TikTokBaseEvent(eventName: TTEventName.unlockAchievement.rawValue)
        TikTokBusiness.trackTTEvent(event)
    }

    /// Tutorial tamamlandığında çağır
    static func trackCompleteTutorial() {
        let event = TikTokBaseEvent(eventName: TTEventName.completeTutorial.rawValue)
        TikTokBusiness.trackTTEvent(event)
    }

    /// Reklam gösterildiğinde çağır
    static func trackAdImpression() {
        let event = TikTokBaseEvent(eventName: TTEventName.inAppADImpr.rawValue)
        TikTokBusiness.trackTTEvent(event)
    }

    /// Reklama tıklandığında çağır
    static func trackAdClick() {
        let event = TikTokBaseEvent(eventName: TTEventName.inAppADClick.rawValue)
        TikTokBusiness.trackTTEvent(event)
    }

    /// In-app satın alma yapıldığında çağır
    static func trackPurchase(productId: String, productName: String, price: Double, currency: TTCurrency = .USD) {
        let event: TikTokContentsEvent = TikTokPurchaseEvent()
        event.setContentId(productId)
        event.setCurrency(currency)
        event.setDescription(productName)
        event.setValue(String(price))

        let content = TikTokContentParams()
        content.price = NSNumber(value: price)
        content.quantity = 1
        content.contentName = productName
        event.setContents([content])

        TikTokBusiness.trackTTEvent(event)
    }
}
