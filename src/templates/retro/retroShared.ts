import { createContext, useContext } from 'react';
import type React from 'react';

export const RETRO_BOOT_KEY = 'asbrnn:retro-boot';
export const SOUND_MUTE_KEY = 'asbrnn:sound-muted';

export function isSoundMuted(): boolean {
  try {
    return localStorage.getItem(SOUND_MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

export function setSoundMuted(muted: boolean): void {
  try {
    localStorage.setItem(SOUND_MUTE_KEY, muted ? '1' : '0');
  } catch {
    // ignore
  }
}

/* ------------------------------------------------------------------ */
/* Sound: tiny square-wave chimes, never louder than a click           */
/* ------------------------------------------------------------------ */
let sharedAudio: AudioContext | null = null;
function playTones(
  notes: [number, number][],
  volume = 0.05,
  type: OscillatorType = 'square'
) {
  if (isSoundMuted()) return;
  try {
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    sharedAudio = sharedAudio || new AudioCtx();
    const ctx = sharedAudio;
    if (ctx.state === 'suspended') void ctx.resume().catch(() => {});
    let t = ctx.currentTime;
    notes.forEach(([freq, dur]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(volume, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur);
      t += dur * 0.85;
    });
  } catch {
    // Audio unavailable: stay silent.
  }
}
export const playStartupChime = () =>
  playTones([[523, 0.14], [659, 0.14], [784, 0.14], [1046, 0.32]], 0.035);
export const playShutdownChime = () =>
  playTones([[784, 0.14], [659, 0.14], [523, 0.14], [392, 0.34]], 0.035);
export const playClick = () => playTones([[1200, 0.03]], 0.03);
export const playDiskClick = () => playTones([[620, 0.025], [980, 0.02]], 0.025, 'triangle');
export const playDiskLoad = () =>
  playTones(
    [
      [440, 0.045],
      [330, 0.04],
      [660, 0.05],
      [880, 0.09],
    ],
    0.03,
    'triangle'
  );
export const playPowerOnHum = () =>
  playTones([[220, 0.08], [440, 0.12], [659, 0.16]], 0.025, 'sine');

/**
 * Realistic tactile mechanical keyboard click-clack (IBM Model M / Cherry MX style)
 * with slight per-press pitch variation so rapid clicks feel natural.
 */
export function playMechanicalKeyClick(): void {
  if (isSoundMuted()) return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    sharedAudio = sharedAudio || new AudioCtx();
    const ctx = sharedAudio;
    if (ctx.state === 'suspended') void ctx.resume().catch(() => {});

    const now = ctx.currentTime;
    const jitter = 0.92 + Math.random() * 0.16; // subtle per-key variation

    // Helper: create a short white-noise buffer
    const createNoiseBuffer = (durationSec: number) => {
      const length = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      return buffer;
    };

    // 1. Tactile switch click transient (high-frequency snap)
    const clickSrc = ctx.createBufferSource();
    clickSrc.buffer = createNoiseBuffer(0.022);
    const clickFilter = ctx.createBiquadFilter();
    clickFilter.type = 'bandpass';
    clickFilter.frequency.setValueAtTime(3400 * jitter, now);
    clickFilter.Q.setValueAtTime(2.4, now);
    const clickGain = ctx.createGain();
    clickGain.gain.setValueAtTime(0.24, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.018);
    clickSrc.connect(clickFilter);
    clickFilter.connect(clickGain);
    clickGain.connect(ctx.destination);
    clickSrc.start(now);
    clickSrc.stop(now + 0.022);

    // 2. Keycap bottom-out clack (mid-range plastic resonance)
    const clackSrc = ctx.createBufferSource();
    clackSrc.buffer = createNoiseBuffer(0.035);
    const clackFilter = ctx.createBiquadFilter();
    clackFilter.type = 'bandpass';
    clackFilter.frequency.setValueAtTime(1150 * jitter, now + 0.004);
    clackFilter.Q.setValueAtTime(1.6, now + 0.004);
    const clackGain = ctx.createGain();
    clackGain.gain.setValueAtTime(0.2, now + 0.004);
    clackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.034);
    clackSrc.connect(clackFilter);
    clackFilter.connect(clackGain);
    clackGain.connect(ctx.destination);
    clackSrc.start(now + 0.004);
    clackSrc.stop(now + 0.038);

    // 3. Low body thock (keycap hitting backplate)
    const thockOsc = ctx.createOscillator();
    const thockGain = ctx.createGain();
    thockOsc.type = 'triangle';
    thockOsc.frequency.setValueAtTime(290 * jitter, now + 0.003);
    thockOsc.frequency.exponentialRampToValueAtTime(95 * jitter, now + 0.032);
    thockGain.gain.setValueAtTime(0.14, now + 0.003);
    thockGain.gain.exponentialRampToValueAtTime(0.001, now + 0.034);
    thockOsc.connect(thockGain);
    thockGain.connect(ctx.destination);
    thockOsc.start(now + 0.003);
    thockOsc.stop(now + 0.036);

    // 4. Subtle keycap release upstroke tick (~58ms later)
    const upTime = now + 0.055 + Math.random() * 0.015;
    const upSrc = ctx.createBufferSource();
    upSrc.buffer = createNoiseBuffer(0.016);
    const upFilter = ctx.createBiquadFilter();
    upFilter.type = 'highpass';
    upFilter.frequency.setValueAtTime(2600 * jitter, upTime);
    const upGain = ctx.createGain();
    upGain.gain.setValueAtTime(0.065, upTime);
    upGain.gain.exponentialRampToValueAtTime(0.001, upTime + 0.014);
    upSrc.connect(upFilter);
    upFilter.connect(upGain);
    upGain.connect(ctx.destination);
    upSrc.start(upTime);
    upSrc.stop(upTime + 0.016);
  } catch {
    // Audio unavailable: stay silent.
  }
}

/* ------------------------------------------------------------------ */
/* Window manager contract                                             */
/* ------------------------------------------------------------------ */
export type WinState = 'open' | 'minimized' | 'maximized';

export interface WinMeta {
  id: string;
  title: string;
  icon: React.ReactNode;
}

export interface WindowManager {
  states: Record<string, WinState>;
  metas: Record<string, WinMeta>;
  focusedId: string | null;
  arrangeKey: number;
  register: (meta: WinMeta) => void;
  focus: (id: string) => void;
  minimize: (id: string) => void;
  restore: (id: string) => void;
  toggleMax: (id: string) => void;
  arrange: () => void;
}

export const WindowManagerContext = createContext<WindowManager | null>(null);

export const useWindowManager = () => {
  const ctx = useContext(WindowManagerContext);
  if (!ctx) throw new Error('RetroWindow must be used inside RetroWindowProvider');
  return ctx;
};

export const useRetroArrange = () => useWindowManager().arrange;
