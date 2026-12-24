import { useCallback, useEffect, useRef, useState } from 'react';

const PADS = [
  { id: 'kick', key: '1', label: 'KICK', sub: 'Sub 808', color: '#FFBF46' },
  { id: 'snare', key: '2', label: 'SNARE', sub: 'Crisp Hit', color: '#8ACB88' },
  { id: 'hat', key: '3', label: 'HI-HAT', sub: 'Tight Tick', color: '#648381' },
  { id: 'bass', key: '4', label: 'BASS', sub: 'Analog Low', color: '#FFBF46' },
  { id: 'chord1', key: '5', label: 'LO-FI A', sub: 'Dm7 Warm', color: '#8ACB88' },
  { id: 'chord2', key: '6', label: 'LO-FI B', sub: 'Fmaj7', color: '#8ACB88' },
  { id: 'glitch', key: '7', label: 'GLITCH', sub: 'Cyber FX', color: '#FFBF46' },
  { id: 'coin', key: '8', label: 'LEVEL UP', sub: '8-Bit Chime', color: '#E4FDE1' },
];

export default function SecretSynth({ lang, onBurst, onLog }) {
  const audioRef = useRef(null);
  const loopRef = useRef(null);
  const stepRef = useRef(0);

  const [activePad, setActivePad] = useState(null);
  const [looping, setLooping] = useState(false);
  const [bars, setBars] = useState([22, 35, 18, 42, 28, 38, 20, 30]);

  const getAudio = () => {
    if (typeof window === 'undefined') return null;
    if (!audioRef.current) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioRef.current = new Ctx();
    }
    if (audioRef.current && audioRef.current.state === 'suspended') {
      audioRef.current.resume().catch(() => {});
    }
    return audioRef.current;
  };

  const pulseVisualizer = useCallback((energy = 85) => {
    setBars((prev) =>
      prev.map((_, i) => {
        const wave = ((i * 29 + energy * 7) % 62) + 28;
        return Math.min(96, wave);
      })
    );
  }, []);

  const playSound = useCallback(
    (id, silentUi = false) => {
      const ctx = getAudio();
      if (!ctx) return;
      const now = ctx.currentTime;

      if (!silentUi) {
        setActivePad(id);
        setTimeout(() => setActivePad((cur) => (cur === id ? null : cur)), 160);
      }

      if (id === 'kick') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
        gain.gain.setValueAtTime(0.65, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.19);
        pulseVisualizer(92);
      } else if (id === 'snare') {
        const bufferSize = ctx.sampleRate * 0.12;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.value = 1100;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.32, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        noise.connect(filter).connect(gain).connect(ctx.destination);
        noise.start(now);
        pulseVisualizer(80);
      } else if (id === 'hat') {
        const bufferSize = ctx.sampleRate * 0.045;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.value = 6500;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
        noise.connect(filter).connect(gain).connect(ctx.destination);
        noise.start(now);
        pulseVisualizer(55);
      } else if (id === 'bass') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(98, now);
        osc.frequency.exponentialRampToValueAtTime(73.42, now + 0.28);
        gain.gain.setValueAtTime(0.42, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.31);
        pulseVisualizer(88);
      } else if (id === 'chord1' || id === 'chord2') {
        const freqs = id === 'chord1' ? [293.66, 349.23, 440, 523.25] : [349.23, 440, 523.25, 659.25];
        freqs.forEach((f) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, now);
          gain.gain.setValueAtTime(0.09, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
          osc.connect(gain).connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.56);
        });
        pulseVisualizer(74);
      } else if (id === 'glitch') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(780, now);
        osc.frequency.exponentialRampToValueAtTime(190, now + 0.14);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.16);
        pulseVisualizer(95);
      } else if (id === 'coin') {
        [987.77, 1318.51].forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(f, now + idx * 0.08);
          gain.gain.setValueAtTime(0.11, now + idx * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.18);
          osc.connect(gain).connect(ctx.destination);
          osc.start(now + idx * 0.08);
          osc.stop(now + idx * 0.08 + 0.19);
        });
        pulseVisualizer(98);
        onBurst?.();
      }
    },
    [onBurst, pulseVisualizer]
  );

  // Relax visualizer bars back to idle smoothly
  useEffect(() => {
    const decay = setInterval(() => {
      setBars((prev) => prev.map((v) => Math.max(14, Math.round(v * 0.78))));
    }, 180);
    return () => clearInterval(decay);
  }, []);

  // Optional chill 96 BPM lo-fi beat loop
  useEffect(() => {
    if (!looping) {
      if (loopRef.current) clearInterval(loopRef.current);
      return;
    }
    stepRef.current = 0;
    const stepMs = 156; // ~96 BPM 16th-feel 8th pulse
    loopRef.current = setInterval(() => {
      const s = stepRef.current % 8;
      if (s === 0 || s === 5) playSound('kick', true);
      if (s === 2 || s === 6) playSound('snare', true);
      playSound('hat', true);
      if (s === 0) playSound('chord1', true);
      if (s === 4) playSound('chord2', true);
      stepRef.current += 1;
    }, stepMs * 2);

    return () => {
      if (loopRef.current) clearInterval(loopRef.current);
    };
  }, [looping, playSound]);

  // Cleanup AudioContext on unmount
  useEffect(() => {
    return () => {
      if (loopRef.current) clearInterval(loopRef.current);
      if (audioRef.current) {
        audioRef.current.close().catch(() => {});
      }
    };
  }, []);

  // Keyboard shortcuts 1-8 when not typing inside an input
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const pad = PADS.find((p) => p.key === e.key);
      if (pad) playSound(pad.id);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [playSound]);

  const toggleLoop = () => {
    setLooping((prev) => {
      const next = !prev;
      onLog?.(next ? '> LO-FI BEAT ENGINE: STARTED (96 BPM)' : '> LO-FI BEAT ENGINE: STOPPED');
      return next;
    });
  };

  return (
    <section className="mt-6 rounded-2xl border-2 border-[#648381]/70 bg-[#1A1C24]/95 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.45)]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-block rounded-md bg-[#FFBF46] px-2 py-0.5 font-mono text-[10px] font-extrabold tracking-widest text-[#26262C]">
            INTERACTIVE AUDIO // WEB SYNTH
          </span>
          <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-xl font-bold text-[#E4FDE1]">
            {lang === 'id' ? 'Lo-Fi Beat & Sound Pad' : 'Lo-Fi Beat & Sound Pad'}
          </h3>
          <p className="mt-0.5 font-mono text-[11px] text-[#A9C0BE]">
            {lang === 'id'
              ? 'Klik pad atau tekan tombol keyboard 1–8 buat bikin beat lo-fi langsung di browser!'
              : 'Tap any pad or press keyboard keys 1–8 to jam a lo-fi beat live in your browser!'}
          </p>
        </div>

        <div className="flex items-center gap-4">
          {/* Live 8-bar Visualizer */}
          <div
            aria-hidden="true"
            className="flex h-10 items-end gap-1 rounded-xl border border-[#648381]/40 bg-[#121318] px-3 py-1.5"
          >
            {bars.map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%` }}
                className={[
                  'w-1.5 rounded-full transition-[height] duration-150 ease-out',
                  i % 3 === 0 ? 'bg-[#FFBF46]' : 'bg-[#8ACB88]',
                ].join(' ')}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={toggleLoop}
            className={[
              'cursor-pointer rounded-xl border-2 px-3.5 py-2 font-mono text-xs font-extrabold transition-all',
              looping
                ? 'border-[#8ACB88] bg-[#8ACB88] text-[#26262C] shadow-[0_0_20px_rgba(138,203,136,0.5)]'
                : 'border-[#FFBF46] bg-[#FFBF46]/15 text-[#FFBF46] hover:bg-[#FFBF46] hover:text-[#26262C]',
            ].join(' ')}
          >
            {looping ? '■ STOP LO-FI' : '▶ AUTO BEAT'}
          </button>
        </div>
      </div>

      {/* 8 Interactive Sound Pads */}
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
        {PADS.map((pad) => {
          const isHit = activePad === pad.id;
          return (
            <button
              key={pad.id}
              type="button"
              onClick={() => playSound(pad.id)}
              style={{
                borderColor: isHit ? pad.color : undefined,
                boxShadow: isHit ? `0 0 22px ${pad.color}88` : undefined,
              }}
              className={[
                'group flex h-20 cursor-pointer flex-col justify-between rounded-xl border-2 border-[#648381]/40 bg-[#121318] p-2.5 text-left transition-all duration-100 hover:-translate-y-0.5 hover:border-[#FFBF46] active:scale-95',
                isHit ? 'scale-95 bg-[#232632]' : '',
              ].join(' ')}
            >
              <div className="flex items-center justify-between">
                <span
                  style={{ backgroundColor: pad.color }}
                  className="h-2 w-2 rounded-full"
                />
                <span className="rounded bg-[#1F222C] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#A9C0BE]">
                  {pad.key}
                </span>
              </div>
              <div>
                <p className="font-mono text-[11px] font-extrabold text-[#E4FDE1]">
                  {pad.label}
                </p>
                <p className="font-mono text-[9px] text-[#648381]">{pad.sub}</p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
