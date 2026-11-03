// Color Drift - Game Screen (Premium SVG Icons + DoN Support + Tutorial)

import { useState, useEffect, useRef, useCallback } from 'react';
import { useGame } from '../store';
import { ColorCard, TargetDisplay, HeartIcon, SlowTimeIcon, FireIcon, DiceIcon, PauseIcon, HomeIcon, PlayIcon, Tutorial, isTutorialSeen } from '../components';
import { getComboMultiplier, BLITZ_DURATION_MS } from '../game';
import '../components/Icons.css';
import './GameScreen.css';
import { tutorialActiveRef } from '../store/tutorialRef';

export function GameScreen() {
    const {
        state, t, lang, selectColor, handleTimeUp, useSlowTime,
        scorePopup, perfectPopup, showComboMilestone, arcadePopup,
        roundStartTime, backgroundColor, resetRoundTimer, goToMenu
    } = useGame();

    const { round, lives, score, combo, roundNumber, mode, powerUps, blitzTimeLeft, isTransitioning, inputLocked } = state;

    // Card feedback
    const [feedbackCardId, setFeedbackCardId] = useState<string | null>(null);
    const [feedbackType, setFeedbackType] = useState<'correct' | 'wrong'>('correct');

    // Particles
    const [particles, setParticles] = useState<{ id: number; x: number; y: number; color: string }[]>([]);

    // Second chance flash
    const [secondChanceFlash, setSecondChanceFlash] = useState(false);

    // --- References for 60fps buttery smooth direct DOM updates ---
    const timerProgressRef = useRef(1);
    const timerBarFluidRef = useRef<HTMLDivElement>(null);
    const timerRef = useRef<ReturnType<typeof requestAnimationFrame> | null>(null);
    const timeUpCalledRef = useRef(false);

    // Pause state
    const [isPaused, setIsPaused] = useState(false);
    const isPausedRef = useRef(false);

    // Tutorial state — shows on first play
    const [showTutorial, setShowTutorial] = useState(() => {
        const shouldShow = !isTutorialSeen();
        tutorialActiveRef.current = shouldShow;
        return shouldShow;
    });

    const handleTutorialDismiss = useCallback(() => {
        setShowTutorial(false);
        tutorialActiveRef.current = false;
        // Reset the round timer so it starts fresh from NOW
        resetRoundTimer();
    }, [resetRoundTimer]);

    // Timer animation — fires when round changes or roundStartTime updates
    // KEY FIX: Immune to iOS document.hidden bugs. Uses frame delta to detect suspension.
    useEffect(() => {
        if (!round || (state.phase !== 'playing' && state.phase !== 'doubleOrNothing')) return;
        if (showTutorial) return;
        if (!roundStartTime || roundStartTime <= 0) return;

        timeUpCalledRef.current = false;
        timerProgressRef.current = 1;

        if (timerBarFluidRef.current) {
            timerBarFluidRef.current.style.width = '100%';
            timerBarFluidRef.current.style.backgroundColor = 'var(--timer-normal)';
        }

        const duration = round.timerMs;
        const alreadyElapsed = Date.now() - roundStartTime;

        // If roundStartTime is stale (e.g., set during tutorial), start fresh from now
        let effectiveStart = alreadyElapsed > duration ? Date.now() : roundStartTime;
        let lastFrameTime = Date.now();

        const tick = () => {
            const now = Date.now();
            const frameDelta = now - lastFrameTime;
            lastFrameTime = now;

            // If requestAnimationFrame was paused (Ad, Background, etc.) for > 500ms
            if (frameDelta > 500) {
                effectiveStart += frameDelta;
            }

            // User initiated pause
            if (isPausedRef.current) {
                effectiveStart += frameDelta;
                timerRef.current = requestAnimationFrame(tick);
                return; // Skip timer drain
            }

            const elapsed = now - effectiveStart;
            const remaining = Math.max(0, 1 - Math.max(0, elapsed) / duration);
            timerProgressRef.current = remaining;

            // Direct DOM manipulation for buttery smooth 60fps
            if (timerBarFluidRef.current) {
                timerBarFluidRef.current.style.width = `${remaining * 100}%`;
                timerBarFluidRef.current.style.backgroundColor = remaining > 0.3 ? 'var(--timer-normal)' : remaining > 0.15 ? 'var(--timer-warning)' : 'var(--timer-danger)';
            }

            if (remaining <= 0 && !timeUpCalledRef.current) {
                timeUpCalledRef.current = true;
                handleTimeUp();
                return;
            }

            if (remaining > 0) {
                timerRef.current = requestAnimationFrame(tick);
            }
        };

        timerRef.current = requestAnimationFrame(tick);

        return () => {
            if (timerRef.current) cancelAnimationFrame(timerRef.current);
        };
    }, [round, state.phase, roundStartTime, handleTimeUp, showTutorial]);


    // Card click handler
    const handleCardClick = useCallback((colorId: string) => {
        if (!round || inputLocked || isTransitioning) return;

        const isCorrect = round.isReverse
            ? colorId !== round.targetColor.id
            : colorId === round.targetColor.id;

        const clickedCard = round.cards.find(c => c.color.id === colorId);
        if (clickedCard) {
            setFeedbackCardId(clickedCard.id);
            setFeedbackType(isCorrect ? 'correct' : 'wrong');
            setTimeout(() => setFeedbackCardId(null), 400);
        }

        if (isCorrect) {
            const newParticles = Array.from({ length: 3 }, (_, i) => ({
                id: Date.now() + i,
                x: 30 + Math.random() * 40,
                y: 40 + Math.random() * 20,
                color: round.targetColor.hex,
            }));
            setParticles(prev => [...prev, ...newParticles]);
            setTimeout(() => {
                setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
            }, 600);
        }

        if (!isCorrect && lives === 1 && powerUps.secondChanceAvailable && !powerUps.secondChanceUsed && mode === 'classic') {
            setSecondChanceFlash(true);
            setTimeout(() => setSecondChanceFlash(false), 800);
        }

        if (timerRef.current) cancelAnimationFrame(timerRef.current);
        selectColor(colorId);
    }, [round, inputLocked, isTransitioning, selectColor, lives, powerUps, mode]);

    if (!round) return <div className="game-screen loading">...</div>;

    const comboMultiplier = getComboMultiplier(combo);
    const gridCols = round.cards.length <= 4 ? 2 : 3;
    const blitzSeconds = Math.ceil(blitzTimeLeft / 1000);
    const blitzProgress = blitzTimeLeft / BLITZ_DURATION_MS;

    const isDoN = state.phase === 'doubleOrNothing';

    return (
        <div className={`game-screen ${isTransitioning ? 'transitioning' : ''} ${powerUps.slowTimeActive ? 'slow-time' : ''} ${isDoN ? 'don-mode' : ''}`} style={{ background: isDoN ? 'hsl(0, 15%, 14%)' : backgroundColor }}>
            {/* DoN Banner */}
            {isDoN && (
                <div className="don-banner"><DiceIcon size={14} color="#E8A94E" /> {t.doubleOrNothing}</div>
            )}

            {/* HUD */}
            <div className="game-hud-top">
                <div className="hud-left">
                    {isDoN ? (
                        <div className="don-stake">x2</div>
                    ) : mode === 'classic' ? (
                        <div className="hud-lives">
                            {Array.from({ length: 3 }, (_, i) => (
                                <span key={i} className={`heart ${i < lives ? 'alive' : 'dead'}`}>
                                    <HeartIcon size={20} color={i < lives ? '#E8655A' : 'rgba(255,255,255,0.12)'} filled={i < lives} />
                                </span>
                            ))}
                        </div>
                    ) : mode === 'zen' ? (
                        <div className="hud-lives">
                            {Array.from({ length: 3 }, (_, i) => (
                                <span key={i} className={`heart ${i < lives ? 'alive' : 'dead'}`}>
                                    <HeartIcon size={20} color={i < lives ? '#2DD4BF' : 'rgba(255,255,255,0.12)'} filled={i < lives} />
                                </span>
                            ))}
                        </div>
                    ) : (
                        <div className="hud-blitz-timer">
                            <div className="blitz-ring" style={{
                                background: `conic-gradient(${blitzProgress > 0.3 ? '#9B7ED8' : '#E8655A'} ${blitzProgress * 360}deg, rgba(255,255,255,0.05) 0deg)`
                            }}>
                                <span className="blitz-seconds">{blitzSeconds}</span>
                            </div>
                        </div>
                    )}
                </div>

                <div className="hud-round">{isDoN ? t.doubleOrNothing : `${t.round} ${roundNumber}`}</div>

                <div className="hud-right" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div className="hud-score">
                        {score}
                        {scorePopup && (
                            <span key={scorePopup.key} className="score-pop">+{scorePopup.value}</span>
                        )}
                    </div>
                    <button className="game-pause-btn" onClick={() => { setIsPaused(true); isPausedRef.current = true; }} aria-label="Pause Game">
                        <PauseIcon size={20} color="rgba(255,255,255,0.7)" />
                    </button>
                </div>
            </div>

            {/* Combo */}
            {combo > 1 && (
                <div className={`combo-badge ${showComboMilestone ? 'milestone' : ''}`}>
                    <span className="combo-fire"><FireIcon size={16} color="#E8A94E" /></span>
                    <span className="combo-num">x{combo}</span>
                    {comboMultiplier > 1 && <span className="combo-mult">×{comboMultiplier}</span>}
                </div>
            )}

            {showComboMilestone && <div className="combo-milestone-flash">x{showComboMilestone} COMBO!</div>}
            {perfectPopup && <div className="perfect-popup">{t.perfect}</div>}
            {secondChanceFlash && <div className="second-chance-flash"><HeartIcon size={16} color="#E8655A" filled /> {t.secondChance}!</div>}
            
            {/* Arcade Popup (Super, Awesome, etc.) */}
            {arcadePopup && (
                <div key={arcadePopup.key} className="arcade-popup" style={{ color: arcadePopup.color }}>
                    {arcadePopup.word}
                </div>
            )}

            {/* Timer Bar */}
            <div className="timer-bar-container">
                <div ref={timerBarFluidRef} className="timer-bar" />
            </div>

            {/* Target */}
            <TargetDisplay round={round} lang={lang} t={t} />

            {/* Cards */}
            <div className="card-grid" style={{ gridTemplateColumns: `repeat(${gridCols}, 1fr)` }}>
                {round.cards.map((card, i) => (
                    <ColorCard
                        key={card.id}
                        card={card}
                        index={i}
                        disabled={(state.phase !== 'playing' && state.phase !== 'doubleOrNothing') || inputLocked || isTransitioning}
                        feedbackState={feedbackCardId === card.id ? feedbackType : 'idle'}
                        onSelect={handleCardClick}
                        lang={lang}
                    />
                ))}
            </div>

            {/* Power-Ups (hidden during DoN) */}
            {!isDoN && (
                <div className="powerup-bar">
                    {powerUps.slowTimeAvailable && !powerUps.slowTimeActive && (
                        <button className="powerup-btn slow-time-btn" onClick={useSlowTime}>
                            <span className="pu-icon"><SlowTimeIcon size={16} color="#9B7ED8" /></span>
                            <span className="pu-label">{t.slowTime}</span>
                        </button>
                    )}
                    {powerUps.slowTimeActive && (
                        <div className="powerup-active-indicator"><SlowTimeIcon size={14} color="#9B7ED8" /> SLOW</div>
                    )}
                    {powerUps.secondChanceAvailable && !powerUps.secondChanceUsed && mode === 'classic' && (
                        <div className="powerup-passive">
                            <span className="pu-icon"><HeartIcon size={16} color="#E8655A" filled /></span>
                            <span className="pu-label">{t.secondChance}</span>
                        </div>
                    )}
                </div>
            )}

            {/* Particles */}
            {particles.map(p => (
                <div key={p.id} className="particle" style={{ left: `${p.x}%`, top: `${p.y}%`, backgroundColor: p.color }} />
            ))}

            {/* Pause Overlay */}
            {isPaused && (
                <div className="pause-overlay">
                    <div className="pause-modal">
                        <h2 className="pause-title">{lang === 'tr' ? 'Oyun Duraklatıldı' : 'Game Paused'}</h2>
                        <div className="pause-buttons">
                            <button className="pause-btn resume" onClick={() => { setIsPaused(false); isPausedRef.current = false; }}>
                                <PlayIcon size={20} color="#fff" />
                                <span>{lang === 'tr' ? 'Devam Et' : 'Resume'}</span>
                            </button>
                            <button className="pause-btn home" onClick={() => {
                                setIsPaused(false);
                                isPausedRef.current = false;
                                goToMenu();
                            }}>
                                <HomeIcon size={20} color="rgba(255,255,255,0.8)" />
                                <span>{lang === 'tr' ? 'Anasayfa' : 'Home'}</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Tutorial Overlay */}
            {showTutorial && (
                <Tutorial lang={lang} onDismiss={handleTutorialDismiss} />
            )}
        </div>
    );
}
