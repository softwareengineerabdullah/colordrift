// Color Drift - DailyBonus Component (SVG Icons)

import { useState } from 'react';
import { useGame } from '../store';
import { GiftIcon, CheckIcon, CloseIcon, SlowTimeIcon, TicketIcon } from './Icons';
import './Icons.css';
import './DailyBonus.css';

export function DailyBonus() {
    const { canClaimDailyBonus, claimDailyBonus, watchAdForDailyExtra, t } = useGame();
    const [show, setShow] = useState(canClaimDailyBonus);
    const [claimed, setClaimed] = useState(false);
    const [adLoading, setAdLoading] = useState(false);
    const [adSuccess, setAdSuccess] = useState(false);

    if (!show) return null;

    const handleClaim = () => {
        claimDailyBonus();
        setClaimed(true);
    };

    const handleWatchAd = async () => {
        setAdLoading(true);
        const ok = await watchAdForDailyExtra();
        setAdLoading(false);
        if (ok) {
            setAdSuccess(true);
            setTimeout(() => setShow(false), 1200);
        }
    };

    const handleClose = () => {
        setShow(false);
    };

    return (
        <div className="daily-overlay" onClick={claimed ? handleClose : undefined}>
            <div className="daily-card" onClick={e => e.stopPropagation()}>
                <div className="daily-icon"><GiftIcon size={40} color="#E8A94E" /></div>
                <h3 className="daily-title">{t.dailyBonus}</h3>
                <p className="daily-desc">{t.dailyBonusDesc}</p>

                {!claimed ? (
                    <button className="daily-btn claim-btn" onClick={handleClaim}>
                        {t.claim}
                    </button>
                ) : adSuccess ? (
                    <div className="daily-claimed-section">
                        <div className="daily-check"><CheckIcon size={28} color="#5BC49E" /></div>
                        <p style={{ color: '#5BC49E', fontWeight: 600, fontSize: '0.95rem', margin: '8px 0 0', display: 'flex', alignItems: 'center', gap: '4px' }}>+1 <TicketIcon size={14} color="#E8A94E" /></p>
                    </div>
                ) : (
                    <div className="daily-claimed-section">
                        <div className="daily-check"><CheckIcon size={24} color="#5BC49E" /></div>
                        <button
                            className={`daily-btn ad-btn ${adLoading ? 'loading' : ''}`}
                            onClick={handleWatchAd}
                            disabled={adLoading}
                        >
                            {adLoading ? <SlowTimeIcon size={16} color="#fff" /> : t.watchAdExtra}
                        </button>
                        <button className="daily-btn close-btn" onClick={handleClose}>
                            <CloseIcon size={14} color="rgba(255,255,255,0.5)" />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
