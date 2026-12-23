import { useEffect, useRef, useState } from 'react';
import { ArrowUpRightIcon, MailIcon, SparklesIcon } from './Icons';

const GRID_SIZE = 12; // 4 x 3 commit grid

export default function SecretPlayground({ lang, onBurst, onLog }) {
  // Mini-game: Catch the Green Commit (15s reflex arcade)
  const [playing, setPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    try {
      return Number(localStorage.getItem('zakim-vault-highscore') || 0);
    } catch {
      return 0;
    }
  });
  const [activeCell, setActiveCell] = useState({ idx: -1, golden: false });
  const [finished, setFinished] = useState(false);

  // Interactive Secret Stamp Reactions
  const [reactions, setReactions] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('zakim-vault-reactions') || 'null');
      if (saved) return saved;
    } catch {
      // ignore
    }
    return { fire: 12, genius: 9, hire: 7, respect: 15 };
  });
  const [stampedKey, setStampedKey] = useState(null);

  const stepRef = useRef(0);

  // Spawn next commit tile deterministically-ish via step counter + timestamp
  const spawnTile = (prevIdx) => {
    stepRef.current += 1;
    let next = (stepRef.current * 5 + Date.now()) % GRID_SIZE;
    if (next === prevIdx) next = (next + 3) % GRID_SIZE;
    const golden = stepRef.current % 4 === 0;
    setActiveCell({ idx: next, golden });
  };

  // Countdown timer
  useEffect(() => {
    if (!playing) return;
    if (timeLeft <= 0) {
      setPlaying(false);
      setActiveCell({ idx: -1, golden: false });
      setFinished(true);
      if (score > highScore) {
        setHighScore(score);
        try {
          localStorage.setItem('zakim-vault-highscore', String(score));
        } catch {
          // ignore
        }
        onBurst?.();
        onLog?.(`> NEW HIGH SCORE IN COMMIT ARCADE: ${score} PTS!`);
      } else {
        onLog?.(`> Commit Arcade finished — Score: ${score} PTS.`);
      }
      return;
    }

    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [playing, timeLeft, score, highScore, onBurst, onLog]);

  // Auto-move target every 780ms while playing
  useEffect(() => {
    if (!playing) return;
    const mover = setInterval(() => {
      setActiveCell((prev) => {
        stepRef.current += 1;
        let next = (stepRef.current * 7 + Date.now()) % GRID_SIZE;
        if (next === prev.idx) next = (next + 5) % GRID_SIZE;
        return { idx: next, golden: stepRef.current % 4 === 0 };
      });
    }, 780);
    return () => clearInterval(mover);
  }, [playing]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(15);
    setFinished(false);
    setPlaying(true);
    spawnTile(-1);
  };

  const hitCell = (idx) => {
    if (!playing || idx !== activeCell.idx) return;
    const pts = activeCell.golden ? 3 : 1;
    setScore((s) => s + pts);
    if (activeCell.golden) onBurst?.();
    spawnTile(idx);
  };

  const handleStamp = (key, label) => {
    setReactions((prev) => {
      const next = { ...prev, [key]: prev[key] + 1 };
      try {
        localStorage.setItem('zakim-vault-reactions', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    setStampedKey(key);
    onBurst?.();
    onLog?.(`> Visitor stamped "${label}" on the Secret Vault wall.`);
    setTimeout(() => setStampedKey(null), 500);
  };

  const rankLabel =
    score >= 22
      ? 'GITHUB LEGEND'
      : score >= 14
        ? '10X COMMITTER'
        : score >= 7
          ? 'CODE BUILDER'
          : 'ROOKIE HUNTER';

  const vipMailto =
    'mailto:zakimirzavictory@gmail.com?subject=I%20Unlocked%20Your%20Secret%20Vault!&body=Hey%20Zakim%2C%0A%0AI%20cracked%20the%2001-03-05-02%20Polaroid%20Easter%20Egg%20on%20your%20portfolio!';

  return (
    <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* LEFT: 15-Second Reflex Mini-Game — CATCH THE GREEN COMMIT */}
      <section className="rounded-2xl border-2 border-[#8ACB88]/60 bg-[#1A1C24]/95 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.45)] lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-block rounded-md bg-[#8ACB88] px-2 py-0.5 font-mono text-[10px] font-extrabold tracking-widest text-[#26262C]">
              MINI-GAME // REFLEX TEST
            </span>
            <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-xl font-bold text-[#E4FDE1]">
              {lang === 'id' ? 'Tangkap Commit Hijau!' : 'Catch the Green Commit!'}
            </h3>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="rounded-lg border border-[#648381]/60 bg-[#14151A] px-2.5 py-1 text-[#8ACB88]">
              TIME: <strong className="text-[#FFBF46]">{timeLeft}s</strong>
            </span>
            <span className="rounded-lg border border-[#648381]/60 bg-[#14151A] px-2.5 py-1 text-[#E4FDE1]">
              SCORE: <strong className="text-[#8ACB88]">{score}</strong>
            </span>
            <span className="rounded-lg border border-[#FFBF46]/40 bg-[#FFBF46]/10 px-2.5 py-1 text-[#FFBF46]">
              BEST: <strong>{highScore}</strong>
            </span>
          </div>
        </div>

        <p className="mt-2 font-mono text-[11px] text-[#A9C0BE]">
          {lang === 'id'
            ? 'Klik kotak hijau (+1) & kotak emas (+3) secepat mungkin dalam 15 detik.'
            : 'Tap glowing green commits (+1) & golden commits (+3) as fast as you can in 15s.'}
        </p>

        {/* 4x3 Contribution Arcade Grid */}
        <div className="mt-4 grid grid-cols-4 gap-2.5">
          {Array.from({ length: GRID_SIZE }).map((_, idx) => {
            const isActive = playing && activeCell.idx === idx;
            const isGold = isActive && activeCell.golden;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => hitCell(idx)}
                className={[
                  'flex h-14 cursor-pointer items-center justify-center rounded-xl border-2 font-mono text-xs font-extrabold transition-all duration-100 active:scale-95',
                  isGold
                    ? 'scale-105 border-[#E4FDE1] bg-[#FFBF46] text-[#26262C] shadow-[0_0_24px_rgba(255,191,70,0.75)]'
                    : isActive
                      ? 'scale-105 border-[#E4FDE1] bg-[#8ACB88] text-[#26262C] shadow-[0_0_20px_rgba(138,203,136,0.7)]'
                      : 'border-[#648381]/30 bg-[#121318] text-[#648381]/40 hover:border-[#648381]/60',
                ].join(' ')}
              >
                {isGold ? '+3 ★' : isActive ? '+1' : '··'}
              </button>
            );
          })}
        </div>

        {/* Game Controls & Result Banner */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={startGame}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-[#26262C] bg-[#FFBF46] px-4 py-2 font-mono text-xs font-extrabold text-[#26262C] shadow-[4px_4px_0px_#8ACB88] transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <SparklesIcon className="h-3.5 w-3.5" />
            <span>
              {playing
                ? lang === 'id'
                  ? 'Restart 15s'
                  : 'Restart 15s'
                : finished
                  ? lang === 'id'
                    ? 'Main Lagi'
                    : 'Play Again'
                  : lang === 'id'
                    ? 'Mulai 15 Detik'
                    : 'Start 15s Run'}
            </span>
          </button>

          {finished && (
            <div className="rounded-xl border border-[#FFBF46]/50 bg-[#FFBF46]/10 px-3 py-1.5 font-mono text-xs font-bold text-[#FFBF46]">
              RANK: {rankLabel} ({score} pts)
            </div>
          )}
        </div>
      </section>

      {/* RIGHT: Secret Stamp Wall + VIP Recruiter / Friend Pass */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border-2 border-[#648381]/60 bg-[#1A1C24]/95 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.45)] lg:col-span-5">
        <div>
          <span className="inline-block rounded-md bg-[#648381] px-2 py-0.5 font-mono text-[10px] font-extrabold tracking-widest text-[#E4FDE1]">
            SECRET WALL // LEAVE A STAMP
          </span>
          <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-xl font-bold text-[#E4FDE1]">
            {lang === 'id' ? 'Tinggalkan Jejak di Vault' : 'Leave Your Mark'}
          </h3>
          <p className="mt-1 text-xs text-[#A9C0BE]">
            {lang === 'id'
              ? 'Klik stempel di bawah buat kasih reaksi — tiap klik langsung tercatat di terminal!'
              : 'Tap any stamp below to react — every click logs live into the terminal!'}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            {[
              { key: 'fire', icon: '🔥', label: 'Fire Design' },
              { key: 'genius', icon: '⚡', label: 'Genius Egg' },
              { key: 'hire', icon: '🚀', label: 'Collab Ready' },
              { key: 'respect', icon: '💚', label: 'Respect' },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => handleStamp(item.key, item.label)}
                className={[
                  'flex cursor-pointer items-center justify-between rounded-xl border border-[#648381]/50 bg-[#121318] px-3 py-2.5 text-left transition-all hover:-translate-y-0.5 hover:border-[#FFBF46]',
                  stampedKey === item.key ? 'scale-95 border-[#FFBF46] bg-[#FFBF46]/20' : '',
                ].join(' ')}
              >
                <span className="flex items-center gap-2 text-xs font-bold text-[#E4FDE1]">
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </span>
                <span className="font-mono text-xs font-extrabold text-[#FFBF46]">
                  {reactions[item.key]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* VIP Direct Message Card */}
        <div className="rounded-xl border border-dashed border-[#FFBF46]/60 bg-[#FFBF46]/10 p-4">
          <p className="font-mono text-[10px] font-extrabold tracking-widest text-[#FFBF46]">
            VIP PASS // DIRECT LINE
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#E4FDE1]">
            {lang === 'id'
              ? 'Nemuin halaman rahasia ini? Kirim email VIP langsung ke Zakim dengan subjek khusus!'
              : 'Found this secret room? Send Zakim a VIP email with a pre-filled Easter Egg subject!'}
          </p>
          <a
            href={vipMailto}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#8ACB88] px-3.5 py-2 font-mono text-xs font-extrabold text-[#26262C] transition-colors hover:bg-[#FFBF46]"
          >
            <MailIcon className="h-4 w-4" />
            <span>{lang === 'id' ? 'Kirim Email VIP ke Zakim' : 'Send VIP Email to Zakim'}</span>
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
