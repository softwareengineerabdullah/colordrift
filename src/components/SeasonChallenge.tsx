// Color Drift — Season Challenge Component (SVG Icons)

import { useState } from 'react';
import { useGame } from '../store';
import { TrophyIcon, TimerIcon, GamepadIcon, MedalBronzeIcon, MedalSilverIcon, MedalGoldIcon, CheckIcon, LockIcon, CloseIcon } from './Icons';
import './SeasonChallenge.css';

interface SeasonChallengeProps {
    onClose: () => void;
}

interface SeasonRewardDef {
    tier: 'bronze' | 'silver' | 'gold';
    target: number;
    icon: React.ReactNode;
    label: { tr: string; en: string };
}

const REWARDS: SeasonRewardDef[] = [
    { tier: 'bronze', target: 3000, icon: <MedalBronzeIcon size={22} />, label: { tr: '2 Token', en: '2 Tokens' } },
    { tier: 'silver', target: 8000, icon: <MedalSilverIcon size={22} />, label: { tr: '5 Token + Çark', en: '5 Tokens + Spin' } },
    { tier: 'gold', target: 15000, icon: <MedalGoldIcon size={22} />, label: { tr: '10 Token + Rozet', en: '10 Tokens + Badge' } },
];

export function SeasonChallenge({ onClose }: SeasonChallengeProps) {
    const { lang, seasonState, claimSeasonTier } = useGame();
    const [claiming, setClaiming] = useState<string | null>(null);

    if (!seasonState) return null;

    const goldTarget = 15000;
    const progress = Math.min(100, (seasonState.totalScore / goldTarget) * 100);

    // Days left in week
    const now = new Date();
    const dayOfWeek = now.getDay();
    const daysLeft = dayOfWeek === 0 ? 0 : 7 - dayOfWeek;

    const handleClaim = async (tier: 'bronze' | 'silver' | 'gold') => {
        setClaiming(tier);
        await claimSeasonTier(tier);
        setClaiming(null);
    };

    return (
        <div className="season-overlay" onClick={onClose}>
            <div className="season-card" onClick={e => e.stopPropagation()}>
                <button className="season-close" onClick={onClose}><CloseIcon size={16} color="rgba(255,255,255,0.5)" /></button>

                <div className="season-header">
                    <span className="season-trophy"><TrophyIcon size={24} color="#E8A94E" /></span>
                    <h2 className="season-title">
                        {lang === 'tr' ? 'Haftalık Mücadele' : 'Weekly Challenge'}
                    </h2>
                    <div className="season-timer">
                        <TimerIcon size={14} color="rgba(255,255,255,0.5)" /> {daysLeft} {lang === 'tr' ? 'gün kaldı' : 'days left'}
                    </div>
                </div>

                {/* Progress bar */}
                <div className="season-progress-area">
                    <div className="season-score">
                        <span className="season-score-value">{seasonState.totalScore.toLocaleString()}</span>
                        <span className="season-score-label">
                            / {goldTarget.toLocaleString()} {lang === 'tr' ? 'puan' : 'pts'}
                        </span>
                    </div>
                    <div className="season-progress-bar">
                        <div className="season-progress-fill" style={{ width: `${progress}%` }} />
                        {/* Tier markers */}
                        {REWARDS.map(r => (
                            <div
                                key={r.tier}
                                className={`season-tier-marker ${seasonState.totalScore >= r.target ? 'reached' : ''}`}
                                style={{ left: `${(r.target / goldTarget) * 100}%` }}
                            >
                                {r.icon}
                            </div>
                        ))}
                    </div>
                    <div className="season-games">
                        <GamepadIcon size={14} color="rgba(255,255,255,0.5)" /> {seasonState.gamesPlayed} {lang === 'tr' ? 'oyun oynandı' : 'games played'}
                    </div>
                </div>

                {/* Reward tiers */}
                <div className="season-rewards">
                    {REWARDS.map(r => {
                        const reached = seasonState.totalScore >= r.target;
                        const claimed = seasonState.claimedTiers.includes(r.tier);
                        const canClaim = reached && !claimed;

                        return (
                            <div key={r.tier} className={`season-reward-item ${reached ? 'reached' : 'locked'} ${claimed ? 'claimed' : ''}`}>
                                <div className="season-reward-emoji">{r.icon}</div>
                                <div className="season-reward-info">
                                    <div className="season-reward-target">
                                        {r.target.toLocaleString()} {lang === 'tr' ? 'puan' : 'pts'}
                                    </div>
                                    <div className="season-reward-label">
                                        {lang === 'tr' ? r.label.tr : r.label.en}
                                    </div>
                                </div>
                                <div className="season-reward-action">
                                    {claimed && <span className="season-claimed-badge"><CheckIcon size={16} color="#5BC49E" /></span>}
                                    {canClaim && (
                                        <button
                                            className="season-claim-btn"
                                            onClick={() => handleClaim(r.tier)}
                                            disabled={claiming === r.tier}
                                        >
                                            {claiming === r.tier ? '...' : (lang === 'tr' ? 'Al' : 'Claim')}
                                        </button>
                                    )}
                                    {!reached && !claimed && (
                                        <span className="season-locked-icon"><LockIcon size={16} color="rgba(255,255,255,0.3)" /></span>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
