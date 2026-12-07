export type SfxKind = 'correct' | 'slash' | 'damage' | 'victory' | 'flip' | 'tick';

type AudioContextConstructor = typeof AudioContext;

interface WindowWithWebkitAudio extends Window {
  webkitAudioContext?: AudioContextConstructor;
}

let sharedAudioContext: AudioContext | null = null;
let sharedMasterBus: AudioNode | null = null;

function getAudioEngine(): { ctx: AudioContext; bus: AudioNode } | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext || (window as WindowWithWebkitAudio).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioContext || sharedAudioContext.state === 'closed') {
    sharedAudioContext = new AudioCtx();
    // Master bus with DynamicsCompressor so layered bass + harmonics stay punchy without clipping
    const compressor = sharedAudioContext.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-14, sharedAudioContext.currentTime);
    compressor.knee.setValueAtTime(12, sharedAudioContext.currentTime);
    compressor.ratio.setValueAtTime(6, sharedAudioContext.currentTime);
    compressor.attack.setValueAtTime(0.003, sharedAudioContext.currentTime);
    compressor.release.setValueAtTime(0.14, sharedAudioContext.currentTime);

    const masterGain = sharedAudioContext.createGain();
    masterGain.gain.setValueAtTime(0.95, sharedAudioContext.currentTime);

    compressor.connect(masterGain);
    masterGain.connect(sharedAudioContext.destination);
    sharedMasterBus = compressor;
  }

  if (sharedAudioContext.state === 'suspended') {
    void sharedAudioContext.resume().catch(() => {
      // Ignore autoplay restriction errors
    });
  }

  if (!sharedMasterBus) return null;
  return { ctx: sharedAudioContext, bus: sharedMasterBus };
}

function playTone(
  ctx: AudioContext,
  destination: AudioNode,
  options: {
    type: OscillatorType;
    startFreq: number;
    endFreq?: number;
    startTime: number;
    duration: number;
    peakGain: number;
    attack?: number;
    lowpassStart?: number;
    lowpassEnd?: number;
    detune?: number;
  },
): void {
  const {
    type,
    startFreq,
    endFreq,
    startTime,
    duration,
    peakGain,
    attack = 0.008,
    lowpassStart,
    lowpassEnd,
    detune,
  } = options;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(startFreq, startTime);
  if (typeof detune === 'number') {
    osc.detune.setValueAtTime(detune, startTime);
  }
  if (typeof endFreq === 'number' && endFreq !== startFreq) {
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(20, endFreq),
      startTime + duration,
    );
  }

  const attackTime = Math.min(attack, duration * 0.35);
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(peakGain, startTime + attackTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  if (typeof lowpassStart === 'number') {
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(lowpassStart, startTime);
    if (typeof lowpassEnd === 'number' && lowpassEnd !== lowpassStart) {
      filter.frequency.exponentialRampToValueAtTime(
        Math.max(40, lowpassEnd),
        startTime + duration,
      );
    }
    osc.connect(filter);
    filter.connect(gain);
  } else {
    osc.connect(gain);
  }

  gain.connect(destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.015);
}

function playSubPunch(
  ctx: AudioContext,
  destination: AudioNode,
  startTime: number,
  startFreq: number,
  endFreq: number,
  duration: number,
  peakGain: number,
): void {
  playTone(ctx, destination, {
    type: 'sine',
    startFreq,
    endFreq,
    startTime,
    duration,
    peakGain,
    attack: 0.004,
  });
}

function playNoiseBurst(
  ctx: AudioContext,
  destination: AudioNode,
  options: {
    startTime: number;
    duration: number;
    peakGain: number;
    filterType: BiquadFilterType;
    startFreq: number;
    endFreq?: number;
    q?: number;
    attack?: number;
  },
): void {
  const {
    startTime,
    duration,
    peakGain,
    filterType,
    startFreq,
    endFreq,
    q = 1.0,
    attack = 0.006,
  } = options;

  const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < sampleCount; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.setValueAtTime(startFreq, startTime);
  if (typeof endFreq === 'number' && endFreq !== startFreq) {
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(40, endFreq),
      startTime + duration,
    );
  }
  filter.Q.setValueAtTime(q, startTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(
    peakGain,
    startTime + Math.min(attack, duration * 0.3),
  );
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(destination);
  noise.start(startTime);
  noise.stop(startTime + duration + 0.015);
}

