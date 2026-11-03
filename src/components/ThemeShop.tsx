// Color Drift — Theme Shop Component (SVG Icons)

import { useState } from 'react';
import { useGame } from '../store';
import { THEMES, isThemeUnlocked, canStartUnlocking, getThemeAdProgress } from '../game/themes';
import type { ThemeDefinition } from '../game/themes';
import { AdIcon, CloseIcon, PaletteIcon, CheckIcon, LockIcon, ThemeSvgIcon } from './Icons';
import './ThemeShop.css';
import { FirebaseService } from '../services/FirebaseService';

interface ThemeShopProps {
    onClose: () => void;
}

export function ThemeShop({ onClose }: ThemeShopProps) {
    const { state, lang, themeProgress, setActiveTheme, watchAdForTheme } = useGame();
    const [loadingTheme, setLoadingTheme] = useState<string | null>(null);

    const highScore = state.highScore;
    const activeThemeId = state.activeTheme;

    const handleUnlockAd = async (theme: ThemeDefinition) => {
        setLoadingTheme(theme.id);
        const ok = await watchAdForTheme(theme.id);
        setLoadingTheme(null);
        if (ok) {
            FirebaseService.getInstance().logThemeAdWatched(theme.id);
            const newProgress = (themeProgress[theme.id] || 0) + 1;
            if (newProgress >= theme.adsRequired) {
                setActiveTheme(theme.id);
                FirebaseService.getInstance().logThemeUnlocked(theme.id);
            }
        }
    };

    const handleSelectTheme = (theme: ThemeDefinition) => {
        if (isThemeUnlocked(theme, highScore, themeProgress)) {
            setActiveTheme(theme.id);
        }
    };

    const activeTheme = THEMES.find(t => t.id === activeThemeId) || THEMES[0];

    return (
        <div className="theme-shop-overlay" onClick={onClose}>
            <div className="theme-shop-header" onClick={e => e.stopPropagation()}>
                <h2 className="theme-shop-title"><PaletteIcon size={20} color="#9B7ED8" /> {lang === 'tr' ? 'Temalar' : 'Themes'}</h2>
                <button className="theme-shop-close" onClick={onClose}>
                    <CloseIcon size={16} color="rgba(255,255,255,0.7)" />
                </button>
            </div>

            <div className="theme-active-banner">
                {lang === 'tr' ? 'Aktif Tema: ' : 'Active: '}
                <span className="theme-active-name">{ThemeSvgIcon({ themeId: activeTheme.id, size: 16, color: activeTheme.colors.accentColor })} {lang === 'tr' ? activeTheme.name.tr : activeTheme.name.en}</span>
            </div>

            <div className="theme-grid" onClick={e => e.stopPropagation()}>
                {THEMES.map(theme => {
                    const unlocked = isThemeUnlocked(theme, highScore, themeProgress);
                    const canStart = canStartUnlocking(theme, highScore);
                    const adsWatched = getThemeAdProgress(theme.id, themeProgress);
                    const isActive = activeThemeId === theme.id;
                    const isLoading = loadingTheme === theme.id;

                    return (
                        <div
                            key={theme.id}
                            className={`theme-card ${unlocked ? 'unlocked' : 'locked'} ${isActive ? 'active' : ''}`}
                            onClick={() => handleSelectTheme(theme)}
                        >
                            {isActive && <div className="theme-active-check"><CheckIcon size={14} color="#5BC49E" /></div>}

                            <div className="theme-emoji">{ThemeSvgIcon({ themeId: theme.id, size: 24, color: theme.colors.accentColor })}</div>
                            <div className="theme-name">{lang === 'tr' ? theme.name.tr : theme.name.en}</div>

                            {/* Preview dots */}
                            <div className="theme-preview">
                                <div
                                    className="theme-preview-dot"
                                    style={{
                                        backgroundColor: theme.colors.accentColor,
                                        boxShadow: unlocked ? `0 0 10px ${theme.colors.cardGlow}` : 'none',
                                        '--glow-color': theme.colors.cardGlow,
                                    } as React.CSSProperties}
                                />
                                <div
                                    className="theme-preview-dot"
                                    style={{
                                        backgroundColor: theme.colors.cardBorder,
                                        opacity: 0.7,
                                    }}
                                />
                            </div>

                            {/* Status display */}
                            {unlocked ? (
                                !isActive && (
                                    <div className="theme-score-req">
                                        {lang === 'tr' ? 'Dokunarak seç' : 'Tap to equip'}
                                    </div>
                                )
                            ) : canStart ? (
                                <>
                                    {theme.isPrestij ? (
                                        <div className="theme-prestij">
                                            {lang === 'tr' ? 'Prestij Teması' : 'Prestige Theme'}
                                        </div>
                                    ) : (
                                        <>
                                            <div className="theme-progress-bar">
                                                <div
                                                    className="theme-progress-fill"
                                                    style={{
                                                        width: `${(adsWatched / theme.adsRequired) * 100}%`,
                                                        backgroundColor: theme.colors.accentColor,
                                                    }}
                                                />
                                            </div>
                                            <div className="theme-progress-text">
                                                {adsWatched}/{theme.adsRequired}
                                            </div>
                                            <button
                                                className={`theme-unlock-btn ${isLoading ? 'loading' : ''}`}
                                                onClick={(e) => { e.stopPropagation(); handleUnlockAd(theme); }}
                                                disabled={isLoading}
                                            >
                                                <AdIcon size={14} color="#fff" />
                                                {isLoading
                                                    ? (lang === 'tr' ? 'İzleniyor...' : 'Watching...')
                                                    : (lang === 'tr' ? 'Reklam İzle' : 'Watch Ad')
                                                }
                                            </button>
                                        </>
                                    )}
                                </>
                            ) : (
                                <div className="theme-score-locked">
                                    <LockIcon size={14} color="rgba(255,255,255,0.4)" /> {theme.minScore} {lang === 'tr' ? 'puan gerekli' : 'pts required'}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
