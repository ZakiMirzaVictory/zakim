import { useEffect, useRef, useState } from 'react';
import { ArrowUpRightIcon, AwardIcon, GithubIcon, SparklesIcon } from './Icons';

export default function HorizontalShowcase({ lang, t, profile, repos }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const totalCards = repos.length + 1; // 1 Media Spotlight + 4 Repos

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    let currentX = 0;
    let targetX = 0;
    let rafId = null;

    const isDesktop = () => window.innerWidth >= 768;

    const computeTarget = () => {
      if (!isDesktop()) {
        track.style.transform = 'none';
        setProgress(0);
        return;
      }
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const scrolled = Math.min(Math.max(-rect.top, 0), scrollable);
      const ratio = scrolled / scrollable;
      const maxTranslate = Math.max(track.scrollWidth - window.innerWidth + 96, 0);

      targetX = ratio * maxTranslate;
      setProgress(ratio);
    };

    const animate = () => {
      if (isDesktop()) {
        // Silky smooth lerp for 60fps horizontal glide
        currentX += (targetX - currentX) * 0.12;
        if (Math.abs(targetX - currentX) < 0.25) currentX = targetX;
        track.style.transform = `translate3d(${-currentX}px, 0, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    computeTarget();
    window.addEventListener('scroll', computeTarget, { passive: true });
    window.addEventListener('resize', computeTarget, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('scroll', computeTarget);
      window.removeEventListener('resize', computeTarget);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const activeIndex = Math.min(totalCards, Math.max(1, Math.round(progress * (totalCards - 1)) + 1));

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="relative scroll-mt-16 md:h-[290vh] md:scroll-mt-0"
    >
      <div className="flex flex-col justify-center py-16 md:sticky md:top-0 md:h-screen md:overflow-hidden md:py-0">
        {/* Top Editorial Track Header */}
        <div className="mx-auto mb-7 flex w-full max-w-6xl flex-wrap items-end justify-between gap-4 px-5 sm:px-8">
          <div>
            <span className="stamp-box inline-block -rotate-1 border border-[#575761] bg-[#8ACB88] px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-widest text-[#26262C]">
              {t.eyebrow}
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#26262C] sm:text-4xl dark:text-[#E4FDE1]">
              {t.title}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden font-mono text-xs text-[#648381] md:inline dark:text-[#8ACB88]">
              {t.hint}
            </span>
            <span className="font-mono text-xs text-[#648381] md:hidden dark:text-[#8ACB88]">
              {t.mobileHint}
            </span>

            {/* Chapter Counter + Mini Progress Bar (Desktop) */}
            <div className="hidden items-center gap-2.5 rounded-full border border-[#575761]/30 bg-white/80 px-3.5 py-1.5 font-mono text-xs font-bold text-[#26262C] md:flex dark:border-[#648381]/40 dark:bg-[#2F2F38] dark:text-[#E4FDE1]">
              <span>0{activeIndex}</span>
              <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[#648381]/25">
                <div
                  style={{ width: `${Math.max(12, progress * 100)}%` }}
                  className="h-full rounded-full bg-[#FFBF46]"
                />
              </div>
              <span className="text-[#648381]">0{totalCards}</span>
            </div>
          </div>
        </div>

        {/* Horizontal Track */}
        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 will-change-transform md:overflow-visible md:px-12 md:pb-4"
        >
          {/* CARD 01: Featured School Media Newspaper Clipping */}
          <article className="paper-shadow group relative flex w-[85vw] max-w-[430px] shrink-0 snap-center flex-col justify-between rounded-2xl border-2 border-[#575761] bg-[#FAFDF9] p-6 transition-transform duration-300 hover:-translate-y-1.5 md:w-[430px] dark:border-[#648381] dark:bg-[#2D2D36]">
            {/* Tilted Tape Decoration */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 bg-[#FFBF46]/80 shadow-xs"
            />

            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[#575761] bg-[#FFBF46] px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#26262C]">
                  <AwardIcon className="h-3.5 w-3.5" />
                  {t.mediaStamp}
                </span>
                <span className="font-mono text-xs font-bold text-[#648381] dark:text-[#8ACB88]">
                  01 · {t.mediaDate}
                </span>
              </div>

              <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold leading-snug text-[#26262C] dark:text-[#E4FDE1]">
                {t.mediaTitle}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#575761] dark:text-[#C4D3D1]">
                {t.mediaDesc}
              </p>

              {/* Quote Clipping Strip */}
              <div className="mt-4 rounded-xl border border-dashed border-[#648381]/60 bg-[#E4FDE1]/70 p-3 font-mono text-xs text-[#26262C] dark:bg-[#24242B] dark:text-[#E4FDE1]">
                “Zaki Mirza Victory — Teknologi Rekayasa PL, Politeknik Negeri Madiun”
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#648381]/25 pt-4">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#648381] dark:text-[#FFBF46]">
                SNBP · 2025
              </span>
              <a
                href={profile.articleUrl}
                target="_blank"
                rel="noreferrer"
                className="stamp-box inline-flex items-center gap-1.5 rounded-lg border-2 border-[#26262C] bg-[#8ACB88] px-3.5 py-2 text-xs font-bold text-[#26262C] transition-transform hover:-translate-y-0.5 hover:bg-[#FFBF46]"
              >
                <span>{t.mediaCta}</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>

          {/* CARDS 02 - 05: Polaroid / Dossier Repo Cards */}
          {repos.map((repo, idx) => (
            <article
              key={repo.name}
              className={[
                'polaroid-shadow group relative flex w-[82vw] max-w-[360px] shrink-0 snap-center flex-col justify-between rounded-2xl border-2 border-[#575761]/80 bg-white p-5 pb-6 transition-transform duration-300 hover:-translate-y-2 md:w-[360px] dark:border-[#648381] dark:bg-[#2D2D36]',
                idx % 2 === 0 ? 'md:rotate-[-1deg] md:hover:rotate-0' : 'md:rotate-[1deg] md:hover:rotate-0',
              ].join(' ')}
            >
              {/* Colored Visual Header Box (looks like a Polaroid photo frame) */}
              <div>
                <div
                  style={{ backgroundColor: repo.accent }}
                  className="relative flex h-40 flex-col justify-between overflow-hidden rounded-xl border border-[#26262C]/20 p-4 text-[#26262C]"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-[#26262C]/90 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#E4FDE1]">
                      {repo.tag}
                    </span>
                    <span className="font-mono text-xs font-extrabold opacity-75">
                      {repo.id}
                    </span>
                  </div>

                  <div>
                    <p className="font-mono text-xs font-semibold opacity-75">
                      github.com/ZakiMirzaVictory/
                    </p>
                    <h3 className="mt-0.5 truncate font-[family-name:var(--font-display)] text-xl font-bold tracking-tight">
                      {repo.name}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#575761] dark:text-[#C4D3D1]">
                  {repo.desc[lang]}
                </p>
              </div>

              {/* Handwritten Polaroid Caption + CTA */}
              <div className="mt-6 flex items-center justify-between border-t border-[#648381]/20 pt-3">
                <span className="font-[family-name:var(--font-hand)] text-2xl font-bold text-[#26262C] dark:text-[#FFBF46]">
                  {repo.caption}
                </span>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#575761] bg-[#E4FDE1] px-3 py-1.5 font-mono text-xs font-bold text-[#26262C] transition-colors hover:bg-[#FFBF46] dark:border-[#8ACB88] dark:bg-[#24242B] dark:text-[#E4FDE1] dark:hover:bg-[#FFBF46] dark:hover:text-[#26262C]"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>{t.repoCta}</span>
                </a>
              </div>
            </article>
          ))}

          {/* End Spacer Pill */}
          <div className="flex w-[70vw] max-w-[260px] shrink-0 snap-center flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#648381]/60 bg-[#E4FDE1]/50 p-6 text-center md:w-[260px] dark:bg-[#2A2A32]/60">
            <SparklesIcon className="h-7 w-7 text-[#FFBF46]" />
            <p className="mt-3 font-[family-name:var(--font-hand)] text-2xl font-bold text-[#26262C] dark:text-[#E4FDE1]">
              more coming soon...
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#575761] dark:text-[#A9C0BE]">
              {t.cookingNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