export function playWebAudioSfx(kind: SfxKind): void {
  try {
    const engine = getAudioEngine();
    if (!engine) return;
    const { ctx, bus } = engine;
    const now = ctx.currentTime;

    switch (kind) {
      case 'correct': {
        // Warm, confident layered chime with solid bass body (C4/E4 + C5->E5->G5)
        playSubPunch(ctx, bus, now, 196, 130.81, 0.14, 0.22);
        // First chord hit: C5 + C4 body
        playTone(ctx, bus, {
          type: 'triangle',
          startFreq: 261.63,
          startTime: now,
          duration: 0.14,
          peakGain: 0.22,
        });
        playTone(ctx, bus, {
          type: 'triangle',
          startFreq: 523.25,
          startTime: now,
          duration: 0.13,
          peakGain: 0.24,
        });
        // Second chord hit: E5 + G5 sparkle
        playTone(ctx, bus, {
          type: 'triangle',
          startFreq: 329.63,
          startTime: now + 0.075,
          duration: 0.22,
          peakGain: 0.2,
        });
        playTone(ctx, bus, {
          type: 'triangle',
          startFreq: 659.25,
          startTime: now + 0.075,
          duration: 0.22,
          peakGain: 0.26,
        });
        playTone(ctx, bus, {
          type: 'sine',
          startFreq: 783.99,
          startTime: now + 0.11,
          duration: 0.24,
          peakGain: 0.16,
        });
        break;
      }

      case 'slash': {
        // Heavy RPG sword cleave: crisp steel whoosh + meaty sub-bass impact + metallic ring
        // 1. Sharp blade slice whoosh
        playNoiseBurst(ctx, bus, {
          startTime: now,
          duration: 0.13,
          peakGain: 0.34,
          filterType: 'bandpass',
          startFreq: 4200,
          endFreq: 750,
          q: 1.4,
          attack: 0.004,
        });
        // 2. Heavy physical impact sub-thump (gives real weight)
        playSubPunch(ctx, bus, now + 0.02, 175, 42, 0.2, 0.52);
        // 3. Mid-low impact crunch
        playTone(ctx, bus, {
          type: 'sawtooth',
          startFreq: 260,
          endFreq: 72,
          startTime: now + 0.015,
          duration: 0.16,
          peakGain: 0.24,
          attack: 0.004,
          lowpassStart: 1200,
          lowpassEnd: 200,
        });
        // 4. Crisp steel impact ring
        playTone(ctx, bus, {
          type: 'triangle',
          startFreq: 1760,
          endFreq: 1046,
          startTime: now + 0.025,
          duration: 0.15,
          peakGain: 0.16,
          attack: 0.004,
        });
        break;
      }

      case 'damage': {
        // Heavy bass slam + gritty shield-break impact
        // 1. Deep sub-bass drop
        playSubPunch(ctx, bus, now, 130, 32, 0.28, 0.56);
        // 2. Detuned dual low-mid growl
        playTone(ctx, bus, {
          type: 'sawtooth',
          startFreq: 124,
          endFreq: 46,
          startTime: now,
          duration: 0.26,
          peakGain: 0.26,
          attack: 0.005,
          lowpassStart: 680,
          lowpassEnd: 130,
          detune: -8,
        });
        playTone(ctx, bus, {
          type: 'sawtooth',
          startFreq: 124,
          endFreq: 46,
          startTime: now,
          duration: 0.26,
          peakGain: 0.24,
          attack: 0.005,
          lowpassStart: 680,
          lowpassEnd: 130,
          detune: 8,
        });
        // 3. Visceral low-passed crunch burst
        playNoiseBurst(ctx, bus, {
          startTime: now,
          duration: 0.14,
          peakGain: 0.3,
          filterType: 'lowpass',
          startFreq: 850,
          endFreq: 160,
          q: 0.8,
          attack: 0.003,
        });
        break;
      }

      case 'victory': {
        // Triumphant RPG fanfare: timpani thumps + warm brassy arpeggio + sustained major chord
        playSubPunch(ctx, bus, now, 120, 48, 0.2, 0.36);
        playSubPunch(ctx, bus, now + 0.24, 135, 52, 0.34, 0.44);

        const arpNotes = [
          { freq: 523.25, offset: 0, duration: 0.14, gain: 0.2 },
          { freq: 659.25, offset: 0.08, duration: 0.14, gain: 0.21 },
          { freq: 783.99, offset: 0.16, duration: 0.15, gain: 0.22 },
        ];
        for (const note of arpNotes) {
          playTone(ctx, bus, {
            type: 'sawtooth',
            startFreq: note.freq,
            startTime: now + note.offset,
            duration: note.duration,
            peakGain: note.gain * 0.65,
            lowpassStart: 2400,
            lowpassEnd: 1400,
          });
          playTone(ctx, bus, {
            type: 'triangle',
            startFreq: note.freq * 0.5,
            startTime: now + note.offset,
            duration: note.duration,
            peakGain: note.gain * 0.75,
          });
        }

        // Big final sustained C major chord (C4 + G4 + C5 + E5 + C6)
        const finalChord = [
          { freq: 261.63, gain: 0.2 },
          { freq: 392.0, gain: 0.17 },
          { freq: 523.25, gain: 0.2 },
          { freq: 659.25, gain: 0.17 },
          { freq: 1046.5, gain: 0.18 },
        ];
        for (const voice of finalChord) {
          playTone(ctx, bus, {
            type: 'sawtooth',
            startFreq: voice.freq,
            startTime: now + 0.24,
            duration: 0.48,
            peakGain: voice.gain * 0.55,
            lowpassStart: 2600,
            lowpassEnd: 1100,
            detune: 4,
          });
          playTone(ctx, bus, {
            type: 'triangle',
            startFreq: voice.freq,
            startTime: now + 0.24,
            duration: 0.48,
            peakGain: voice.gain * 0.75,
          });
        }
        break;
      }

      case 'flip': {
        // Crisp tactile card snap + subtle low-mid thock
        playNoiseBurst(ctx, bus, {
          startTime: now,
          duration: 0.05,
          peakGain: 0.2,
          filterType: 'bandpass',
          startFreq: 2100,
          endFreq: 950,
          q: 1.5,
          attack: 0.003,
        });
        playTone(ctx, bus, {
          type: 'triangle',
          startFreq: 260,
          endFreq: 115,
          startTime: now,
          duration: 0.06,
          peakGain: 0.2,
          attack: 0.004,
        });
        break;
      }

      case 'tick': {
        // Deep tense heartbeat/countdown pulse for final 5 seconds
        playSubPunch(ctx, bus, now, 105, 45, 0.11, 0.34);
        playTone(ctx, bus, {
          type: 'triangle',
          startFreq: 1280,
          endFreq: 680,
          startTime: now,
          duration: 0.032,
          peakGain: 0.13,
          attack: 0.002,
        });
        break;
      }
    }
  } catch {
    // Gracefully ignore Web Audio API errors in unsupported environments
  }
}
