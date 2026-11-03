// Color Drift - Lucky Wheel Component
// Watch ad → spin wheel → get a reward. Max 5 spins per day.

import { useState, useRef, useCallback } from 'react';
import { useGame } from '../store';
import { AdIcon, CloseIcon, GiftIcon } from './Icons';
import './Icons.css';
import './LuckyWheel.css';
import { FirebaseService } from '../services/FirebaseService';

interface WheelSlice {
    label: string;
    color: string;
    reward: 'token' | 'bonus500' | 'slowTime' | 'doubleNext' | 'extraLife' | 'nothing';
    icon: string; // SVG icon identifier
}

// Custom SVG icon renderer for wheel — unique to ColorDrift
function WheelIcon({ type, size = 22 }: { type: string; size?: number }) {
    const s = size;
    switch (type) {
        case 'diamond': // Token — diamond shape
            return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M12 2L4 9l8 13 8-13-8-7z" fill="#fff" opacity="0.9"/><path d="M12 2L4 9h16L12 2z" fill="#fff" opacity="0.6"/></svg>;
        case 'starburst': // Bonus 500 — starburst
            return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M12 1l2.5 7.5H22l-6 4.5 2.5 7.5L12 16l-6.5 4.5L8 13 2 8.5h7.5z" fill="#fff" opacity="0.9"/></svg>;
        case 'hourglass': // Slow Time — hourglass
            return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M6 2h12v4l-4 4 4 4v4H6v-4l4-4-4-4V2z" stroke="#fff" strokeWidth="2" fill="none" opacity="0.9"/><path d="M8 4h8v2l-3 3-1 1-1-1-3-3V4z" fill="#fff" opacity="0.5"/></svg>;
        case 'doubleup': // 2x Score — double chevron up
            return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M7 14l5-5 5 5" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9"/><path d="M7 20l5-5 5 5" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/></svg>;
        case 'shield': // Extra Life — shield
            return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M12 2L4 6v6c0 5.5 3.4 9.7 8 11 4.6-1.3 8-5.5 8-11V6l-8-4z" fill="#fff" opacity="0.9"/><path d="M10 12l2 2 4-4" stroke={type === 'shield' ? '#E8655A' : '#000'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
        case 'cycle': // Try Again — circular arrows
            return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M4 12a8 8 0 0114-5.3" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.7"/><path d="M20 12a8 8 0 01-14 5.3" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.7"/><path d="M18 3v4h-4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7"/><path d="M6 21v-4h4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7"/></svg>;
        default:
            return <span style={{ fontSize: s }}>●</span>;
    }
}

const WHEEL_SLICES_TR: WheelSlice[] = [
    { label: '+1 Devam Hakkı', color: '#E8A94E', reward: 'token', icon: 'diamond' },
    { label: '500 Puan', color: '#5BC49E', reward: 'bonus500', icon: 'starburst' },
    { label: 'Zaman Yavaşlat', color: '#9B7ED8', reward: 'slowTime', icon: 'hourglass' },
    { label: '2x Skor', color: '#4A90D9', reward: 'doubleNext', icon: 'doubleup' },
    { label: '+1 Can', color: '#E8655A', reward: 'extraLife', icon: 'shield' },
    { label: 'Tekrar Dene', color: '#444', reward: 'nothing', icon: 'cycle' },
];

const WHEEL_SLICES_EN: WheelSlice[] = [
    { label: '+1 Continue', color: '#E8A94E', reward: 'token', icon: 'diamond' },
    { label: '500 Pts', color: '#5BC49E', reward: 'bonus500', icon: 'starburst' },
    { label: 'Slow Time', color: '#9B7ED8', reward: 'slowTime', icon: 'hourglass' },
    { label: '2x Score', color: '#4A90D9', reward: 'doubleNext', icon: 'doubleup' },
    { label: '+1 Life', color: '#E8655A', reward: 'extraLife', icon: 'shield' },
    { label: 'Try Again', color: '#444', reward: 'nothing', icon: 'cycle' },
];

const MAX_SPINS_PER_DAY = 5;

