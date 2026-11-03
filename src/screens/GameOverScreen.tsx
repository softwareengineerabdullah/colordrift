// Color Drift - Game Over Screen (v2.0 — SVG Icons, No Emojis)

import { useState, useEffect } from 'react';
import { useGame } from '../store';
import { TrophyIcon, BlitzIcon, DiceIcon, AdIcon, SlowTimeIcon, ShareCard, RankSvgIcon, GamepadIcon, CheckIcon, CloseIcon } from '../components';
import { getRank, getNextRank } from '../game';
import '../components/Icons.css';
import './GameOverScreen.css';

export function GameOverScreen() {
    const {
        state, t, lang, goToMenu, useContinue,
        watchAdForContinue, showRewardedAdOnly, isNewHighScore, canDoubleOrNothing, startDoubleOrNothing,
        addBonusScore, showInterstitialAndReplay,
    } = useGame();

    const [adLoading, setAdLoading] = useState(false);
    const [confettiPieces, setConfettiPieces] = useState<{ id: number; x: number; delay: number; color: string }[]>([]);
    const [doubleResult, setDoubleResult] = useState<'success' | 'fail' | null>(null);
    const [showDoNPrompt, setShowDoNPrompt] = useState(false);
    const [bonusClaimed, setBonusClaimed] = useState(false);
    const [bonusLoading, setBonusLoading] = useState(false);

    const rank = getRank(state.score);
    const nextRank = getNextRank(state.score);
    const rankLabel = lang === 'tr' ? rank.label.tr : rank.label.en;

    // Detect DoN result
    useEffect(() => {
        if (state.doubleOrNothing.isActive) return;
        if (state.doubleOrNothing.originalScore > 0) {
            if (state.score === state.doubleOrNothing.originalScore * 2) setDoubleResult('success');
            else if (state.score === 0) setDoubleResult('fail');
        }
    }, [state.doubleOrNothing, state.score]);

    // Confetti
    useEffect(() => {
        if (isNewHighScore) {
            setConfettiPieces(Array.from({ length: 12 }, (_, i) => ({
                id: i, x: 10 + Math.random() * 80, delay: Math.random() * 500,
                color: ['#E8655A', '#4A90D9', '#5BC49E', '#E8A94E', '#9B7ED8'][i % 5],
            })));
        }
    }, [isNewHighScore]);

    const handleContinue = async () => {
        setAdLoading(true);
        const ok = await watchAdForContinue();
        setAdLoading(false);
        if (ok) {
            // eslint-disable-next-line react-hooks/rules-of-hooks
            useContinue();
        }
    };

    const handleBonusAd = async () => {
        setBonusLoading(true);
        const ok = await showRewardedAdOnly();
        setBonusLoading(false);
        if (ok) { addBonusScore(500); setBonusClaimed(true); }
    };

    const isPerfect = state.sessionWrongCount === 0 && state.sessionStats.totalCorrect > 0;
    const sessionSec = Math.round((Date.now() - state.sessionStats.startTime) / 1000);
    const timeStr = sessionSec >= 60 ? `${Math.floor(sessionSec / 60)}m ${sessionSec % 60}s` : `${sessionSec}s`;

    // Mode label
    const modeLabel = state.mode === 'blitz' ? 'Blitz' : state.mode === 'zen' ? 'Zen' : '';
    const modeColor = state.mode === 'blitz' ? '#9B7ED8' : state.mode === 'zen' ? '#2DD4BF' : '';

    return (
        <div className="gameover-screen">
            {/* Confetti */}
            {confettiPieces.map(p => (
                <div key={p.id} className="confetti-piece"
                    style={{ left: `${p.x}%`, animationDelay: `${p.delay}ms`, backgroundColor: p.color }} />
            ))}

            {/* Header */}
            <div className="gameover-header">
                {isNewHighScore ? (
                    <>
                        <div className="trophy-icon"><TrophyIcon size={44} color="#E8A94E" /></div>
                        <h2 className="gameover-title new-record">{t.newHighScore}</h2>
                    </>
                ) : doubleResult === 'success' ? (
                    <h2 className="gameover-title double-win">{t.doubleSuccess}</h2>
                ) : doubleResult === 'fail' ? (
                    <h2 className="gameover-title double-lose">{t.doubleFailed}</h2>
                ) : (
                    <h2 className="gameover-title">{t.gameOver}</h2>
                )}
                {modeLabel && !isNewHighScore && (
                    <div className="mode-tag" style={{ color: modeColor }}>
                        {state.mode === 'blitz' && <BlitzIcon size={12} color={modeColor} />} {modeLabel}
                    </div>
                )}
            </div>

            {isPerfect && !doubleResult && (
                <div className="perfect-game-banner">{t.perfectGame}</div>
            )}

            {/* Score + Rank — Compact */}
            <div className="go-score-rank">
                <span className="go-score-label">{t.score}</span>
                <span className={`go-score-value ${doubleResult === 'success' ? 'doubled' : ''}`}>
                    {state.score.toLocaleString()}
                </span>
                <div className="go-rank-inline" style={{ color: rank.color }}>
                    {RankSvgIcon({ rankId: rank.id, size: 16, color: rank.color })} {rankLabel}
                </div>
            </div>

            {/* Stats — Inline row */}
            <div className="go-stats-row">
                <div className="go-stat">
                    <span className="go-stat-val">{state.sessionStats.maxCombo}x</span>
                    <span className="go-stat-lbl">{t.combo}</span>
                </div>
                <div className="go-stat-divider" />
                <div className="go-stat">
                    <span className="go-stat-val">{state.sessionStats.totalCorrect}</span>
                    <span className="go-stat-lbl">{t.totalCorrect}</span>
                </div>
                <div className="go-stat-divider" />
                <div className="go-stat">
                    <span className="go-stat-val">{timeStr}</span>
                    <span className="go-stat-lbl"><SlowTimeIcon size={10} color="rgba(255,255,255,0.3)" /></span>
                </div>
            </div>

            {/* Next rank hint */}
            {nextRank && (
                <div className="go-next-rank">
                    {RankSvgIcon({ rankId: nextRank.id, size: 14, color: nextRank.color })} {nextRank.minScore - state.score} {t.pointsToNext}
                </div>
            )}

            {/* === Actions === */}
            <div className="go-actions">
                {/* Revenue: Continue with Ad (classic only, first death) */}
                {!state.hasUsedContinue && (state.mode === 'classic' || state.mode === 'zen') && !doubleResult && (
                    <button className={`go-btn continue-btn ${adLoading ? 'loading' : ''}`}
                        onClick={handleContinue} disabled={adLoading}
                    >
                        {adLoading ? <SlowTimeIcon size={16} color="#fff" /> : <><AdIcon size={16} color="#fff" /> {t.continuePlay}</>}
                    </button>
                )}

                {/* Revenue: Bonus Ad +500 pts */}
                {!bonusClaimed ? (
                    <button className={`go-btn bonus-btn ${bonusLoading ? 'loading' : ''}`}
                        onClick={handleBonusAd} disabled={bonusLoading}
                    >
                        {bonusLoading
                            ? <SlowTimeIcon size={16} color="#fff" />
                            : <><AdIcon size={16} color="#fff" /> {lang === 'tr' ? 'Reklam İzle → +500' : 'Watch Ad → +500'}</>}
                    </button>
                ) : (
                    <div className="bonus-claimed"><CheckIcon size={16} color="#5BC49E" /> +500 {lang === 'tr' ? 'Eklendi' : 'Added'}</div>
                )}

                {/* Primary: Play Again */}
                <button
                    className={`go-btn play-again-btn ${state.mode === 'blitz' ? 'blitz' : ''} ${state.mode === 'zen' ? 'zen' : ''}`}
                    onClick={() => showInterstitialAndReplay(state.mode)}
                >
                    <GamepadIcon size={16} color="#fff" /> {t.playAgain}
                </button>

                {/* Share + Menu row */}
                <div className="go-bottom-row">
                    <ShareCard />

                    {/* DoN chip */}
                    {canDoubleOrNothing && !doubleResult && (
                        <button className="go-chip don-chip" onClick={() => setShowDoNPrompt(true)}>
                            <DiceIcon size={14} color="#E8A94E" /> {lang === 'tr' ? 'x2 Risk' : 'x2 Risk'}
                        </button>
                    )}

                    <button className="go-chip menu-chip" onClick={goToMenu}>{t.mainMenu}</button>
                </div>
            </div>

            {/* DoN Prompt */}
            {showDoNPrompt && (
                <div className="don-prompt-overlay" onClick={() => setShowDoNPrompt(false)}>
                    <div className="don-prompt-card" onClick={e => e.stopPropagation()}>
                        <div className="don-prompt-icon"><DiceIcon size={36} color="#E8A94E" /></div>
                        <h3 className="don-prompt-title">{t.donPromptTitle}</h3>
                        <p className="don-prompt-desc">{t.doubleOrNothingDesc}</p>
                        <div className="don-prompt-stakes">
                            <div className="don-stake-item win">
                                <span className="don-stake-label"><CheckIcon size={14} color="#5BC49E" /> {lang === 'tr' ? 'Kazanırsan' : 'Win'}:</span>
                                <span className="don-stake-value">{state.score} → {state.score * 2}</span>
                            </div>
                            <div className="don-stake-item lose">
                                <span className="don-stake-label"><CloseIcon size={14} color="#E8655A" /> {lang === 'tr' ? 'Kaybedersen' : 'Lose'}:</span>
                                <span className="don-stake-value">{state.score} → 0</span>
                            </div>
                        </div>
                        <div className="don-prompt-actions">
                            <button className="don-prompt-btn play" onClick={() => { setShowDoNPrompt(false); startDoubleOrNothing(); }}>{t.donPromptPlay}</button>
                            <button className="don-prompt-btn cancel" onClick={() => setShowDoNPrompt(false)}>{t.donPromptCancel}</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
