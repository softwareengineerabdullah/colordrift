// Color Drift — Share Score Card Component (SVG Icons)

import { useCallback, useRef } from 'react';
import { useGame } from '../store';
import { getRank } from '../game';
import { CameraIcon } from './Icons';
import './ShareCard.css';

export function ShareCard() {
    const { state, lang } = useGame();
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const rank = getRank(state.score);
    const rankLabel = lang === 'tr' ? rank.label.tr : rank.label.en;

    const generateCard = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return null;

        const ctx = canvas.getContext('2d');
        if (!ctx) return null;

        const w = 600, h = 400;
        canvas.width = w;
        canvas.height = h;

        // Background gradient
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, '#0e1017');
        bg.addColorStop(0.5, '#1a1a3e');
        bg.addColorStop(1, '#0e1017');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Decorative glow
        const glow = ctx.createRadialGradient(w / 2, h / 3, 0, w / 2, h / 3, 250);
        glow.addColorStop(0, `${rank.color}30`);
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);

        // Title
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 28px "Inter", "SF Pro", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Color Drift', w / 2, 50);

        // Subtitle line
        ctx.fillStyle = rank.color;
        ctx.fillRect(w / 2 - 40, 60, 80, 3);

        // Score
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 72px "Inter", "SF Pro", sans-serif';
        ctx.fillText(state.score.toLocaleString(), w / 2, 150);

        // Score label
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.font = '16px "Inter", "SF Pro", sans-serif';
        ctx.fillText(lang === 'tr' ? 'SKOR' : 'SCORE', w / 2, 175);

        // Rank badge (text only — no emoji)
        ctx.fillStyle = rank.color;
        ctx.font = 'bold 22px "Inter", "SF Pro", sans-serif';
        ctx.fillText(`★ ${rankLabel}`, w / 2, 220);

        // Stats row
        const stats = [
            { label: lang === 'tr' ? 'Kombo' : 'Combo', value: `${state.maxCombo}x` },
            { label: lang === 'tr' ? 'Doğru' : 'Correct', value: `${state.sessionStats.totalCorrect}` },
            { label: lang === 'tr' ? 'Mod' : 'Mode', value: state.mode === 'classic' ? 'Classic' : state.mode === 'blitz' ? 'Blitz' : 'Zen' },
        ];

        const statY = 270;
        stats.forEach((s, i) => {
            const x = w / 4 + i * (w / 4);
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 28px "Inter", "SF Pro", sans-serif';
            ctx.fillText(s.value, x, statY);
            ctx.fillStyle = 'rgba(255,255,255,0.4)';
            ctx.font = '12px "Inter", "SF Pro", sans-serif';
            ctx.fillText(s.label, x, statY + 20);
        });

        // Footer
        ctx.fillStyle = 'rgba(255,255,255,0.25)';
        ctx.font = '12px "Inter", "SF Pro", sans-serif';
        ctx.fillText(lang === 'tr' ? 'Sen de oyna → Color Drift' : 'Play now → Color Drift', w / 2, h - 25);

        // Border
        ctx.strokeStyle = `${rank.color}40`;
        ctx.lineWidth = 2;
        ctx.strokeRect(1, 1, w - 2, h - 2);

        return canvas.toDataURL('image/png');
    }, [state, rank, rankLabel, lang]);

    const handleShare = useCallback(async () => {
        const dataUrl = generateCard();
        if (!dataUrl) return;

        try {
            const cap = (window as any).Capacitor;
            if (cap?.Plugins?.Share) {
                const blob = await fetch(dataUrl).then(r => r.blob());
                const file = new File([blob], 'colordrift-score.png', { type: 'image/png' });

                if (navigator.share && navigator.canShare?.({ files: [file] })) {
                    await navigator.share({
                        title: 'Color Drift',
                        text: lang === 'tr'
                            ? `Color Drift'te ${state.score} puan yaptım! ★ ${rankLabel}`
                            : `I scored ${state.score} in Color Drift! ★ ${rankLabel}`,
                        files: [file],
                    });
                    return;
                }
            }
        } catch { /* fallback */ }

        try {
            if (navigator.share) {
                await navigator.share({
                    title: 'Color Drift',
                    text: lang === 'tr'
                        ? `Color Drift'te ${state.score} puan yaptım! ★ ${rankLabel} Sen de dene!`
                        : `I scored ${state.score} in Color Drift! ★ ${rankLabel} Try it!`,
                });
                return;
            }
        } catch { /* fallback */ }

        const link = document.createElement('a');
        link.download = 'colordrift-score.png';
        link.href = dataUrl;
        link.click();
    }, [generateCard, state.score, rank, rankLabel, lang]);

    return (
        <>
            <canvas ref={canvasRef} className="share-canvas" />
            <button className="go-btn share-btn" onClick={handleShare}>
                <CameraIcon size={14} color="#fff" /> {lang === 'tr' ? 'Paylaş' : 'Share'}
            </button>
        </>
    );
}
