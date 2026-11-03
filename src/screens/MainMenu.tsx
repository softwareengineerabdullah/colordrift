// Color Drift - Main Menu (v2.0 — Clean & Minimal, SVG Icons)

import { useState } from 'react';
import { useGame } from '../store';
import {
    DailyBonus, LuckyWheel, DailyMissions, ThemeShop, SeasonChallenge, BottomDrawer,
    ClassicIcon, BlitzIcon, ZenIcon, TicketIcon, GiftIcon,
    TrophyIcon, ClipboardIcon, PaletteIcon, StatsIcon, SoundOnIcon, SoundOffIcon,
    ShieldBadgeIcon, RankSvgIcon,
} from '../components';
import { getRank, getNextRank } from '../game';
import type { GameMode } from '../game';
import '../components/Icons.css';
import './MainMenu.css';

export function MainMenu() {
    const { startGame, goToStats, goToPrivacy, state, t, toggleSound, soundEnabled, lang, missionState, seasonState } = useGame();
    const [selectedMode, setSelectedMode] = useState<GameMode>('classic');
    const [showWheel, setShowWheel] = useState(false);
    const [showMissions, setShowMissions] = useState(false);
    const [showThemes, setShowThemes] = useState(false);
    const [showSeason, setShowSeason] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const classicRank = getRank(state.highScore);
    const rankLabel = lang === 'tr' ? classicRank.label.tr : classicRank.label.en;
    const nextRank = getNextRank(state.highScore);

    let progressPercent = 100;
    if (nextRank) {
        const diff = nextRank.minScore - classicRank.minScore;
        const progress = state.highScore - classicRank.minScore;
        progressPercent = Math.min(100, Math.round((progress / diff) * 100));
    }

    const hasUnclaimedMission = missionState?.missions.some(m => m.completed && !m.rewarded) ?? false;
    const seasonProgress = seasonState ? Math.min(100, Math.round((seasonState.totalScore / 15000) * 100)) : 0;

    // Best score for selected mode
    const bestScore = selectedMode === 'classic' ? state.highScore
        : selectedMode === 'blitz' ? state.blitzHighScore
        : state.zenHighScore;

    // Drawer items — secondary features (SVG icons)
    const drawerItems = [
        { icon: <TrophyIcon size={18} color="#E8A94E" />, label: lang === 'tr' ? 'Sezon' : 'Season', onClick: () => setShowSeason(true), badge: seasonProgress > 0 && seasonProgress < 100 },
        { icon: <PaletteIcon size={18} color="#9B7ED8" />, label: lang === 'tr' ? 'Temalar' : 'Themes', onClick: () => setShowThemes(true) },
        { icon: <StatsIcon size={18} color="#4A90D9" />, label: t.stats, onClick: goToStats },
        { icon: soundEnabled ? <SoundOnIcon size={18} color="rgba(255,255,255,0.6)" /> : <SoundOffIcon size={18} color="rgba(255,255,255,0.35)" />, label: soundEnabled ? t.soundOn : t.soundOff, onClick: toggleSound },
        { icon: <ShieldBadgeIcon size={18} color="rgba(255,255,255,0.4)" />, label: lang === 'tr' ? 'Gizlilik' : 'Privacy', onClick: goToPrivacy },
    ];

    return (
        <div className="main-menu">
            <DailyBonus />
            {showWheel && <LuckyWheel onClose={() => setShowWheel(false)} />}
            {showMissions && <DailyMissions onClose={() => setShowMissions(false)} />}
            {showThemes && <ThemeShop onClose={() => setShowThemes(false)} />}
            {showSeason && <SeasonChallenge onClose={() => setShowSeason(false)} />}
            <BottomDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} items={drawerItems} />

            {/* Brand Logo — Premium SVG Ring */}
            <div className="menu-logo-area">
                <div className="logo-ring">
                    <svg width="80" height="80" viewBox="0 0 180 180" className="menu-ring-svg">
                        <circle cx="90" cy="90" r="72" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="2" />
                        <path d="M 90.0 25.0 A 65 65 0 0 1 147.4 59.5" fill="none" stroke="#9B7ED8" strokeWidth="14" strokeLinecap="round" className="menu-seg" />
                        <path d="M 151.8 69.9 A 65 65 0 0 1 136.8 135.2" fill="none" stroke="#4A90D9" strokeWidth="14" strokeLinecap="round" className="menu-seg" />
                        <path d="M 128.2 142.6 A 65 65 0 0 1 61.5 148.4" fill="none" stroke="#E8655A" strokeWidth="14" strokeLinecap="round" className="menu-seg" />
                        <path d="M 51.8 142.6 A 65 65 0 0 1 25.6 81.0" fill="none" stroke="#5BC49E" strokeWidth="14" strokeLinecap="round" className="menu-seg" />
                        <path d="M 28.2 69.9 A 65 65 0 0 1 78.7 26.0" fill="none" stroke="#E8A94E" strokeWidth="14" strokeLinecap="round" className="menu-seg" />
                        <circle cx="90" cy="90" r="12" fill="rgba(234,234,234,0.8)" />
                    </svg>
                </div>
                <h1 className="menu-title">Color<span className="title-accent">Drift</span></h1>
            </div>

            {/* Rank Badge (compact) — SVG icon instead of emoji */}
            {state.highScore > 0 && (
                <div className="menu-rank-compact">
                    <span className="rank-icon">{RankSvgIcon({ rankId: classicRank.id, size: 16, color: classicRank.color })}</span>
                    <span className="rank-name" style={{ color: classicRank.color }}>{rankLabel}</span>
                    {nextRank && (
                        <div className="rank-progress-mini">
                            <div className="rank-progress-mini-fill" style={{ width: `${progressPercent}%`, backgroundColor: classicRank.color }} />
                        </div>
                    )}
                </div>
            )}

            {/* Best Score — single line */}
            {bestScore > 0 && (
                <div className="menu-best-score">
                    <span className="best-score-label">
                        {selectedMode === 'classic' ? t.highScore : selectedMode === 'blitz' ? t.blitzHighScore : `Zen ${t.highScore}`}
                    </span>
                    <span className="best-score-value" style={{
                        color: selectedMode === 'classic' ? '#fff' : selectedMode === 'blitz' ? '#9B7ED8' : '#2DD4BF'
                    }}>
                        {bestScore.toLocaleString()}
                    </span>
                </div>
            )}

            {/* Mode Selector (3 tabs) — SVG icons */}
            <div className="mode-selector">
                <button className={`mode-btn ${selectedMode === 'classic' ? 'active' : ''}`} onClick={() => setSelectedMode('classic')}>
                    <span className="mode-icon"><ClassicIcon size={18} color={selectedMode === 'classic' ? '#EAEAEA' : 'rgba(255,255,255,0.35)'} /></span>
                    <span className="mode-name">{t.classicMode}</span>
                </button>
                <button className={`mode-btn ${selectedMode === 'blitz' ? 'active' : ''}`} onClick={() => setSelectedMode('blitz')}>
                    <span className="mode-icon"><BlitzIcon size={18} color={selectedMode === 'blitz' ? '#9B7ED8' : 'rgba(255,255,255,0.35)'} /></span>
                    <span className="mode-name">{t.blitzMode}</span>
                </button>
                <button className={`mode-btn ${selectedMode === 'zen' ? 'active' : ''}`} onClick={() => setSelectedMode('zen')}>
                    <span className="mode-icon"><ZenIcon size={18} color={selectedMode === 'zen' ? '#2DD4BF' : 'rgba(255,255,255,0.35)'} /></span>
                    <span className="mode-name">{t.zenMode}</span>
                </button>
            </div>

            {selectedMode !== 'classic' && (
                <div className={`mode-desc ${selectedMode === 'zen' ? 'zen-desc' : ''}`}>
                    {selectedMode === 'blitz' ? t.blitzDesc : t.zenDesc}
                </div>
            )}

            {/* Tokens */}
            {state.continueTokens > 0 && (
                <div className="menu-tokens">
                    <TicketIcon size={14} color="#E8A94E" />
                    <span className="token-count">{state.continueTokens}</span>
                </div>
            )}

            {/* PLAY Button */}
            <button
                className={`play-btn ${selectedMode === 'blitz' ? 'blitz' : ''} ${selectedMode === 'zen' ? 'zen' : ''}`}
                onClick={() => startGame(selectedMode)}
            >
                <span className="play-text">{t.play}</span>
            </button>

            {/* Features Row — Wheel & Missions */}
            <div className="menu-revenue-row">
                <button className="revenue-btn wheel-btn" onClick={() => setShowWheel(true)}>
                    <GiftIcon size={18} color="#E8A94E" />
                    <span>{lang === 'tr' ? 'Çark Çevir' : 'Spin Wheel'}</span>
                </button>
                <button className={`revenue-btn missions-btn ${hasUnclaimedMission ? 'has-reward' : ''}`} onClick={() => setShowMissions(true)}>
                    <ClipboardIcon size={18} color="#5BC49E" />
                    <span>{lang === 'tr' ? 'Görevler' : 'Missions'}</span>
                    {hasUnclaimedMission && <span className="notification-dot" />}
                </button>
            </div>

            {/* More Button */}
            <button className="more-btn" onClick={() => setDrawerOpen(true)}>
                <span className="more-dots">•••</span>
                <span className="more-label">{lang === 'tr' ? 'Daha Fazla' : 'More'}</span>
            </button>
        </div>
    );
}
