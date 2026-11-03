// Color Drift - Privacy Policy Screen

import { useGame } from '../store';
import { CloseIcon } from '../components';
import './PrivacyPolicyScreen.css';

export function PrivacyPolicyScreen() {
    const { t, lang, goToMenu } = useGame();

    const contentTr = (
        <div className="privacy-content">
            <h2>Gizlilik Sözleşmesi</h2>
            <p><strong>Son Güncelleme:</strong> 7 Mart 2026</p>
            <p>
                Color Drift oyununu tercih ettiğiniz için teşekkür ederiz. Gizliliğiniz bizim için önemlidir.
                Bu gizlilik politikası, oyunumuzu oynarken hangi verilerin toplandığını ve nasıl kullanıldığını açıklar.
            </p>
            <h3>1. Veri Toplama ve Kullanımı</h3>
            <p>
                Color Drift, temel oyun deneyiminizi geliştirmek için yerel cihazınızda (çevrimdışı) oyun istatistikleri, skorlar ve ayarları saklar.
                Herhangi bir kişisel tanımlanabilir bilgi (PII) toplamıyoruz veya sunucularımızda saklamıyoruz.
            </p>
            <h3>2. Reklamlar (Google AdMob)</h3>
            <p>
                Oyunumuzu ücretsiz sunabilmek için üçüncü taraf reklam ağları (Google AdMob) kullanıyoruz.
                AdMob, size daha alakalı reklamlar gösterebilmek ve reklam performansını ölçmek için anonim veriler, cihaz tanımlayıcıları
                (örneğin Android Reklam Kimliği) ve çerezler toplayabilir.
            </p>
            <h3>3. Üçüncü Taraf Bağlantıları</h3>
            <p>
                Oyun içerisinde gösterilen reklamlar sizi üçüncü taraf web sitelerine yönlendirebilir.
                Söz konusu sitelerin içerikleri ve gizlilik politikaları bizim kontrolümüz altında değildir.
            </p>
            <h3>4. İletişim</h3>
            <p>
                Bu gizlilik sözleşmesi hakkında sorularınız varsa, lütfen uygulama mağazası sayfası üzerinden bizimle iletişime geçin.
            </p>
        </div>
    );

    const contentEn = (
        <div className="privacy-content">
            <h2>Privacy Policy</h2>
            <p><strong>Last Updated:</strong> March 7, 2026</p>
            <p>
                Thank you for choosing to play Color Drift. Your privacy is important to us.
                This privacy policy explains what information is collected and how it is used when you play our game.
            </p>
            <h3>1. Data Collection and Usage</h3>
            <p>
                Color Drift stores game statistics, scores, and settings locally on your device (offline) to enhance your core gaming experience.
                We do not collect or store any personally identifiable information (PII) on our servers.
            </p>
            <h3>2. Advertisements (Google AdMob)</h3>
            <p>
                To provide our game for free, we use third-party ad networks (Google AdMob).
                AdMob may collect anonymous data, device identifiers (such as Android Advertising ID), and use cookies to serve
                more relevant advertisements to you and measure ad performance.
            </p>
            <h3>3. Third-Party Links</h3>
            <p>
                Advertisements displayed in the game may redirect you to third-party websites.
                We have no control over the content and privacy policies of those sites.
            </p>
            <h3>4. Contact Us</h3>
            <p>
                If you have any questions about this privacy policy, please contact us via the app store page.
            </p>
        </div>
    );

    return (
        <div className="privacy-screen fade-in">
            <div className="privacy-header">
                <h1>{t.privacyPolicy}</h1>
                <button className="close-btn" onClick={goToMenu}>
                    <CloseIcon size={24} color="#FFF" />
                </button>
            </div>
            <div className="privacy-scroll-area">
                {lang === 'tr' ? contentTr : contentEn}
            </div>
            <div className="privacy-footer">
                <button className="back-btn" onClick={goToMenu}>
                    {t.back}
                </button>
            </div>
        </div>
    );
}
