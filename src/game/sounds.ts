// Color Drift - Minimal Sound System (Web Audio API)
// Modern, sade, arcade olmayan ses tasarımı

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return audioCtx;
}

function playTone(freq: number, duration: number, type: OscillatorType = 'sine', gainVal: number = 0.12) {
    try {
        const ctx = getCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(gainVal, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + duration);
    } catch (_e) {
        // Audio not available, silent fail
    }
}

// Correct tap - clean, satisfying ascending tone
export function playCorrect() {
    playTone(523, 0.12, 'sine', 0.1);
    setTimeout(() => playTone(659, 0.1, 'sine', 0.08), 50);
}

// Wrong tap - soft low thud
export function playWrong() {
    playTone(180, 0.2, 'triangle', 0.15);
}

// Combo milestone - ascending chord
export function playCombo(comboLevel: number) {
    const baseFreq = 440 + comboLevel * 60;
    playTone(baseFreq, 0.15, 'sine', 0.08);
    setTimeout(() => playTone(baseFreq * 1.25, 0.12, 'sine', 0.06), 60);
    setTimeout(() => playTone(baseFreq * 1.5, 0.1, 'sine', 0.05), 120);
}

// Game over - descending soft notes
export function playGameOver() {
    playTone(440, 0.2, 'sine', 0.1);
    setTimeout(() => playTone(370, 0.2, 'sine', 0.08), 200);
    setTimeout(() => playTone(330, 0.25, 'sine', 0.07), 400);
    setTimeout(() => playTone(262, 0.4, 'sine', 0.06), 650);
}

// Perfect timing - quick sparkle
export function playPerfect() {
    playTone(880, 0.08, 'sine', 0.06);
    setTimeout(() => playTone(1100, 0.06, 'sine', 0.04), 40);
}

// Ambient pulse for high combo (low subtle heartbeat)
let pulseInterval: ReturnType<typeof setInterval> | null = null;

export function startComboPulse() {
    if (pulseInterval) return;
    pulseInterval = setInterval(() => {
        playTone(60, 0.15, 'sine', 0.04);
    }, 600);
}

export function stopComboPulse() {
    if (pulseInterval) {
        clearInterval(pulseInterval);
        pulseInterval = null;
    }
}

// Reverse mode ambient drone
let droneOsc: OscillatorNode | null = null;
let droneGain: GainNode | null = null;

export function startReverseDrone() {
    // Stop any existing drone first to prevent overlapping
    stopReverseDrone();
    try {
        const ctx = getCtx();
        droneOsc = ctx.createOscillator();
        droneGain = ctx.createGain();
        droneOsc.type = 'sine';
        droneOsc.frequency.setValueAtTime(85, ctx.currentTime);
        droneGain.gain.setValueAtTime(0.03, ctx.currentTime);
        droneOsc.connect(droneGain);
        droneGain.connect(ctx.destination);
        droneOsc.start();
    } catch (_e) { /* silent */ }
}

export function stopReverseDrone() {
    try {
        if (droneOsc) {
            droneOsc.stop();
            droneOsc.disconnect();
            droneOsc = null;
        }
        if (droneGain) {
            droneGain.disconnect();
            droneGain = null;
        }
    } catch (_e) { /* silent */ }
}

// Resume audio context on user interaction
export function resumeAudio() {
    try {
        const ctx = getCtx();
        if (ctx.state === 'suspended') {
            ctx.resume();
        }
    } catch (_e) { /* silent */ }
}
