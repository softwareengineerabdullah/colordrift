// Color Drift - Stats Screen (SVG Icons — No Emojis)

import { useGame } from '../store';
import { BackIcon, FireIcon, LockIcon, RankSvgIcon, BadgeSvgIcon } from '../components';
import { getRank, BADGES, getAverageCombo, getReverseRate } from '../game';
import '../components/Icons.css';
import './StatsScreen.css';

export function StatsScreen() {
    const { state, t, lang, goToMenu } = useGame();
    const ls = state.lifetimeStats;
    const rank = getRank(ls.classicHighScore);
    const rankLabel = lang === 'tr' ? rank.label.tr : rank.label.en;

    const totalMinutes = Math.round(ls.totalPlayTimeMs / 60000);
    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    const playTimeStr = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;

    const avgCombo = getAverageCombo(ls);
    const reverseRate = getReverseRate(ls);

    return (
        <div className="stats-screen">
            <div className="stats-header">
                <button className="back-btn" onClick={goToMenu}><BackIcon size={16} color="rgba(255,255,255,0.5)" /> {t.back}</button>
                <h2 className="stats-title">{t.stats}</h2>
                <div className="stats-rank">
                    <span>{RankSvgIcon({ rankId: rank.id, size: 18, color: rank.color })}</span>
                    <span style={{ color: rank.color }}>{rankLabel}</span>
                </div>
            </div>

            {/* Streak Banner */}
            {ls.dailyStreak > 1 && (
                <div className="streak-banner">
                    <FireIcon size={14} color="#E8A94E" /> {ls.dailyStreak} {t.days} {t.dailyStreak}
                </div>
            )}

            {/* Stats Table */}
            <div className="stats-table">
                <div className="stat-row">
                    <span className="sr-label">{t.totalGames}</span>
                    <span className="sr-value">{ls.totalGames}</span>
                </div>
                <div className="stat-row">
                    <span className="sr-label">{t.totalCorrect}</span>
                    <span className="sr-value">{ls.totalCorrect}</span>
                </div>
                <div className="stat-row">
                    <span className="sr-label">{t.totalWrong}</span>
                    <span className="sr-value">{ls.totalWrong}</span>
                </div>
                <div className="stat-row">
                    <span className="sr-label">{t.bestCombo}</span>
                    <span className="sr-value">{ls.bestCombo}</span>
                </div>
                <div className="stat-row">
                    <span className="sr-label">{t.avgCombo}</span>
                    <span className="sr-value">{avgCombo}</span>
                </div>
                <div className="stat-row">
                    <span className="sr-label">{t.reverseRate}</span>
                    <span className="sr-value">{reverseRate}%</span>
                </div>
                <div className="stat-row">
                    <span className="sr-label">{t.highScore} (Classic)</span>
                    <span className="sr-value">{ls.classicHighScore}</span>
                </div>
                <div className="stat-row">
                    <span className="sr-label">{t.blitzHighScore}</span>
                    <span className="sr-value">{ls.blitzHighScore}</span>
                </div>
                <div className="stat-row">
                    <span className="sr-label">{t.playTime}</span>
                    <span className="sr-value">{playTimeStr}</span>
                </div>
            </div>

            {/* Badges Section */}
            <h3 className="badges-title">{t.badges}</h3>
            <div className="badges-grid">
                {BADGES.map(badge => {
                    const unlocked = state.badges.unlockedBadges.includes(badge.id);
                    const label = lang === 'tr' ? badge.label.tr : badge.label.en;
                    const desc = lang === 'tr' ? badge.desc.tr : badge.desc.en;
                    return (
                        <div key={badge.id} className={`badge-item ${unlocked ? 'unlocked' : 'locked'}`}>
                            <span className="badge-icon">{unlocked ? BadgeSvgIcon({ badgeId: badge.id, size: 20, color: '#E8A94E' }) : <LockIcon size={20} color="rgba(255,255,255,0.3)" />}</span>
                            <span className="badge-name">{label}</span>
                            <span className="badge-desc">{desc}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
