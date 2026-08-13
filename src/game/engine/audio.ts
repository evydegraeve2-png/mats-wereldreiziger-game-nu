import type { AmbienceKind } from '@/data/types';

/**
 * Audio zonder externe bestanden.
 *
 * Alle geluiden worden live gegenereerd met de Web Audio API. Zo is er
 * gegarandeerd geen auteursrechtelijk materiaal in het spel en blijft de
 * download klein - belangrijk voor een tablet en voor offline gebruik.
 *
 * De AudioContext start pas ná een gebruikersinteractie (vereist door
 * iPad Safari en Chrome).
 */

export type SfxName =
  | 'jump'
  | 'land'
  | 'coin'
  | 'star'
  | 'checkpoint'
  | 'door'
  | 'correct'
  | 'wrong'
  | 'badge'
  | 'finish'
  | 'click'
  | 'respawn';

interface Tone {
  freq: number;
  duration: number;
  type: OscillatorType;
  gain: number;
  /** Doelfrequentie voor een glijdende toon. */
  sweepTo?: number;
  delay?: number;
}

const SFX: Record<SfxName, Tone[]> = {
  jump: [{ freq: 380, sweepTo: 620, duration: 0.14, type: 'square', gain: 0.16 }],
  land: [{ freq: 200, sweepTo: 120, duration: 0.1, type: 'sine', gain: 0.16 }],
  coin: [
    { freq: 880, duration: 0.07, type: 'square', gain: 0.12 },
    { freq: 1320, duration: 0.09, type: 'square', gain: 0.1, delay: 0.06 },
  ],
  star: [
    { freq: 660, duration: 0.1, type: 'triangle', gain: 0.16 },
    { freq: 990, duration: 0.1, type: 'triangle', gain: 0.14, delay: 0.09 },
    { freq: 1320, duration: 0.16, type: 'triangle', gain: 0.12, delay: 0.18 },
  ],
  checkpoint: [
    { freq: 520, duration: 0.13, type: 'sine', gain: 0.18 },
    { freq: 780, duration: 0.22, type: 'sine', gain: 0.15, delay: 0.11 },
  ],
  door: [{ freq: 160, sweepTo: 300, duration: 0.4, type: 'sawtooth', gain: 0.1 }],
  correct: [
    { freq: 600, duration: 0.11, type: 'triangle', gain: 0.18 },
    { freq: 800, duration: 0.11, type: 'triangle', gain: 0.16, delay: 0.1 },
    { freq: 1100, duration: 0.24, type: 'triangle', gain: 0.14, delay: 0.2 },
  ],
  wrong: [{ freq: 300, sweepTo: 200, duration: 0.26, type: 'sine', gain: 0.14 }],
  badge: [
    { freq: 520, duration: 0.12, type: 'square', gain: 0.14 },
    { freq: 660, duration: 0.12, type: 'square', gain: 0.14, delay: 0.11 },
    { freq: 880, duration: 0.12, type: 'square', gain: 0.14, delay: 0.22 },
    { freq: 1320, duration: 0.3, type: 'triangle', gain: 0.16, delay: 0.33 },
  ],
  finish: [
    { freq: 440, duration: 0.16, type: 'triangle', gain: 0.16 },
    { freq: 660, duration: 0.16, type: 'triangle', gain: 0.16, delay: 0.15 },
    { freq: 880, duration: 0.16, type: 'triangle', gain: 0.16, delay: 0.3 },
    { freq: 1100, duration: 0.45, type: 'triangle', gain: 0.18, delay: 0.45 },
  ],
  click: [{ freq: 520, duration: 0.05, type: 'square', gain: 0.09 }],
  respawn: [{ freq: 500, sweepTo: 260, duration: 0.2, type: 'sine', gain: 0.12 }],
};

/** Toonhoogtes voor de rustige achtergrondmuziek per wereld. */
const AMBIENCE_SCALES: Record<AmbienceKind, number[]> = {
  sea: [220, 277.18, 329.63, 440, 329.63, 277.18],
  city: [196, 261.63, 311.13, 392, 311.13, 261.63],
  desert: [174.61, 233.08, 293.66, 349.23, 293.66, 233.08],
};

