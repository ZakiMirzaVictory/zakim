import { useEffect, useRef, useState } from 'react';
import { AwardIcon, SparklesIcon } from './Icons';

const GRID_SIZE = 12; // 4 x 3 commit grid
const DEFAULT_LEADERBOARD = [
  { id: 'seed-1', name: 'ZAKIM', score: 19, rank: '10X COMMITTER' },
  { id: 'seed-2', name: 'TRPL_BOT', score: 12, rank: 'CODE BUILDER' },
  { id: 'seed-3', name: 'GUEST_01', score: 8, rank: 'CODE BUILDER' },
];

function getRank(pts) {
  if (pts >= 22) return 'GITHUB LEGEND';
  if (pts >= 14) return '10X COMMITTER';
  if (pts >= 7) return 'CODE BUILDER';
  return 'ROOKIE HUNTER';
}

export default function SecretPlayground({ lang, onBurst, onLog }) {
  // Mini-game: Catch the Green Commit (15s reflex arcade)
  const [playing, setPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    try {
      return Number(localStorage.getItem('zakim-vault-highscore') || 19);
    } catch {
      return 19;
    }
  });
  const [activeCell, setActiveCell] = useState({ idx: -1, golden: false });
  const [finished, setFinished] = useState(false);

  // Leaderboard with global Netlify Blobs sync + local fallback
  const [leaderboard, setLeaderboard] = useState(DEFAULT_LEADERBOARD);
  const [lbStatus, setLbStatus] = useState('syncing'); // 'syncing' | 'global' | 'local'
  const [playerName, setPlayerName] = useState('');
  const [savingScore, setSavingScore] = useState(false);
  const [scoreSaved, setScoreSaved] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/vault-leaderboard', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('non-200'))))
      .then((data) => {
        if (!cancelled && Array.isArray(data.leaderboard) && data.leaderboard.length > 0) {
          setLeaderboard(data.leaderboard);
          setLbStatus('global');
          const topScore = data.leaderboard[0]?.score ?? 0;
          setHighScore((prev) => Math.max(prev, topScore));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLbStatus('local');
          try {
            const saved = JSON.parse(localStorage.getItem('zakim-vault-leaderboard') || 'null');
            if (Array.isArray(saved) && saved.length > 0) setLeaderboard(saved);
          } catch {
            // ignore
          }
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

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
  const scoreRef = useRef(0);
  const highScoreRef = useRef(highScore);
  const onBurstRef = useRef(onBurst);
  const onLogRef = useRef(onLog);

  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  useEffect(() => {
    highScoreRef.current = highScore;
  }, [highScore]);

  useEffect(() => {
    onBurstRef.current = onBurst;
    onLogRef.current = onLog;
  }, [onBurst, onLog]);

  const spawnTile = (prevIdx) => {
    stepRef.current += 1;
    let next = (stepRef.current * 5 + 3) % GRID_SIZE;
    if (next === prevIdx) next = (next + 3) % GRID_SIZE;
    const golden = stepRef.current % 4 === 0;
    setActiveCell({ idx: next, golden });
  };

  // Rock-solid 1s countdown interval (never reset by score clicks or parent re-renders)
  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setPlaying(false);
          setActiveCell({ idx: -1, golden: false });
          setFinished(true);
          const finalScore = scoreRef.current;
          if (finalScore > highScoreRef.current) {
            setHighScore(finalScore);
            try {
              localStorage.setItem('zakim-vault-highscore', String(finalScore));
            } catch {
              // ignore
            }
            onBurstRef.current?.();
            onLogRef.current?.(`> NEW HIGH SCORE IN COMMIT ARCADE: ${finalScore} PTS!`);
          } else {
            onLogRef.current?.(`> Commit Arcade finished — Score: ${finalScore} PTS.`);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [playing]);

  // Auto-move target every 780ms while playing
  useEffect(() => {
    if (!playing) return;
    const mover = setInterval(() => {
      setActiveCell((prev) => {
        stepRef.current += 1;
        let next = (stepRef.current * 7 + prev.idx + 2) % GRID_SIZE;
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
    setScoreSaved(false);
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

  const handleSaveScore = async (e) => {
    e.preventDefault();
    const cleaned = playerName.trim().slice(0, 14).toUpperCase();
    if (!cleaned || scoreSaved || savingScore) return;

    setSavingScore(true);
    const localEntry = {
      id: `${cleaned}-${score}-${leaderboard.length}`,
      name: cleaned,
      score,
      rank: getRank(score),
    };

    try {
      const res = await fetch('/api/vault-leaderboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: cleaned, score }),
      });

      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.leaderboard)) {
          setLeaderboard(data.leaderboard);
          setLbStatus('global');
        }
      } else {
        throw new Error('fallback');
      }
    } catch {
      const updated = [...leaderboard, localEntry]
        .sort((a, b) => b.score - a.score)
        .slice(0, 6);
      setLeaderboard(updated);
      try {
        localStorage.setItem('zakim-vault-leaderboard', JSON.stringify(updated));
      } catch {
        // ignore
      }
    } finally {
      setSavingScore(false);
      setScoreSaved(true);
      setPlayerName('');
      onBurst?.();
      onLog?.(`> GLOBAL LEADERBOARD UPDATED: ${cleaned} scored ${score} PTS (${localEntry.rank})!`);
    }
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

  const rankLabel = getRank(score);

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
            ? 'Klik kotak hijau (+1) & kotak emas (+3) secepat mungkin dalam 15 detik, lalu simpan namamu ke Leaderboard!'
            : 'Tap glowing green commits (+1) & golden commits (+3) in 15s, then submit your name to the Leaderboard!'}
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

        {/* Controls & Rank */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={startGame}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-[#26262C] bg-[#FFBF46] px-4 py-2 font-mono text-xs font-extrabold text-[#26262C] shadow-[4px_4px_0px_#8ACB88] transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <SparklesIcon className="h-3.5 w-3.5" />
            <span>
              {playing
                ? 'Restart 15s'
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

        {/* Name Input Form to Submit Score to Leaderboard */}
        {finished && score > 0 && !scoreSaved && (
          <form
            onSubmit={handleSaveScore}
            className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-dashed border-[#8ACB88]/70 bg-[#121318] p-3"
          >
            <input
              type="text"
              maxLength={14}
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              placeholder={lang === 'id' ? 'Masukkan namamu...' : 'Enter your name...'}
              className="min-w-[160px] flex-1 rounded-lg border border-[#648381]/60 bg-[#1A1C24] px-3 py-1.5 font-mono text-xs font-bold uppercase text-[#E4FDE1] placeholder-[#648381] outline-none focus:border-[#FFBF46]"
            />
            <button
              type="submit"
              disabled={!playerName.trim() || savingScore}
              className="cursor-pointer rounded-lg bg-[#8ACB88] px-3.5 py-1.5 font-mono text-xs font-extrabold text-[#26262C] transition-colors hover:bg-[#FFBF46] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {savingScore
                ? lang === 'id'
                  ? 'Menyimpan...'
                  : 'Saving...'
                : lang === 'id'
                  ? 'Simpan Skor'
                  : 'Save Score'}
            </button>
          </form>
        )}

        {scoreSaved && (
          <p className="mt-3 font-mono text-xs font-bold text-[#8ACB88]">
            {lang === 'id'
              ? '✓ Skor berhasil masuk Leaderboard!'
              : '✓ Score saved to the Leaderboard!'}
          </p>
        )}
      </section>

      {/* RIGHT: Vault Leaderboard + Compact Secret Stamp Wall */}
      <section className="flex flex-col justify-between gap-5 rounded-2xl border-2 border-[#FFBF46]/60 bg-[#1A1C24]/95 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.45)] lg:col-span-5">
        {/* Leaderboard */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1 rounded-md bg-[#FFBF46] px-2 py-0.5 font-mono text-[10px] font-extrabold tracking-widest text-[#26262C]">
                <AwardIcon className="h-3 w-3" />
                TOP COMMITTERS
              </span>
              <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-xl font-bold text-[#E4FDE1]">
                {lang === 'id' ? 'Leaderboard Vault' : 'Vault Leaderboard'}
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#8ACB88]/40 bg-[#8ACB88]/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#8ACB88]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#8ACB88]" />
              {lbStatus === 'global' ? 'GLOBAL · LIVE' : lbStatus === 'syncing' ? 'SYNCING...' : 'TOP 6'}
            </span>
          </div>

          <ol className="mt-3.5 space-y-2">
            {leaderboard.map((entry, idx) => (
              <li
                key={entry.id}
                className={[
                  'flex items-center justify-between gap-2 rounded-xl border px-3 py-2 font-mono text-xs',
                  idx === 0
                    ? 'border-[#FFBF46]/70 bg-[#FFBF46]/15 text-[#FFBF46]'
                    : 'border-[#648381]/35 bg-[#121318] text-[#E4FDE1]',
                ].join(' ')}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={[
                      'flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[10px] font-extrabold',
                      idx === 0
                        ? 'bg-[#FFBF46] text-[#26262C]'
                        : idx === 1
                          ? 'bg-[#8ACB88] text-[#26262C]'
                          : 'bg-[#648381]/40 text-[#E4FDE1]',
                    ].join(' ')}
                  >
                    #{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-bold">{entry.name}</p>
                    <p className="text-[9px] tracking-wider text-[#A9C0BE]">{entry.rank}</p>
                  </div>
                </div>
                <span className="shrink-0 font-extrabold text-[#8ACB88]">
                  {entry.score} <span className="text-[10px] opacity-70">PTS</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* Compact Stamp Reactions */}
        <div className="border-t border-[#648381]/30 pt-4">
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#648381]">
            {lang === 'id' ? 'Tinggalkan Stempel Reaksi' : 'Leave a Reaction Stamp'}
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {[
              { key: 'fire', icon: '🔥', label: 'Fire' },
              { key: 'genius', icon: '⚡', label: 'Genius' },
              { key: 'hire', icon: '🚀', label: 'Collab' },
              { key: 'respect', icon: '💚', label: 'Respect' },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => handleStamp(item.key, item.label)}
                className={[
                  'flex cursor-pointer items-center justify-between rounded-xl border border-[#648381]/50 bg-[#121318] px-3 py-2 text-left transition-all hover:-translate-y-0.5 hover:border-[#FFBF46]',
                  stampedKey === item.key ? 'scale-95 border-[#FFBF46] bg-[#FFBF46]/20' : '',
                ].join(' ')}
              >
                <span className="flex items-center gap-1.5 text-xs font-bold text-[#E4FDE1]">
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
      </section>
    </div>
  );
}
