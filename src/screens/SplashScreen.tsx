// Color Drift — Splash Screen (Premium Launch Animation v2.0)
// 5-phase: dark → particles rise → ring assemble → title slam → fade exit

import { useState, useEffect, useCallback, useMemo } from 'react';
import './SplashScreen.css';

// Launch sound — rich cinematic tone
function playLaunchSound() {
    try {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const now = ctx.currentTime;

        // Sub bass hit
        const sub = ctx.createOscillator();
        const subGain = ctx.createGain();
        sub.type = 'sine';
        sub.frequency.setValueAtTime(60, now);
        sub.frequency.exponentialRampToValueAtTime(40, now + 0.3);
        subGain.gain.setValueAtTime(0.12, now);
        subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
        sub.connect(subGain);
        subGain.connect(ctx.destination);
        sub.start(now);
        sub.stop(now + 0.4);

        // Rising shimmer
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now + 0.1);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.4);
        osc.frequency.exponentialRampToValueAtTime(1320, now + 0.6);
        gain.gain.setValueAtTime(0.06, now + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + 0.1);
        osc.stop(now + 0.7);

        // Chime accent
        const chime = ctx.createOscillator();
        const chimeGain = ctx.createGain();
        chime.type = 'triangle';
        chime.frequency.setValueAtTime(1760, now + 0.3);
        chime.frequency.exponentialRampToValueAtTime(1320, now + 0.6);
        chimeGain.gain.setValueAtTime(0.04, now + 0.3);
        chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
        chime.connect(chimeGain);
        chimeGain.connect(ctx.destination);
        chime.start(now + 0.3);
        chime.stop(now + 0.7);
    } catch { /* silent */ }
}

// Floating particle data
function generateParticles(count: number) {
    return Array.from({ length: count }, (_, i) => ({
        id: i,
        x: 15 + Math.random() * 70,
        y: 110 + Math.random() * 30,
        size: 3 + Math.random() * 5,
        color: ['#E8655A', '#4A90D9', '#5BC49E', '#E8A94E', '#9B7ED8', '#2DD4BF'][i % 6],
        delay: Math.random() * 600,
        duration: 1200 + Math.random() * 800,
    }));
}

interface SplashScreenProps {
    onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
    const [phase, setPhase] = useState(0);
    // 0=dark, 1=particles rise, 2=ring assemble, 3=title slam, 4=hold, 5=exit

    const particles = useMemo(() => generateParticles(18), []);

    const handleComplete = useCallback(() => {
        onComplete();
    }, [onComplete]);

    useEffect(() => {
        // Phase 0→1: particles start rising (300ms)
        const t1 = setTimeout(() => setPhase(1), 200);

        // Phase 1→2: ring assembles with sound (1000ms)
        const t2 = setTimeout(() => {
            setPhase(2);
            playLaunchSound();
        }, 900);

        // Phase 2→3: title slams in (1800ms)
        const t3 = setTimeout(() => setPhase(3), 1800);

        // Phase 3→4: hold for glory (2600ms)
        const t4 = setTimeout(() => setPhase(4), 2600);

        // Phase 4→5: fade exit (3200ms)
        const t5 = setTimeout(() => setPhase(5), 3200);

        // Actually unmount (3600ms, after exit fade)
        const t6 = setTimeout(handleComplete, 3600);

        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
            clearTimeout(t3);
            clearTimeout(t4);
            clearTimeout(t5);
            clearTimeout(t6);
        };
    }, [handleComplete]);

    return (
        <div className={`splash-screen phase-${phase}`}>
            {/* Background radial glow */}
            <div className="splash-bg-glow" />

            {/* Floating Particles */}
            <div className="splash-particles">
                {particles.map(p => (
                    <div
                        key={p.id}
                        className="splash-particle"
                        style={{
                            left: `${p.x}%`,
                            bottom: `-${p.y - 100}%`,
                            width: `${p.size}px`,
                            height: `${p.size}px`,
                            backgroundColor: p.color,
                            animationDelay: `${p.delay}ms`,
                            animationDuration: `${p.duration}ms`,
                        }}
                    />
                ))}
            </div>

            {/* Main content */}
            <div className="splash-content">
                {/* Color Ring — Premium SVG with glow */}
                <div className="splash-ring-wrapper">
                    <svg width="180" height="180" viewBox="0 0 180 180" className="splash-ring-svg">
                        {/* Outer guide ring */}
                        <circle cx="90" cy="90" r="72" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="2" className="ring-outer" />
                        
                        {/* 5 segments: each 62° arc, 10° gap, radius=65, center=(90,90) */}
                        {/* Seg 1 (purple): 0°→62° */}
                        <path
                            d="M 90.0 25.0 A 65 65 0 0 1 147.4 59.5"
                            fill="none" stroke="#9B7ED8" strokeWidth="14" strokeLinecap="round"
                            className="ring-seg seg-1"
                        />
                        {/* Seg 2 (blue): 72°→134° */}
                        <path
                            d="M 151.8 69.9 A 65 65 0 0 1 136.8 135.2"
                            fill="none" stroke="#4A90D9" strokeWidth="14" strokeLinecap="round"
                            className="ring-seg seg-2"
                        />
                        {/* Seg 3 (red): 144°→206° */}
                        <path
                            d="M 128.2 142.6 A 65 65 0 0 1 61.5 148.4"
                            fill="none" stroke="#E8655A" strokeWidth="14" strokeLinecap="round"
                            className="ring-seg seg-3"
                        />
                        {/* Seg 4 (green): 216°→278° */}
                        <path
                            d="M 51.8 142.6 A 65 65 0 0 1 25.6 81.0"
                            fill="none" stroke="#5BC49E" strokeWidth="14" strokeLinecap="round"
                            className="ring-seg seg-4"
                        />
                        {/* Seg 5 (orange): 288°→350° */}
                        <path
                            d="M 28.2 69.9 A 65 65 0 0 1 78.7 26.0"
                            fill="none" stroke="#E8A94E" strokeWidth="14" strokeLinecap="round"
                            className="ring-seg seg-5"
                        />

                        {/* Center orb with gradient */}
                        <defs>
                            <radialGradient id="centerGrad" cx="50%" cy="40%" r="60%">
                                <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
                                <stop offset="100%" stopColor="#ccc" stopOpacity="0.6" />
                            </radialGradient>
                        </defs>
                        <circle cx="90" cy="90" r="14" fill="url(#centerGrad)" className="ring-center" />
                    </svg>
                </div>

                {/* Title Text — Bold Slam */}
                <div className="splash-title">
                    <span className="splash-title-color">COLOR</span>
                    <span className="splash-title-drift">DRIFT</span>
                </div>

                {/* Tagline */}
                <div className="splash-tagline">TAP • MATCH • DOMINATE</div>

                {/* Studio Credit */}
                <div className="splash-subtitle">TOLAK STUDIO</div>
            </div>

            {/* Bottom loading indicator */}
            <div className="splash-loader">
                <div className="splash-loader-bar" />
            </div>
        </div>
    );
}
