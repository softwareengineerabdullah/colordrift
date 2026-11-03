// Color Drift - Achievement Popup Component (SVG Icons)

import { useGame } from '../store';
import { BADGES } from '../game';
import { BadgeSvgIcon } from './Icons';
import './AchievementPopup.css';

export function AchievementPopup() {
    const { state, lang, t, dismissBadge } = useGame();
    const newBadge = state.badges.newlyUnlocked;
    if (!newBadge) return null;

    const badge = BADGES.find(b => b.id === newBadge);
    if (!badge) return null;

    const label = lang === 'tr' ? badge.label.tr : badge.label.en;

    return (
        <div className="achievement-overlay" onClick={dismissBadge}>
            <div className="achievement-card" onClick={e => e.stopPropagation()}>
                <div className="ach-icon">{BadgeSvgIcon({ badgeId: badge.id, size: 36, color: '#E8A94E' })}</div>
                <div className="ach-title">{t.badgeUnlocked}</div>
                <div className="ach-name">{label}</div>
                <button className="ach-dismiss" onClick={dismissBadge}>OK</button>
            </div>
        </div>
    );
}
