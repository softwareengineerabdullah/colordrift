// Color Drift - First-Time Tutorial Component (SVG Icons)

import { useState } from 'react';
import type { ReactNode } from 'react';
import { PaletteIcon, ReverseIcon, FireIcon, CheckIcon, CloseIcon } from './Icons';
import type { Language } from '../i18n';
import './Tutorial.css';

interface TutorialProps {
    lang: Language;
    onDismiss: () => void;
}

const TUTORIAL_KEY = 'colordrift_tutorial_seen';

export function isTutorialSeen(): boolean {
    return localStorage.getItem(TUTORIAL_KEY) === 'true';
}

export function markTutorialSeen(): void {
    localStorage.setItem(TUTORIAL_KEY, 'true');
}

interface TutorialStep {
    icon: ReactNode;
    title: { tr: string; en: string };
    desc: { tr: string; en: string };
    highlight?: { icon: ReactNode; text: { tr: string; en: string }; type: 'correct' | 'danger' };
    visual?: 'normal' | 'reverse';
}

const STEPS: TutorialStep[] = [
    {
        icon: <PaletteIcon size={36} color="#5BC49E" />,
        title: { tr: 'Doğru Rengi Bul!', en: 'Find the Right Color!' },
        desc: {
            tr: 'Ekranda gösterilen rengi kartlar arasından bul ve dokun. Ne kadar hızlı olursan o kadar çok puan!',
            en: 'Find the shown color among the cards and tap it. The faster you are, the more points you get!',
        },
        highlight: { icon: <CheckIcon size={14} color="#5BC49E" />, text: { tr: 'Doğru renge dokun', en: 'Tap the correct color' }, type: 'correct' },
        visual: 'normal',
    },
    {
        icon: <ReverseIcon size={36} color="#E8655A" />,
        title: { tr: 'TERS TUR Nedir?', en: 'What is REVERSE?' },
        desc: {
            tr: 'Bazen "TERS TUR" gelir! Bu turda hedef renge BASMA, diğer renklerden birine bas. Dikkatli ol!',
            en: 'Sometimes "REVERSE" appears! In this round, DON\'T tap the target color. Tap any other color!',
        },
        highlight: { icon: <CloseIcon size={14} color="#E8655A" />, text: { tr: 'Bu renge BASMA!', en: 'DON\'T tap this color!' }, type: 'danger' },
        visual: 'reverse',
    },
    {
        icon: <FireIcon size={36} color="#E8A94E" />,
        title: { tr: 'Kombo Yap!', en: 'Build Combos!' },
        desc: {
            tr: 'Üst üste doğru cevaplar ver ve kombo çarpanını artır! x2, x3, x4 bonus puan kazan.',
            en: 'Answer correctly in a row to build combo multiplier! Earn x2, x3, x4 bonus points.',
        },
    },
];

export function Tutorial({ lang, onDismiss }: TutorialProps) {
    const [step, setStep] = useState(0);

    const current = STEPS[step];
    const isLast = step === STEPS.length - 1;

    const handleNext = () => {
        if (isLast) {
            markTutorialSeen();
            onDismiss();
        } else {
            setStep(s => s + 1);
        }
    };

    const t = (obj: { tr: string; en: string }) => lang === 'tr' ? obj.tr : obj.en;

    return (
        <div className="tutorial-overlay" onClick={(e) => e.stopPropagation()}>
            <div className="tutorial-card">
                {/* Step indicator dots */}
                <div className="tutorial-step-indicator">
                    {STEPS.map((_, i) => (
                        <div
                            key={i}
                            className={`tutorial-dot ${i === step ? 'active' : i < step ? 'done' : ''}`}
                        />
                    ))}
                </div>

                <div className="tutorial-icon">{current.icon}</div>
                <h3 className="tutorial-title">{t(current.title)}</h3>
                <p className="tutorial-desc">{t(current.desc)}</p>

                {current.highlight && (
                    <div className={`tutorial-highlight ${current.highlight.type === 'correct' ? 'correct' : ''}`}>
                        {current.highlight.icon}
                        <span style={{ marginLeft: 6 }}>{t(current.highlight.text)}</span>
                    </div>
                )}

                {current.visual === 'normal' && (
                    <div className="tutorial-visual">
                        <div className="tutorial-color-card safe" style={{ backgroundColor: '#4A90D9' }}>
                            <CheckIcon size={16} color="#fff" />
                        </div>
                        <div className="tutorial-color-card" style={{ backgroundColor: '#E8655A' }}></div>
                        <div className="tutorial-color-card" style={{ backgroundColor: '#5BC49E' }}></div>
                    </div>
                )}

                {current.visual === 'reverse' && (
                    <div className="tutorial-visual">
                        <div className="tutorial-color-card" style={{ backgroundColor: '#4A90D9' }}></div>
                        <div className="tutorial-color-card target" style={{ backgroundColor: '#E8655A' }}>
                            <CloseIcon size={16} color="#fff" />
                        </div>
                        <div className="tutorial-color-card safe" style={{ backgroundColor: '#5BC49E' }}>
                            <CheckIcon size={16} color="#fff" />
                        </div>
                    </div>
                )}

                <div className="tutorial-actions">
                    <button
                        className={`tutorial-btn ${isLast ? 'got-it' : 'next'}`}
                        onClick={handleNext}
                    >
                        {isLast
                            ? (lang === 'tr' ? 'Anladım, Hadi Başlayalım!' : 'Got it, Let\'s Go!')
                            : (lang === 'tr' ? 'Sonraki →' : 'Next →')
                        }
                    </button>
                </div>
            </div>
        </div>
    );
}