class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private ambienceTimer: ReturnType<typeof setInterval> | null = null;
  private ambienceStep = 0;
  private currentAmbience: AmbienceKind | null = null;

  private musicVolume = 0.4;
  private sfxVolume = 0.7;
  private muted = false;

  /** Start of hervat de AudioContext. Aanroepen vanuit een klik/tik. */
  unlock(): void {
    if (typeof window === 'undefined') return;
    try {
      if (!this.ctx) {
        const Ctor =
          window.AudioContext ??
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!Ctor) return;
        this.ctx = new Ctor();
        this.masterGain = this.ctx.createGain();
        this.masterGain.connect(this.ctx.destination);
        this.musicGain = this.ctx.createGain();
        this.musicGain.connect(this.masterGain);
        this.sfxGain = this.ctx.createGain();
        this.sfxGain.connect(this.masterGain);
        this.applyVolumes();
      }
      if (this.ctx.state === 'suspended') void this.ctx.resume();
    } catch {
      // Geen audio beschikbaar: het spel werkt gewoon door.
      this.ctx = null;
    }
  }

  setVolumes(options: { music: number; sfx: number; muted: boolean }): void {
    this.musicVolume = options.music;
    this.sfxVolume = options.sfx;
    this.muted = options.muted;
    this.applyVolumes();
  }

  private applyVolumes(): void {
    if (!this.masterGain || !this.musicGain || !this.sfxGain) return;
    this.masterGain.gain.value = this.muted ? 0 : 1;
    this.musicGain.gain.value = this.musicVolume * 0.35;
    this.sfxGain.gain.value = this.sfxVolume;
  }

  play(name: SfxName): void {
    if (!this.ctx || !this.sfxGain || this.muted || this.sfxVolume <= 0) return;
    const tones = SFX[name];
    if (!tones) return;
    const now = this.ctx.currentTime;
    for (const tone of tones) {
      this.playTone(tone, now + (tone.delay ?? 0), this.sfxGain);
    }
  }

  private playTone(tone: Tone, startAt: number, destination: GainNode): void {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = tone.type;
    osc.frequency.setValueAtTime(tone.freq, startAt);
    if (tone.sweepTo !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(20, tone.sweepTo),
        startAt + tone.duration,
      );
    }
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, tone.gain), startAt + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + tone.duration);
    osc.connect(gain);
    gain.connect(destination);
    osc.start(startAt);
    osc.stop(startAt + tone.duration + 0.05);
  }

  /** Rustige, langzame achtergrondmelodie per wereld. */
  startAmbience(kind: AmbienceKind): void {
    if (this.currentAmbience === kind && this.ambienceTimer !== null) return;
    this.stopAmbience();
    this.currentAmbience = kind;
    if (!this.ctx || !this.musicGain) return;

    const scale = AMBIENCE_SCALES[kind];
    this.ambienceStep = 0;
    this.ambienceTimer = setInterval(() => {
      if (!this.ctx || !this.musicGain || this.muted || this.musicVolume <= 0) return;
      const freq = scale[this.ambienceStep % scale.length] ?? 220;
      this.playTone(
        { freq, duration: 2.4, type: 'sine', gain: 0.09 },
        this.ctx.currentTime,
        this.musicGain,
      );
      this.playTone(
        { freq: freq * 1.5, duration: 1.8, type: 'triangle', gain: 0.04 },
        this.ctx.currentTime + 0.4,
        this.musicGain,
      );
      this.ambienceStep += 1;
    }, 2600);
  }

  stopAmbience(): void {
    if (this.ambienceTimer !== null) {
      clearInterval(this.ambienceTimer);
      this.ambienceTimer = null;
    }
    this.currentAmbience = null;
  }

  /** Zet alles stil (bv. wanneer de app naar de achtergrond gaat). */
  suspend(): void {
    this.stopAmbience();
    try {
      void this.ctx?.suspend();
    } catch {
      /* negeren */
    }
  }
}

export const audio = new AudioEngine();
