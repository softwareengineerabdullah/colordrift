// Color Drift - ColorCard Component (Production - React.memo + Theme Support)

import { useCallback, memo } from 'react';
import type { CardData } from '../game';
import { getThemeById } from '../game';
import { useGame } from '../store';
import type { Language } from '../i18n';
import './ColorCard.css';

interface ColorCardProps {
    card: CardData;
    index: number;
    disabled: boolean;
    feedbackState: 'idle' | 'correct' | 'wrong';
    onSelect: (colorId: string) => void;
    lang: Language;
}

export const ColorCard = memo(function ColorCard({ card, index, disabled, feedbackState, onSelect, lang }: ColorCardProps) {
    const { state } = useGame();
    const theme = getThemeById(state.activeTheme);

    const handleClick = useCallback(() => {
        if (disabled) return;
        onSelect(card.color.id);
    }, [card.color.id, disabled, onSelect]);

    const label = lang === 'tr' ? card.color.label.tr : card.color.label.en;

    return (
        <button
            className={`color-card ${feedbackState}`}
            style={{
                backgroundColor: card.color.hex,
                animationDelay: `${index * 60}ms`,
                boxShadow: theme.id !== 'default' ? `0 0 16px ${theme.colors.cardGlow}, inset 0 0 0 1px ${theme.colors.cardBorder}` : undefined,
                borderColor: theme.id !== 'default' ? theme.colors.cardBorder : undefined,
            }}
            onClick={handleClick}
            disabled={disabled}
            aria-label={label}
        >
            <span className="card-label">{label}</span>
        </button>
    );
});
