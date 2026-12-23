import { useEffect, useRef, useState } from 'react';
import { CheckIcon, CopyIcon } from './Icons';

const COMMANDS = {
  help: [
    'Available commands:',
    '  whoami   — secret developer profile',
    '  skills   — inspect TRPL tech stats',
    '  story    — from Joresan to Madiun',
    '  quote    — random dev wisdom',
    '  rain     — toggle neon code rain',
    '  clear    — clear terminal screen',
    '  exit     — return to portfolio',
  ],
  whoami: [
    '┌──────────────────────────────────────────┐',
    '│  USER   : Zaki Mirza Victory (Zakim)     │',
    '│  ROLE   : TRPL Student @ PNM Madiun      │',
    '│  ORIGIN : MA Al-Islam Joresan (SNBP \'25) │',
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
  story: [
    '[2024] Active in Dormitory Organization — Language Division (MA Al-Islam Joresan)',
    '[2025] Featured in school media — Admitted via SNBP 2025 to TRPL PNM',
    '[2025] Survived PKKMB & started building web + mobile apps',
    '[NOW ] 103+ GitHub contributions & crafting this editorial portfolio',
  ],
};

const QUOTES = [
  '"First, solve the problem. Then, write the code." — John Johnson',
  '"Simplicity is the soul of efficiency." — Austin Freeman',
  '"Make it work, make it right, make it fast." — Kent Beck',
  '"Stay hungry, keep shipping, keep those GitHub squares green." — Zakim',
];

export default function SecretRoom({ lang, onClose }) {
  const [lines, setLines] = useState([
    'ACCESS GRANTED // POLAROID SEQUENCE [01 -> 03 -> 05 -> 02] VERIFIED',
    'Welcome to ZAKIM_SECRET_LAB v1.0 — Madiun, ID',
    'Type "help" or click any command chip below.',
  ]);
  const [input, setInput] = useState('');
  const [rainOn, setRainOn] = useState(true);
  const [copiedProof, setCopiedProof] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setLines(['Terminal cleared. Type "help" to see commands.']);
      return;
    }

    if (cmd === 'exit') {
      onClose();
      return;
    }

    if (cmd === 'rain') {
      setRainOn((prev) => !prev);
      setLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        `> Code rain ${!rainOn ? 'ENABLED' : 'DISABLED'}.`,
      ]);
      return;
    }

    if (cmd === 'quote') {
      const q = QUOTES[Math.floor(Math.random() * QUOTES.length)];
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
        `Command not found: "${cmd}". Try "help", "whoami", "skills", "story", "quote", or "rain".`,
      ]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleCopyProof = async () => {
    const text = 'I unlocked the secret terminal Easter Egg on Zakim\'s portfolio! https://zakim-porto.netlify.app';
    try {
      await navigator.clipboard.writeText(text);
      setCopiedProof(true);
      setTimeout(() => setCopiedProof(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Zakim Secret Terminal Room"
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[#16171C] text-[#E4FDE1]"
    >
      {/* Subtle CRT scanlines + optional code rain ambiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-20"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(138,203,136,0.12) 0px, rgba(138,203,136,0.12) 1px, transparent 1px, transparent 4px)',
        }}
      />
      {rainOn && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden opacity-15"
        >
          <div className="grid h-full grid-cols-8 gap-4 px-4 font-mono text-[11px] leading-6 text-[#8ACB88] sm:grid-cols-12">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="animate-pulse select-none break-all"
                style={{ animationDelay: `${i * 180}ms`, animationDuration: `${2.2 + (i % 3)}s` }}
              >
                {'01ZAKIM_TRPL_PNM_SNBP25_010110_MADIUN_'.repeat(14)}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Top Secret Header */}
      <header className="relative z-10 border-b border-[#8ACB88]/25 bg-[#1C1E25]/90 px-5 py-3.5 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 animate-ping rounded-full bg-[#FFBF46]" />
            <span className="font-mono text-xs font-bold tracking-widest text-[#FFBF46]">
              SECRET_ROOM // UNLOCKED
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-[#FFBF46] bg-[#FFBF46] px-3.5 py-1.5 font-mono text-xs font-extrabold text-[#26262C] transition-transform hover:-translate-y-0.5"
          >
            {lang === 'id' ? '← Kembali ke Portfolio' : '← Back to Portfolio'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-5xl flex-1 grid-cols-1 items-start gap-6 px-5 py-8 lg:grid-cols-12">
        {/* Left: Achievement Card */}
        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl border-2 border-[#FFBF46] bg-[#1F2129] p-5 shadow-[6px_6px_0px_#FFBF46]">
            <span className="inline-block rounded-md bg-[#FFBF46] px-2.5 py-0.5 font-mono text-[10px] font-extrabold tracking-widest text-[#26262C]">
              EASTER EGG FOUND
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-[#E4FDE1]">
              {lang === 'id' ? 'Ruang Rahasia Zakim' : "Zakim's Secret Lab"}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#A9C0BE]">
              {lang === 'id'
                ? 'Gokil! Lu berhasil nemuin kombinasi rahasia Polaroid (01 → 03 → 05 → 02). Ini mode terminal tersembunyi buat yang penasaran.'
                : 'Nice catch! You cracked the secret Polaroid sequence (01 → 03 → 05 → 02). Welcome to the hidden developer terminal.'}
            </p>

            <div className="mt-4 rounded-xl border border-[#8ACB88]/30 bg-[#16171C] p-3 font-mono text-[11px] text-[#8ACB88]">
              COMBO: 01 → 03 → 05 → 02
            </div>

            <button
              type="button"
              onClick={handleCopyProof}
              className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#8ACB88]/60 bg-[#8ACB88]/15 px-3 py-2 font-mono text-xs font-bold text-[#8ACB88] transition-colors hover:bg-[#8ACB88] hover:text-[#26262C]"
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

          <p className="font-mono text-[11px] text-[#648381]">
            {lang === 'id' ? 'Tekan ESC kapan saja untuk keluar.' : 'Press ESC anytime to exit.'}
          </p>
        </aside>

        {/* Right: Interactive Terminal */}
        <div
          onClick={() => inputRef.current?.focus()}
          className="flex min-h-[420px] flex-col justify-between rounded-2xl border-2 border-[#648381]/60 bg-[#111216] p-5 font-mono text-xs shadow-2xl lg:col-span-8"
        >
          <div>
            {/* Window Dots */}
            <div className="mb-4 flex items-center justify-between border-b border-[#648381]/25 pb-3">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-[#FFBF46]" />
                <span className="h-3 w-3 rounded-full bg-[#8ACB88]" />
                <span className="h-3 w-3 rounded-full bg-[#648381]" />
              </div>
              <span className="text-[11px] text-[#648381]">zakim@pnm-madiun:~</span>
            </div>

            {/* Quick Command Chips */}
            <div className="mb-4 flex flex-wrap gap-1.5">
              {['whoami', 'skills', 'story', 'quote', 'rain', 'clear'].map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    runCommand(cmd);
                  }}
                  className="cursor-pointer rounded-md border border-[#648381]/50 bg-[#1C1E25] px-2.5 py-1 text-[11px] font-bold text-[#8ACB88] transition-colors hover:border-[#FFBF46] hover:text-[#FFBF46]"
                >
                  $ {cmd}
                </button>
              ))}
            </div>

            {/* Output Log */}
            <div className="max-h-[290px] space-y-1 overflow-y-auto pr-1 leading-relaxed">
              {lines.map((line, i) => (
                <p
                  key={i}
                  className={
                    line.startsWith('$ ')
                      ? 'pt-1 font-bold text-[#FFBF46]'
                      : line.startsWith('ACCESS GRANTED')
                        ? 'font-bold text-[#8ACB88]'
                        : 'whitespace-pre-wrap text-[#E4FDE1]/90'
                  }
                >
                  {line}
                </p>
              ))}
              <div ref={endRef} />
            </div>
          </div>

          {/* Prompt Input */}
          <form onSubmit={handleSubmit} className="mt-4 flex items-center gap-2 border-t border-[#648381]/25 pt-3">
            <span className="font-bold text-[#FFBF46]">zakim@lab:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='type "help"...'
              autoFocus
              className="flex-1 bg-transparent text-[#E4FDE1] placeholder-[#648381] outline-none"
            />
          </form>
        </div>
      </div>
    </div>
  );
}
