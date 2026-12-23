import { useEffect, useState } from 'react';

export default function Preloader({ t, onDone }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    // Respect reduced motion: finish immediately
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(100);
      setExiting(true);
      const fast = setTimeout(onDone, 150);
      return () => clearTimeout(fast);
    }

    let rafId;
    let startTime = null;
    const minDuration = 950;
    let imageReady = false;

    const img = new Image();
    img.src = '/zakim-image-2-rev.jpeg';
    if (img.complete) {
      imageReady = true;
    } else {
      img.onload = () => {
        imageReady = true;
      };
      img.onerror = () => {
        imageReady = true;
      };
    }

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const raw = Math.min(elapsed / minDuration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - raw, 3);
      const target = imageReady ? Math.round(eased * 100) : Math.min(92, Math.round(eased * 92));
      setProgress(target);

      if (raw < 1 || !imageReady) {
        rafId = requestAnimationFrame(step);
      } else {
        setProgress(100);
        setTimeout(() => {
          setExiting(true);
          setTimeout(onDone, 560);
        }, 140);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [onDone]);

  return (
    <div
      aria-hidden={exiting}
      className={[
        'fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#E4FDE1] bg-graph-paper px-6 dark:bg-[#24242B]',
        'transition-transform duration-600 ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform',
        exiting ? '-translate-y-full' : 'translate-y-0',
      ].join(' ')}
    >
      <div className="w-full max-w-sm">
        {/* Top Stamp */}
        <div className="mb-5 flex items-center justify-between">
          <span className="stamp-box inline-block -rotate-2 border-2 border-[#575761] bg-[#FFBF46] px-3 py-1 font-mono text-[11px] font-bold tracking-widest text-[#26262C]">
            {t.tag}
          </span>
          <span className="font-mono text-xs font-semibold text-[#648381] dark:text-[#8ACB88]">
            {String(progress).padStart(2, '0')}%
          </span>
        </div>

        {/* Big editorial wordmark */}
        <div className="flex items-baseline justify-between">
          <h2 className="font-[family-name:var(--font-display)] text-5xl font-bold tracking-tight text-[#26262C] dark:text-[#E4FDE1]">
            zakim<span className="text-[#FFBF46]">.</span>
          </h2>
          <span className="font-[family-name:var(--font-hand)] text-2xl font-bold text-[#648381] dark:text-[#8ACB88]">
            studio sheet
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full border border-[#575761]/40 bg-white/70 p-0.5 dark:border-[#648381]/50 dark:bg-[#2F2F38]">
          <div
            style={{ width: `${progress}%` }}
            className="h-full rounded-full bg-gradient-to-r from-[#8ACB88] via-[#648381] to-[#FFBF46] transition-[width] duration-75 ease-out"
          />
        </div>

        <p className="mt-3 font-mono text-[11px] text-[#575761] dark:text-[#A9C0BE]">
          {t.sub}
        </p>
      </div>
    </div>
  );
}
