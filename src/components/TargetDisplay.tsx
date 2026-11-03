// Color Drift - TargetDisplay Component (Premium SVG Icons)

import { memo } from 'react';
import { ReverseIcon } from './Icons';
import type { RoundData } from '../game';
import type { Language, Translations } from '../i18n';
import './Icons.css';
import './TargetDisplay.css';

interface TargetDisplayProps {
    round: RoundData;
    lang: Language;
    t: Translations;
}

export const TargetDisplay = memo(function TargetDisplay({ round, lang, t }: TargetDisplayProps) {
    const label = lang === 'tr' ? round.targetColor.label.tr : round.targetColor.label.en;
    const instruction = round.isReverse ? t.dontTapTarget : t.tapCorrectColor;

    return (
        <div className={`target-display ${round.isReverse ? 'reverse' : ''}`}>
            {round.isReverse && (
                <div className="reverse-badge">
                    <span className="reverse-icon"><ReverseIcon size={16} color="#e85d4a" /></span>
                    <span className="reverse-text">{t.reverse}</span>
                </div>
            )}
            <div className="target-instruction">{instruction}</div>
            <div className="target-color-preview" style={{ backgroundColor: round.targetColor.hex }}>
                <span className="target-label">{label}</span>
            </div>
        </div>
    );
});
