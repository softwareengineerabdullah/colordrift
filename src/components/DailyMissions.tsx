// Color Drift - Daily Missions Component (SVG Icons)

import { useState } from 'react';
import { useGame } from '../store';
import { generateDailyMissions, getMissionById } from '../game/missions';
import type { MissionProgress } from '../game/missions';
import { CloseIcon, AdIcon, CheckIcon, GiftIcon, MissionSvgIcon, CelebrationIcon } from './Icons';
import './Icons.css';
import './DailyMissions.css';

export function DailyMissions({ onClose }: { onClose: () => void }) {
    const { lang, missionState, claimMissionReward } = useGame();
    const [claimingId, setClaimingId] = useState<string | null>(null);

    if (!missionState) return null;

    const today = new Date().toDateString();
    const definitions = generateDailyMissions(today);

    const completedCount = missionState.missions.filter(m => m.completed).length;
    const rewardedCount = missionState.missions.filter(m => m.rewarded).length;

    const handleClaim = async (missionId: string) => {
        setClaimingId(missionId);
        await claimMissionReward(missionId);
        setClaimingId(null);
    };

    return (
        <div className="missions-overlay" onClick={onClose}>
            <div className="missions-card" onClick={e => e.stopPropagation()}>
                <button className="missions-close" onClick={onClose}>
                    <CloseIcon size={18} color="rgba(255,255,255,0.5)" />
                </button>

                <h3 className="missions-title">
                    <span className="missions-title-icon"><GiftIcon size={20} color="#5BC49E" /></span>
                    {lang === 'tr' ? 'Günlük Görevler' : 'Daily Missions'}
                </h3>

                <p className="missions-subtitle">
                    {lang === 'tr'
                        ? `${completedCount}/3 görev tamamlandı`
                        : `${completedCount}/3 missions completed`}
                </p>

                <div className="missions-list">
                    {missionState.missions.map((mp: MissionProgress) => {
                        const def = definitions.find(d => d.id === mp.missionId) || getMissionById(mp.missionId);
                        if (!def) return null;

                        const label = lang === 'tr' ? def.label.tr : def.label.en;
                        const rewardLabel = lang === 'tr' ? def.rewardLabel.tr : def.rewardLabel.en;
                        const percent = Math.min(100, Math.round((mp.current / mp.target) * 100));
                        const isClaiming = claimingId === mp.missionId;

                        return (
                            <div
                                key={mp.missionId}
                                className={`mission-item ${mp.completed ? 'completed' : ''} ${mp.rewarded ? 'rewarded' : ''}`}
                            >
                                <div className="mission-header">
                                    <span className="mission-emoji">{MissionSvgIcon({ missionId: mp.missionId, size: 18, color: mp.completed ? '#5BC49E' : '#E8A94E' })}</span>
                                    <div className="mission-info">
                                        <span className="mission-label">{label}</span>
                                        <span className="mission-reward-tag">
                                            <GiftIcon size={12} color="#E8A94E" /> {rewardLabel}
                                        </span>
                                    </div>
                                </div>

                                <div className="mission-progress-area">
                                    <div className="mission-progress-bar">
                                        <div
                                            className="mission-progress-fill"
                                            style={{ width: `${percent}%` }}
                                        />
                                    </div>
                                    <span className="mission-progress-text">
                                        {mp.current}/{mp.target}
                                    </span>
                                </div>

                                {mp.completed && !mp.rewarded && (
                                    <button
                                        className={`mission-claim-btn ${isClaiming ? 'loading' : ''}`}
                                        onClick={() => handleClaim(mp.missionId)}
                                        disabled={isClaiming}
                                    >
                                        {isClaiming
                                            ? (lang === 'tr' ? 'Yükleniyor...' : 'Loading...')
                                            : <>
                                                <AdIcon size={14} color="#fff" />
                                                {lang === 'tr' ? ' Ödül Al' : ' Claim'}
                                              </>
                                        }
                                    </button>
                                )}

                                {mp.rewarded && (
                                    <div className="mission-claimed-badge">
                                        <CheckIcon size={14} color="#5BC49E" />
                                        <span>{lang === 'tr' ? 'Alındı' : 'Claimed'}</span>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {rewardedCount === 3 && (
                    <p className="missions-all-done">
                        <CelebrationIcon size={16} color="#E8A94E" /> {lang === 'tr' ? 'Tüm görevler tamamlandı! Yarın gel!' : 'All done! Come back tomorrow!'}
                    </p>
                )}
            </div>
        </div>
    );
}
