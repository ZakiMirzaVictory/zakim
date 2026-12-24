import { useCallback, useEffect, useRef, useState } from 'react';
import { CheckIcon, CopyIcon, SparklesIcon } from './Icons';
import SecretPlayground from './SecretPlayground';
import SecretSynth from './SecretSynth';

const COMMANDS = {
  help: [
    'Available commands:',
    '  neofetch — system & dev ASCII spec card',
    '  whoami   — secret developer dossier',
    '  skills   — inspect TRPL tech stats',
    '  projects — list public GitHub repositories',
    '  socials  — show GitHub, LinkedIn, IG & email',
    '  story    — from Joresan to Madiun',
    '  quote    — cycle dev & life wisdom',
    '  ping     — check Zakim live status',
    '  coffee   — brew late-night coding fuel',
    '  party    — launch gold & mint confetti burst',
    '  rain     — toggle live matrix code rain',
    '  clear    — clear terminal screen',
    '  exit     — close secret vault',
  ],
  neofetch: [
    '  ███████╗   zakim@pnm-madiun',
    '  ╚══███╔╝   --------------------------',
    '    ███╔╝    OS     : MadiunOS 25.0 LTS',
    '   ███╔╝     Campus : Politeknik Negeri Madiun',
    '  ███████╗   Major  : D4 TRPL (Software Eng.)',
    '  ╚══════╝   Stack  : Py · Kt · Java · JS · React',
    '             GitHub : 103+ contributions',
    '             Vault  : UNLOCKED (01-03-05-02-05-01)',
  ],
  whoami: [
    '┌──────────────────────────────────────────┐',
    '│  USER   : Zaki Mirza Victory (Zakim)     │',
    '│  ROLE   : TRPL Student @ PNM Madiun      │',
    "│  ORIGIN : MA Al-Islam Joresan (SNBP '25) │",
    '│  BADGE  : Dormitory Language Div. Alumni │',
    '│  STATUS : Building cool stuff in public  │',
    '└──────────────────────────────────────────┘',
  ],
  skills: [
    'Python       [████████░░] 80%',
    'JavaScript   [████████░░] 82%',
    'HTML / CSS   [█████████░] 90%',
    'React + TW   [████████░░] 80%',
    'Kotlin / Mob [███████░░░] 72%',
    'Java         [███████░░░] 75%',
  ],
  projects: [
    '[01] pemrograman-berbasis-web   — HTML / Web coursework',
    '[02] Semt3-Pemrograman-Mobile   — Kotlin / Mobile dev',
    '[03] tugas-sd                   — Data Structures & Algos',
    '[04] zakim                      — This editorial portfolio',
    '> More flagship projects cooking soon...',
  ],
  socials: [
    'GitHub    : https://github.com/ZakiMirzaVictory',
    'LinkedIn  : https://linkedin.com/in/zaki-mirza-victory-487470383',
    'Instagram : https://instagram.com/mrzaaav (@mrzaaav)',
    'Email     : zakimirzavictory@gmail.com',
  ],
  story: [
    '[2024] Active in Dormitory Organization — Language Division (MA Al-Islam Joresan)',
    '[2025] Featured in school media — Admitted via SNBP 2025 to TRPL PNM',
    '[2025] Survived PKKMB & started building web + mobile apps',
    '[NOW ] 103+ GitHub contributions & crafting this editorial portfolio',
  ],
  ping: [
    'PING zakim-porto.netlify.app (Madiun, East Java, ID)...',
    '64 bytes from zakim: time=12ms — Status: ONLINE & READY TO BUILD',
  ],
  coffee: [
    '      ( (',
    '       ) )',
    '    ........',
    '    |      |]',
    '    \\      /',
    "     `----'   Brewing TRPL late-night coding fuel...",
  ],
  sudo: [
    '[sudo] password for visitor: ********',
    'Nice try! Only Zakim has root privileges in this vault.',
  ],
};

const QUOTES = [
  '"The more u larp, the less u larp." — Zakim',
  '"First, solve the problem. Then, write the code." — John Johnson',
  '"Simplicity is the soul of efficiency." — Austin Freeman',
  '"Make it work, make it right, make it fast." — Kent Beck',
  '"Stay hungry, keep shipping, keep those GitHub squares green." — Zakim',
];