export function LuckyWheel({ onClose }: { onClose: () => void }) {
    const { lang, showRewardedAdOnly, grantBonusToken, addBonusScore } = useGame();
    const [spinning, setSpinning] = useState(false);
    const [result, setResult] = useState<WheelSlice | null>(null);
    const [rotation, setRotation] = useState(0);
    const [adLoading, setAdLoading] = useState(false);
    const [spinsUsed, setSpinsUsed] = useState(() => {
        const today = new Date().toDateString();
        const saved = localStorage.getItem('wheelSpinsDate');
        if (saved === today) {
            return parseInt(localStorage.getItem('wheelSpinsCount') || '0', 10);
        }
        localStorage.setItem('wheelSpinsDate', today);
        localStorage.setItem('wheelSpinsCount', '0');
        return 0;
    });
    const wheelRef = useRef<HTMLDivElement>(null);

    const slices = lang === 'tr' ? WHEEL_SLICES_TR : WHEEL_SLICES_EN;
    const spinsLeft = MAX_SPINS_PER_DAY - spinsUsed;

    const applyReward = useCallback((reward: string) => {
        switch (reward) {
            case 'token':
            case 'extraLife':
                // Give +1 continue token
                grantBonusToken();
                break;
            case 'bonus500':
                // Add 500 bonus points
                addBonusScore(500);
                break;
            case 'slowTime':
                // Add 300 bonus points
                addBonusScore(300);
                break;
            case 'doubleNext':
                // Add 1000 bonus points
                addBonusScore(1000);
                break;
            // 'nothing' → no reward
        }
    }, [grantBonusToken, addBonusScore]);

    const handleSpin = async () => {
        if (spinning || spinsLeft <= 0) return;

        // Watch ad first (raw — no auto token)
        setAdLoading(true);
        const adOk = await showRewardedAdOnly();
        setAdLoading(false);

        if (!adOk) return;

        setSpinning(true);
        setResult(null);

        // Weighted random: 'nothing' has lower chance, tokens + bonus have higher
        const weights = [25, 20, 15, 15, 15, 10]; // token, bonus500, slowTime, doubleNext, extraLife, nothing
        const totalWeight = weights.reduce((a, b) => a + b, 0);
        let random = Math.random() * totalWeight;
        let winIndex = 0;
        for (let i = 0; i < weights.length; i++) {
            random -= weights[i];
            if (random <= 0) { winIndex = i; break; }
        }

        // Calculate rotation
        const sliceAngle = 360 / slices.length;
        const targetAngle = 360 - (winIndex * sliceAngle + sliceAngle / 2);
        const totalRotation = rotation + 1440 + targetAngle; // 4 full spins + target

        setRotation(totalRotation);

        // After spin completes
        setTimeout(() => {
            setSpinning(false);
            setResult(slices[winIndex]);

            // Update spin count
            const newCount = spinsUsed + 1;
            setSpinsUsed(newCount);
            localStorage.setItem('wheelSpinsCount', String(newCount));
            localStorage.setItem('wheelSpinsDate', new Date().toDateString());

            // Apply reward
            applyReward(slices[winIndex].reward);
            FirebaseService.getInstance().logWheelSpin(slices[winIndex].reward);
        }, 3500);
    };

    const sliceAngle = 360 / slices.length;

    return (
        <div className="wheel-overlay" onClick={result && !spinning ? onClose : undefined}>
            <div className="wheel-card" onClick={e => e.stopPropagation()}>
                <button className="wheel-close" onClick={onClose}><CloseIcon size={18} color="rgba(255,255,255,0.5)" /></button>

                <h3 className="wheel-title">
                    <GiftIcon size={20} color="#E8A94E" /> {lang === 'tr' ? 'Şans Çarkı' : 'Lucky Wheel'}
                </h3>
                <p className="wheel-spins-left">
                    {spinsLeft > 0
                        ? `${spinsLeft} ${lang === 'tr' ? 'çevirme hakkın var' : 'spins left'}`
                        : lang === 'tr' ? 'Yarın tekrar gel!' : 'Come back tomorrow!'}
                </p>

                {/* Wheel */}
                <div className="wheel-container">
                    <div className="wheel-pointer">▼</div>
                    <div
                        ref={wheelRef}
                        className="wheel-disc"
                        style={{ transform: `rotate(${rotation}deg)`, transition: spinning ? 'transform 3.5s cubic-bezier(0.17, 0.67, 0.12, 0.99)' : 'none' }}
                    >
                        {slices.map((slice, i) => (
                            <div
                                key={i}
                                className="wheel-slice"
                                style={{
                                    transform: `rotate(${i * sliceAngle}deg) skewY(-${90 - sliceAngle}deg)`,
                                    backgroundColor: slice.color,
                                }}
                            >
                                <span className="wheel-slice-label" style={{ transform: `skewY(${90 - sliceAngle}deg) rotate(${sliceAngle / 2}deg)` }}>
                                    <WheelIcon type={slice.icon} size={20} />
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Result */}
                {result && !spinning && (
                    <div className={`wheel-result ${result.reward === 'nothing' ? 'nothing' : 'win'}`}>
                        <span className="wheel-result-emoji"><WheelIcon type={result.icon} size={28} /></span>
                        <span className="wheel-result-text">{result.label}</span>
                    </div>
                )}

                {/* Spin Button */}
                {spinsLeft > 0 && !spinning && (
                    <button className={`wheel-spin-btn ${adLoading ? 'loading' : ''}`} onClick={handleSpin} disabled={adLoading || spinning}>
                        {adLoading
                            ? (lang === 'tr' ? 'Reklam Yükleniyor...' : 'Loading Ad...')
                            : <><AdIcon size={16} color="#fff" /> {lang === 'tr' ? 'Reklam İzle & Çevir' : 'Watch Ad & Spin'}</>
                        }
                    </button>
                )}
            </div>
        </div>
    );
}