function CodeRainCanvas({ active, burstSignal }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    if (burstSignal === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const colors = ['#FFBF46', '#8ACB88', '#E4FDE1', '#648381'];
    for (let i = 0; i < 65; i++) {
      const angle = (Math.PI * 2 * i) / 65 + (i % 5) * 0.08;
      const speed = 3 + (i % 7) * 1.4;
      particlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.5,
        size: 4 + (i % 5),
        color: colors[i % colors.length],
        life: 1,
      });
    }
  }, [burstSignal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const chars = 'ZAKIM01TRPLPNMSNBP25<>{}[]/*';
    const fontSize = 14;
    let columns = 0;
    let drops = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.floor(canvas.width / fontSize);
      drops = Array.from({ length: columns }, (_, i) => (i * 7) % 40);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId;
    let frame = 0;

    const render = () => {
      frame += 1;
      ctx.fillStyle = active ? 'rgba(20, 21, 26, 0.16)' : 'rgba(20, 21, 26, 0.28)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (active && frame % 2 === 0) {
        ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
        for (let i = 0; i < drops.length; i++) {
          const text = chars[(i + frame) % chars.length];
          ctx.fillStyle = (i + frame) % 13 === 0 ? '#FFBF46' : 'rgba(138, 203, 136, 0.55)';
          ctx.fillText(text, i * fontSize, drops[i] * fontSize);
          if (drops[i] * fontSize > canvas.height && (i * 17 + frame) % 23 === 0) {
            drops[i] = 0;
          }
          drops[i] += 1;
        }
      }

      // Draw celebratory confetti particles
      if (particlesRef.current.length > 0) {
        particlesRef.current = particlesRef.current.filter((p) => p.life > 0.02);
        for (const p of particlesRef.current) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.12;
          p.life -= 0.014;
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-65"
    />
  );
}

export default function SecretRoom({ lang, onClose }) {
  // Phases: 'unlocking' -> 'open' -> 'closing' (shutters slam + seal HUD) -> 'poweroff' (CRT collapse)
  const [phase, setPhase] = useState('unlocking');
  const [decryptPct, setDecryptPct] = useState(0);
  const [lines, setLines] = useState([
    'ACCESS GRANTED // POLAROID SEQUENCE [01 -> 03 -> 05 -> 02 -> 05 -> 01] VERIFIED',
    'Welcome to ZAKIM_SECRET_VAULT v2.0 — Madiun, ID',
    'Type "help" or click any command chip below. Try "$ party"!',
  ]);
  const [input, setInput] = useState('');
  const [rainOn, setRainOn] = useState(true);
  const [copiedProof, setCopiedProof] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [burstSignal, setBurstSignal] = useState(0);
  const [secondsInVault, setSecondsInVault] = useState(0);

  const logBoxRef = useRef(null);
  const inputRef = useRef(null);
  const exitingRef = useRef(false);

  const triggerExit = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    setPhase('closing');
    setTimeout(() => {
      setPhase('poweroff');
      setTimeout(onClose, 340);
    }, 620);
  }, [onClose]);

  // Cinematic 1.15s vault unlock sequence
  useEffect(() => {
    let rafId;
    let start = null;
    const duration = 950;

    const tick = (ts) => {
      if (!start) start = ts;
      const ratio = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setDecryptPct(Math.round(eased * 100));
      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setPhase('open');
          setBurstSignal((n) => n + 1);
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Session timer + Escape listener
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') triggerExit();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';

    const interval = setInterval(() => {
      setSecondsInVault((s) => s + 1);
    }, 1000);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      clearInterval(interval);
    };
  }, [triggerExit]);

  useEffect(() => {
    const box = logBoxRef.current;
    if (box) {
      box.scrollTop = box.scrollHeight;
    }
  }, [lines]);

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setLines(['Terminal cleared. Type "help" to see commands.']);
      return;
    }

    if (cmd === 'exit') {
      triggerExit();
      return;
    }

    if (cmd === 'rain') {
      setRainOn((prev) => !prev);
      setLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        `> Live matrix code rain ${!rainOn ? 'ENABLED' : 'DISABLED'}.`,
      ]);
      return;
    }

    if (cmd === 'party') {
      setBurstSignal((n) => n + 1);
      setLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        '> Deploying Sunflower Gold & Willow Green confetti burst!',
      ]);
      return;
    }

    if (cmd === 'quote') {
      const q = QUOTES[quoteIdx % QUOTES.length];
      setQuoteIdx((n) => n + 1);
      setLines((prev) => [...prev, `$ ${cmd}`, q]);
      return;
    }

    const res = COMMANDS[cmd];
    if (res) {
      setLines((prev) => [...prev, `$ ${cmd}`, ...res]);
    } else {
      setLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        `Command not found: "${cmd}". Try "help", "whoami", "skills", "story", "quote", "party", or "rain".`,
      ]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleCopyProof = async () => {
    const text = "I unlocked Zakim's Secret Vault Easter Egg (01-03-05-02-05-01)! https://zakim-porto.netlify.app";
    try {
      await navigator.clipboard.writeText(text);
      setCopiedProof(true);
      setBurstSignal((n) => n + 1);
      setTimeout(() => setCopiedProof(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const formattedTimer = `${String(Math.floor(secondsInVault / 60)).padStart(2, '0')}:${String(
    secondsInVault % 60
  ).padStart(2, '0')}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Zakim Secret Vault"
      className={[
        'fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-[#14151A] text-[#E4FDE1]',
        phase === 'poweroff'
          ? 'scale-y-[0.015] scale-x-105 opacity-0 brightness-150 transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)]'
          : 'opacity-100',
      ].join(' ')}
    >
      {/* 60fps Live Matrix Code Rain + Confetti Canvas */}
      <CodeRainCanvas active={rainOn} burstSignal={burstSignal} />

      {/* DRAMATIC DUAL BLAST-DOOR SHUTTER TRANSITION (Opens on entry, Slams shut on exit!) */}
      <div
        aria-hidden={phase === 'open'}
        className={[
          'pointer-events-none fixed inset-x-0 top-0 z-50 h-1/2 border-b-2 border-[#FFBF46] bg-[#14151A] bg-graph-paper',
          'transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]',
          phase === 'open' ? '-translate-y-full' : 'translate-y-0',
        ].join(' ')}
      />
      <div
        aria-hidden={phase === 'open'}
        className={[
          'pointer-events-none fixed inset-x-0 bottom-0 z-50 h-1/2 border-t-2 border-[#FFBF46] bg-[#14151A] bg-graph-paper',
          'transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]',
          phase === 'open' ? 'translate-y-full' : 'translate-y-0',
        ].join(' ')}
      />

      {/* Center Unlocking HUD Overlay (shown while shutters are closed on entry) */}
      {phase === 'unlocking' && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6">
          <div className="animate-glitch w-full max-w-md rounded-2xl border-2 border-[#FFBF46] bg-[#1A1C23]/95 p-6 text-center shadow-[0_0_50px_rgba(255,191,70,0.25)]">
            <span className="inline-block rounded-md bg-[#FFBF46] px-3 py-0.5 font-mono text-[11px] font-extrabold tracking-widest text-[#26262C]">
              SEQUENCE [01 · 03 · 05 · 02 · 05 · 01] VERIFIED
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#E4FDE1]">
              ACCESS GRANTED
            </h2>
            <p className="mt-1 font-mono text-xs text-[#8ACB88]">
              DECRYPTING ZAKIM_SECRET_VAULT... {String(decryptPct).padStart(2, '0')}%
            </p>
            <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full border border-[#648381]/60 bg-[#14151A] p-0.5">
              <div
                style={{ width: `${decryptPct}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#8ACB88] via-[#FFBF46] to-[#E4FDE1]"
              />
            </div>
          </div>
        </div>
      )}

      {/* Center Sealing / Lockdown HUD Overlay (shown when blast doors slam shut on exit!) */}
      {(phase === 'closing' || phase === 'poweroff') && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6">
          <div className="animate-glitch w-full max-w-md rounded-2xl border-2 border-[#8ACB88] bg-[#1A1C23]/95 p-6 text-center shadow-[0_0_50px_rgba(138,203,136,0.25)]">
            <span className="inline-block rounded-md bg-[#8ACB88] px-3 py-0.5 font-mono text-[11px] font-extrabold tracking-widest text-[#26262C]">
              SESSION {formattedTimer} // LOGGED
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#FFBF46]">
              VAULT SEALED
            </h2>
            <p className="mt-1 font-mono text-xs text-[#E4FDE1]">
              {lang === 'id' ? 'KEMBALI KE PORTFOLIO UTAMA...' : 'RETURNING TO MAIN PORTFOLIO...'}
            </p>
          </div>
        </div>
      )}

      {/* Subtle CRT scanlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 opacity-15"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(138,203,136,0.14) 0px, rgba(138,203,136,0.14) 1px, transparent 1px, transparent 4px)',
        }}
      />

      {/* Top HUD Bar */}
      <header className="relative z-20 border-b border-[#8ACB88]/25 bg-[#181A21]/90 px-5 py-3 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 animate-ping rounded-full bg-[#FFBF46]" />
            <span className="font-mono text-xs font-bold tracking-widest text-[#FFBF46]">
              ZAKIM_VAULT // UNLOCKED
            </span>
            <span className="hidden rounded-md border border-[#648381]/50 bg-[#14151A] px-2 py-0.5 font-mono text-[10px] text-[#8ACB88] sm:inline-block">
              SESSION {formattedTimer}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRainOn((prev) => !prev)}
              className="cursor-pointer rounded-lg border border-[#648381]/60 bg-[#14151A] px-2.5 py-1.5 font-mono text-[11px] font-bold text-[#8ACB88] transition-colors hover:border-[#8ACB88]"
            >
              RAIN: {rainOn ? 'ON' : 'OFF'}
            </button>
            <button
              type="button"
              onClick={() => setBurstSignal((n) => n + 1)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#FFBF46]/60 bg-[#FFBF46]/15 px-2.5 py-1.5 font-mono text-[11px] font-bold text-[#FFBF46] transition-colors hover:bg-[#FFBF46] hover:text-[#26262C]"
            >
              <SparklesIcon className="h-3.5 w-3.5" />
              <span>PARTY</span>
            </button>
            <button
              type="button"
              onClick={triggerExit}
              className="cursor-pointer rounded-lg border-2 border-[#FFBF46] bg-[#FFBF46] px-3.5 py-1.5 font-mono text-xs font-extrabold text-[#26262C] transition-transform hover:-translate-y-0.5"
            >
              {lang === 'id' ? '← Keluar [ESC]' : '← Exit [ESC]'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Bento Command Center */}
      <div
        className={[
          'relative z-20 mx-auto w-full max-w-6xl px-5 pb-14 pt-7 transition-opacity duration-500 ease-out',
          phase === 'open' ? 'opacity-100' : 'opacity-0',
        ].join(' ')}
      >
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* LEFT: Holographic Scanner ID Pass */}
          <aside className="space-y-4 lg:col-span-4">
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#FFBF46] bg-[#1C1E26]/95 p-5 shadow-[8px_8px_0px_#FFBF46]">
              {/* Top ID Header */}
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-[#FFBF46] px-2.5 py-0.5 font-mono text-[10px] font-extrabold tracking-widest text-[#26262C]">
                  EASTER EGG HUNTER
                </span>
                <span className="font-mono text-[10px] text-[#8ACB88]">ID#0103050251</span>
              </div>

              {/* Mini Portrait with Animated Scanner Beam */}
              <div className="mt-4 flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 border-[#8ACB88] bg-[#14151A]">
                  <img
                    src="/zakim-image-2-rev.jpeg"
                    alt="Zakim"
                    className="h-full w-full object-cover object-center"
                  />
                  {/* Sweeping holographic scan beam */}
                  <div
                    aria-hidden="true"
                    className="animate-scan-beam pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-transparent via-[#FFBF46]/70 to-transparent"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-[family-name:var(--font-display)] text-xl font-bold leading-tight text-[#E4FDE1]">
                    Zakim<span className="text-[#FFBF46]">.</span>
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#8ACB88]">
                    TRPL · PNM MADIUN
                  </p>
                  <p className="mt-1 font-mono text-[10px] text-[#A9C0BE]">
                    CLEARANCE: SECRET_LAB
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#C4D3D1]">
                {lang === 'id'
                  ? 'Gokil! Lu berhasil mecahin kombinasi Polaroid rahasia (01 → 03 → 05 → 02 → 05 → 01). Selamat datang di ruang eksperimen tersembunyi.'
                  : 'Nice catch! You cracked the secret Polaroid sequence (01 → 03 → 05 → 02 → 05 → 01). Welcome to the hidden developer vault.'}
              </p>

              <button
                type="button"
                onClick={handleCopyProof}
                className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#8ACB88] bg-[#8ACB88]/15 px-3 py-2 font-mono text-xs font-bold text-[#8ACB88] transition-all hover:bg-[#8ACB88] hover:text-[#26262C]"
              >
                {copiedProof ? <CheckIcon className="h-4 w-4" /> : <CopyIcon className="h-4 w-4" />}
                <span>
                  {copiedProof
                    ? lang === 'id'
                      ? 'Bukti tersalin!'
                      : 'Proof copied!'
                    : lang === 'id'
                      ? 'Salin Bukti Nemunya'
                      : 'Copy Easter Egg Proof'}
                </span>
              </button>
            </div>

            {/* 3 Mini Classified Dossier Notes */}
            <div className="grid grid-cols-1 gap-3">
              {[
                {
                  code: 'FILE_01 // BUILD',
                  text:
                    lang === 'id'
                      ? 'Web ini dibangun dari nol pakai React + Tailwind tanpa template generik.'
                      : 'Built from scratch with React + Tailwind — zero generic templates.',
                },
                {
                  code: 'FILE_02 // ROADMAP',
                  text:
                    lang === 'id'
                      ? 'Project unggulan web & mobile lagi dimasak buat semester ini.'
                      : 'Flagship web & mobile projects currently cooking this semester.',
                },
              ].map((file) => (
                <div
                  key={file.code}
                  className="rounded-xl border border-[#648381]/45 bg-[#1A1C23]/90 p-3.5"
                >
                  <p className="font-mono text-[10px] font-bold tracking-widest text-[#FFBF46]">
                    {file.code}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#C4D3D1]">{file.text}</p>
                </div>
              ))}
            </div>
          </aside>

          {/* RIGHT: Interactive Developer Terminal */}
          <div
            onClick={() => inputRef.current?.focus()}
            className="flex min-h-[460px] flex-col justify-between rounded-2xl border-2 border-[#648381]/70 bg-[#101116]/95 p-5 font-mono text-xs shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-md lg:col-span-8"
          >
            <div>
              {/* Terminal Window Bar */}
              <div className="mb-4 flex items-center justify-between border-b border-[#648381]/30 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#FFBF46]" />
                  <span className="h-3 w-3 rounded-full bg-[#8ACB88]" />
                  <span className="h-3 w-3 rounded-full bg-[#648381]" />
                  <span className="ml-2 text-[11px] font-bold text-[#8ACB88]">
                    zakim@secret-vault:~
                  </span>
                </div>
                <span className="rounded bg-[#8ACB88]/15 px-2 py-0.5 text-[10px] text-[#8ACB88]">
                  INTERACTIVE SHELL
                </span>
              </div>

              {/* Clickable Command Chips */}
              <div className="mb-4 flex flex-wrap gap-1.5">
                {['neofetch', 'whoami', 'skills', 'projects', 'socials', 'quote', 'coffee', 'party', 'clear'].map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      runCommand(cmd);
                    }}
                    className="cursor-pointer rounded-md border border-[#648381]/60 bg-[#1C1E26] px-2.5 py-1 text-[11px] font-bold text-[#8ACB88] transition-all hover:-translate-y-0.5 hover:border-[#FFBF46] hover:bg-[#FFBF46]/15 hover:text-[#FFBF46]"
                  >
                    $ {cmd}
                  </button>
                ))}
              </div>

              {/* Output Log */}
              <div
                ref={logBoxRef}
                className="max-h-[320px] space-y-1.5 overflow-y-auto overscroll-contain pr-1 leading-relaxed"
              >
                {lines.map((line, i) => (
                  <p
                    key={i}
                    className={
                      line.startsWith('$ ')
                        ? 'pt-1 font-bold text-[#FFBF46]'
                        : line.startsWith('ACCESS GRANTED')
                          ? 'font-bold text-[#8ACB88]'
                          : line.startsWith('> ')
                            ? 'text-[#FFBF46]/90'
                            : 'whitespace-pre-wrap text-[#E4FDE1]/90'
                    }
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>

            {/* Prompt Input */}
            <form
              onSubmit={handleSubmit}
              className="mt-4 flex items-center gap-2 border-t border-[#648381]/30 pt-3"
            >
              <span className="font-bold text-[#FFBF46]">zakim@vault:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='type "help" or "party"...'
                className="flex-1 bg-transparent text-[#E4FDE1] placeholder-[#648381] outline-none"
              />
              </form>
          </div>
        </div>

        {/* BOTTOM PLAYGROUND: Reflex Mini-Game + Vault Leaderboard */}
        <SecretPlayground
          lang={lang}
          onBurst={() => setBurstSignal((n) => n + 1)}
          onLog={(msg) => setLines((prev) => [...prev, msg])}
        />

        {/* INTERACTIVE WEB AUDIO LO-FI SYNTH PAD */}
        <SecretSynth
          lang={lang}
          onBurst={() => setBurstSignal((n) => n + 1)}
          onLog={(msg) => setLines((prev) => [...prev, msg])}
        />
      </div>
    </div>
  );
}
