import { useEffect, useState } from 'react';
import HorizontalShowcase from './components/HorizontalShowcase';
import InteractivePortrait from './components/InteractivePortrait';
import {
  ArrowUpRightIcon,
  CheckIcon,
  ClockIcon,
  CopyIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  MoonIcon,
  SunIcon,
} from './components/Icons';
import Preloader from './components/Preloader';
import Reveal from './components/Reveal';
import SecretRoom from './components/SecretRoom';
import { CONTENT, POLAROID_PHOTOS, PROFILE, REPOS, TOOL_TILES } from './data/content';

// Secret Polaroid click sequence: 01 (Haflah) -> 03 (PKKMB) -> 05 (PNM Stage) -> 02 (Graduation)
const SECRET_COMBO = [1, 3, 5, 2];

function useWibTime() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setTime(`${formatted} WIB`);
      } catch {
        setTime('WIB');
      }
    };
    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, []);

  return time;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [lang, setLang] = useState('en');

  const [isDark, setIsDark] = useState(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  const [copied, setCopied] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [comboProgress, setComboProgress] = useState([]);
  const [secretOpen, setSecretOpen] = useState(false);
  const [lastClickedIdx, setLastClickedIdx] = useState(null);
  const wibTime = useWibTime();
  const t = CONTENT[lang];

  useEffect(() => {
    if (comboProgress.length === 0) return;
    const resetTimer = setTimeout(() => setComboProgress([]), 6000);
    return () => clearTimeout(resetTimer);
  }, [comboProgress]);

  const handlePolaroidClick = (photoNumber) => {
    setLastClickedIdx(photoNumber);
    setTimeout(() => setLastClickedIdx(null), 260);

    const expected = SECRET_COMBO[comboProgress.length];
    if (photoNumber === expected) {
      const next = [...comboProgress, photoNumber];
      if (next.length === SECRET_COMBO.length) {
        setComboProgress([]);
        setSecretOpen(true);
      } else {
        setComboProgress(next);
      }
    } else if (photoNumber === SECRET_COMBO[0]) {
      setComboProgress([photoNumber]);
    } else {
      setComboProgress([]);
    }
  };

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total <= 0) return;
      setScrollPct(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('zakim-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [loading]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleScrollTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#E4FDE1] bg-graph-paper text-[#26262C] selection:bg-[#FFBF46] selection:text-[#26262C] dark:bg-[#24242B] dark:text-[#E4FDE1]">
      {loading && <Preloader t={t.loader} onDone={() => setLoading(false)} />}
      {secretOpen && <SecretRoom lang={lang} onClose={() => setSecretOpen(false)} />}

      {/* Floating Editorial Masthead Top Bar */}
      <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
        <nav className="paper-shadow relative mx-auto flex max-w-6xl items-center justify-between overflow-hidden rounded-2xl border-2 border-[#575761]/50 bg-[#FAFDF9]/90 px-4 py-2.5 backdrop-blur-md dark:border-[#648381]/50 dark:bg-[#2B2B33]/90">
          {/* Left: Brand + Editorial Edition Pill */}
          <div className="flex items-center gap-3">
            <a
              href="/"
              onClick={handleScrollTop}
              className="group/brand flex items-center gap-2 font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[#26262C] dark:text-[#E4FDE1]"
            >
              <img
                src="/favicon.svg"
                alt="Zakim Logo"
                className="h-7 w-7 rounded-lg transition-transform duration-300 group-hover/brand:-rotate-6 group-hover/brand:scale-110"
              />
              <span>
                zakim<span className="text-[#FFBF46]">.</span>
              </span>
            </a>
            <span className="hidden h-4 w-px bg-[#575761]/30 sm:block dark:bg-[#648381]/40" />
            <span className="hidden rounded-md border border-[#575761]/30 bg-[#E4FDE1] px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest text-[#575761] sm:inline-block dark:border-[#648381]/40 dark:bg-[#24242B] dark:text-[#8ACB88]">
              {t.nav.edition}
            </span>
          </div>

          {/* Center: Numbered Editorial Navigation */}
          <div className="hidden items-center gap-1 rounded-xl border border-[#575761]/20 bg-[#E4FDE1]/60 p-1 md:flex dark:border-[#648381]/30 dark:bg-[#24242B]/80">
            <a
              href="/"
              onClick={handleScrollTop}
              className="flex items-center gap-1.5 rounded-lg px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#575761] transition-all hover:bg-[#FFBF46] hover:text-[#26262C] dark:text-[#C4D3D1] dark:hover:bg-[#FFBF46] dark:hover:text-[#26262C]"
            >
              <span className="text-[10px] opacity-60">01</span>
              <span>{t.nav.sheet}</span>
            </a>
            {[
              { href: '#showcase', num: '02', label: t.nav.showcase },
              { href: '#connect', num: '03', label: t.nav.connect },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center gap-1.5 rounded-lg px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#575761] transition-all hover:bg-[#FFBF46] hover:text-[#26262C] dark:text-[#C4D3D1] dark:hover:bg-[#FFBF46] dark:hover:text-[#26262C]"
              >
                <span className="text-[10px] opacity-60">{item.num}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          {/* Right: Live Status + WIB Clock + Lang + Theme */}
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1.5 rounded-lg border border-[#575761]/25 bg-[#8ACB88]/25 px-2.5 py-1 font-mono text-[10px] font-bold text-[#26262C] lg:flex dark:border-[#8ACB88]/30 dark:bg-[#8ACB88]/15 dark:text-[#8ACB88]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#26262C] dark:bg-[#8ACB88]" />
              <span>{wibTime || t.nav.live}</span>
            </div>

            {/* Bilingual Toggle */}
            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center rounded-lg border border-[#575761]/40 bg-[#E4FDE1]/80 p-0.5 font-mono text-[11px] font-bold dark:border-[#648381]/50 dark:bg-[#24242B]"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`cursor-pointer rounded-md px-2 py-0.5 transition-all ${
                  lang === 'en'
                    ? 'bg-[#26262C] text-[#E4FDE1] dark:bg-[#FFBF46] dark:text-[#26262C]'
                    : 'text-[#575761] hover:text-[#26262C] dark:text-[#A9C0BE]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('id')}
                className={`cursor-pointer rounded-md px-2 py-0.5 transition-all ${
                  lang === 'id'
                    ? 'bg-[#26262C] text-[#E4FDE1] dark:bg-[#FFBF46] dark:text-[#26262C]'
                    : 'text-[#575761] hover:text-[#26262C] dark:text-[#A9C0BE]'
                }`}
              >
                ID
              </button>
            </div>

            {/* Dark / Light Toggle */}
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#575761]/40 bg-[#E4FDE1]/80 text-[#26262C] transition-colors hover:bg-[#FFBF46] dark:border-[#648381]/50 dark:bg-[#24242B] dark:text-[#FFBF46] dark:hover:bg-[#FFBF46] dark:hover:text-[#26262C]"
            >
              {isDark ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
            </button>
          </div>

          {/* Live Scroll Progress Bar along bottom edge */}
          <div
            aria-hidden="true"
            style={{ width: `${scrollPct}%` }}
            className="pointer-events-none absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-[#8ACB88] via-[#648381] to-[#FFBF46] transition-[width] duration-75"
          />
        </nav>
      </header>

      {/* SECTION 1: EDITORIAL STUDIO SHEET (Inspired by Kevin Luna Reference) */}
      <main id="profile" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-12 pt-8 sm:px-8 sm:pt-12">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN: Layered Editorial Portrait + Energetic Studio Vitals */}
          <Reveal variant="left" className="relative lg:col-span-4">
            <InteractivePortrait
              photo={PROFILE.photo}
              name="Zaki Mirza Victory (Zakim)"
              tapeLabel={t.leftVitals.tape}
              madeByLabel={t.hero.madeBy}
              studioSub={t.hero.studioSub}
            />

            {/* Energetic Editorial Vitals & Focus Ticket below photo */}
            <div className="mx-auto mt-8 max-w-sm space-y-3 lg:mx-0">
              <div className="grid grid-cols-2 gap-3">
                {/* Stat 1: GitHub Activity + Mini Green Squares */}
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="paper-shadow group flex flex-col justify-between rounded-xl border-2 border-[#575761]/50 bg-[#FAFDF9] p-3 transition-transform hover:-translate-y-0.5 hover:border-[#26262C] dark:border-[#648381]/50 dark:bg-[#2D2D36] dark:hover:border-[#8ACB88]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#26262C] dark:text-[#E4FDE1]">
                      103+
                    </span>
                    {/* Mini green contribution squares */}
                    <div className="grid grid-cols-3 gap-0.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-[2px] bg-[#8ACB88]/40" />
                      <span className="h-2 w-2 rounded-[2px] bg-[#8ACB88]" />
                      <span className="h-2 w-2 rounded-[2px] bg-[#648381]" />
                      <span className="h-2 w-2 rounded-[2px] bg-[#8ACB88]" />
                      <span className="h-2 w-2 rounded-[2px] bg-[#FFBF46]" />
                      <span className="h-2 w-2 rounded-[2px] bg-[#8ACB88]" />
                    </div>
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#648381] dark:text-[#8ACB88]">
                    {t.leftVitals.commitsLabel}
                  </p>
                </a>

                {/* Stat 2: SNBP Featured Badge */}
                <a
                  href="#showcase"
                  className="paper-shadow group flex flex-col justify-between rounded-xl border-2 border-[#26262C] bg-[#FFBF46] p-3 text-[#26262C] transition-transform hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-display)] text-xl font-extrabold">
                      {t.leftVitals.mediaValue}
                    </span>
                    <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] font-extrabold uppercase tracking-wider opacity-80">
                    {t.leftVitals.mediaLabel}
                  </p>
                </a>
              </div>

              {/* Currently Focused Ticket */}
              <div className="paper-shadow flex items-center justify-between gap-3 rounded-xl border-2 border-dashed border-[#648381]/60 bg-[#FAFDF9]/90 px-3.5 py-2.5 dark:bg-[#2D2D36]/90">
                <div className="min-w-0">
                  <p className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#648381] dark:text-[#8ACB88]">
                    {t.leftVitals.nowTag}
                  </p>
                  <p className="truncate text-xs font-extrabold text-[#26262C] dark:text-[#E4FDE1]">
                    {t.leftVitals.nowTitle}
                  </p>
                </div>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#26262C] font-mono text-[10px] font-bold text-[#FFBF46] dark:bg-[#FFBF46] dark:text-[#26262C]">
                  ⚡
                </span>
              </div>
            </div>
          </Reveal>

          {/* RIGHT COLUMN: Magazine Headline + 3-Column Editorial Info */}
          <div className="lg:col-span-8">
            {/* Headline Row + Postage Stamps */}
            <Reveal variant="up" className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#575761]/25 pb-5 dark:border-[#648381]/35">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#575761]/35 bg-[#8ACB88]/35 px-3 py-0.5 font-mono text-[11px] font-bold text-[#26262C] dark:border-[#8ACB88]/40 dark:bg-[#8ACB88]/15 dark:text-[#8ACB88]">
                  <span className="h-2 w-2 rounded-full bg-[#26262C] animate-pulse dark:bg-[#8ACB88]" />
                  {t.hero.status}
                </div>

                <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[#26262C] sm:text-6xl dark:text-[#E4FDE1]">
                  {t.hero.greeting}{' '}
                  <span className="relative inline-block px-1.5 text-[#26262C] dark:text-[#FFBF46]">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-1 -z-10 h-4 -rotate-1 rounded-sm bg-[#FFBF46] dark:hidden"
                    />
                    {PROFILE.nickname}
                  </span>
                </h1>
              </div>

              {/* Tilted Double Location Postage Stamp (like NEW YORK / COLOMBIA) */}
              <div className="flex flex-col items-end font-mono text-[10px] font-bold tracking-widest text-[#575761] dark:text-[#8ACB88]">
                <span className="rotate-[-3deg] border border-[#575761] bg-[#FAFDF9] px-2.5 py-0.5 dark:border-[#648381] dark:bg-[#2E2E36]">
                  {PROFILE.location.city}
                </span>
                <span className="-mt-0.5 rotate-[2deg] border border-[#575761] bg-[#FFBF46] px-2.5 py-0.5 text-[#26262C]">
                  {PROFILE.location.region}
                </span>
              </div>
            </Reveal>

            {/* 3-Column Editorial Grid (Bio | Experience | Studies + Focus + Tools) */}
            <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-12">
              {/* COL 1: Personal Bio + Quick Actions */}
              <Reveal variant="up" delay={90} className="space-y-4 md:col-span-5">
                <p className="text-sm leading-relaxed text-[#575761] dark:text-[#C8D8D6]">
                  <strong className="font-bold text-[#26262C] dark:text-[#E4FDE1]">
                    {t.hero.bio1Lead}
                  </strong>
                  {t.hero.bio1Rest}
                </p>

                <p className="text-sm leading-relaxed text-[#575761] dark:text-[#C8D8D6]">
                  <strong className="font-bold text-[#26262C] dark:text-[#E4FDE1]">
                    {t.hero.bio2Lead}
                  </strong>
                  {t.hero.bio2Rest}
                </p>

                {/* Quick Interactive Stamps */}
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="stamp-box inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-2 border-[#26262C] bg-[#FFBF46] px-3 py-1.5 font-mono text-xs font-bold text-[#26262C] transition-transform hover:-translate-y-0.5 active:translate-y-0"
                  >
                    {copied ? <CheckIcon className="h-3.5 w-3.5" /> : <CopyIcon className="h-3.5 w-3.5" />}
                    <span>{copied ? t.hero.copied : t.hero.copyEmail}</span>
                  </button>

                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[#575761] bg-[#FAFDF9] text-[#26262C] transition-all hover:-translate-y-0.5 hover:bg-[#8ACB88] dark:border-[#648381] dark:bg-[#2D2D36] dark:text-[#E4FDE1] dark:hover:bg-[#8ACB88] dark:hover:text-[#26262C]"
                  >
                    <GithubIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[#575761] bg-[#FAFDF9] text-[#26262C] transition-all hover:-translate-y-0.5 hover:bg-[#8ACB88] dark:border-[#648381] dark:bg-[#2D2D36] dark:text-[#E4FDE1] dark:hover:bg-[#8ACB88] dark:hover:text-[#26262C]"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[#575761] bg-[#FAFDF9] text-[#26262C] transition-all hover:-translate-y-0.5 hover:bg-[#8ACB88] dark:border-[#648381] dark:bg-[#2D2D36] dark:text-[#E4FDE1] dark:hover:bg-[#8ACB88] dark:hover:text-[#26262C]"
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>

              {/* COL 2: Experience (Editorial Year Badges) */}
              <Reveal variant="up" delay={180} className="md:col-span-4">
                <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#26262C] dark:text-[#E4FDE1]">
                  {t.experience.heading}
                </h2>
                <div className="mt-3 space-y-4">
                  {t.experience.items.map((item) => (
                    <div key={item.title} className="flex items-start gap-2.5">
                      <div
                        className={[
                          'mt-0.5 flex w-10 shrink-0 flex-col items-center rounded-md px-1 py-0.5 font-mono text-[10px] font-extrabold leading-tight',
                          item.highlight
                            ? 'bg-[#FFBF46] text-[#26262C]'
                            : 'bg-[#648381]/20 text-[#648381] dark:bg-[#648381]/35 dark:text-[#8ACB88]',
                        ].join(' ')}
                      >
                        <span>{item.yearTop}</span>
                        <span>{item.yearBottom}</span>
                      </div>
                      <div>
                        <h3 className="text-xs font-extrabold leading-snug text-[#26262C] dark:text-[#E4FDE1]">
                          {item.title}
                        </h3>
                        <p className="text-[11px] font-semibold text-[#648381] dark:text-[#8ACB88]">
                          {item.sub}
                        </p>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#575761] dark:text-[#B4C8C6]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>

              {/* COL 3: Education + Focus + App-Style Tools Grid */}
              <Reveal variant="up" delay={260} className="space-y-5 md:col-span-3">
                {/* Studies */}
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#26262C] dark:text-[#E4FDE1]">
                      {t.studies.heading}
                    </h2>
                    <span className="font-mono text-[10px] font-bold text-[#648381] dark:text-[#FFBF46]">
                      {t.studies.langBadge}
                    </span>
                  </div>
                  <div className="mt-2 flex items-start gap-2">
                    <div className="mt-0.5 flex w-9 shrink-0 flex-col items-center rounded-md bg-[#8ACB88]/40 px-1 py-0.5 font-mono text-[9px] font-extrabold leading-tight text-[#26262C] dark:bg-[#8ACB88]/25 dark:text-[#8ACB88]">
                      <span>{t.studies.yearTop}</span>
                      <span>{t.studies.yearBottom}</span>
                    </div>
                    <div>
                      <p className="text-xs font-extrabold leading-tight text-[#26262C] dark:text-[#E4FDE1]">
                        {t.studies.major}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#575761] dark:text-[#B4C8C6]">
                        {t.studies.school}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Focus */}
                <div>
                  <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#26262C] dark:text-[#E4FDE1]">
                    {t.focus.heading}
                  </h2>
                  <ul className="mt-1.5 space-y-1 text-xs font-medium text-[#575761] dark:text-[#C8D8D6]">
                    {t.focus.items.map((focus) => (
                      <li key={focus} className="flex items-center gap-1.5">
                        <span className="font-mono text-[#648381] dark:text-[#FFBF46]">→</span>
                        <span>{focus}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Compact Square Tools Grid (like Ai/Ps/Ae/Figma in reference) */}
                <div>
                  <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#26262C] dark:text-[#E4FDE1]">
                    {t.tools.heading}
                  </h2>
                  <div className="mt-2 grid grid-cols-4 gap-1.5">
                    {TOOL_TILES.map((tool) => (
                      <div
                        key={tool.name}
                        title={tool.name}
                        className={[
                          'flex aspect-square items-center justify-center rounded-lg border border-[#26262C]/25 font-mono text-xs font-extrabold transition-transform hover:-translate-y-0.5 hover:scale-105',
                          tool.bg,
                          tool.text,
                        ].join(' ')}
                      >
                        {tool.code}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        {/* FULL-WIDTH 5-PHOTO POLAROID STRIP (Zero empty gaps, sharp editorial captions, secret Easter Egg combo!) */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {POLAROID_PHOTOS.map((photo, idx) => {
            const photoNumber = idx + 1;
            const isMatched = comboProgress.includes(photoNumber);
            const isJustClicked = lastClickedIdx === photoNumber;
            return (
              <Reveal
                key={photo.src}
                variant="pop"
                delay={idx * 90}
                className={idx === 4 ? 'col-span-2 mx-auto w-full max-w-[240px] sm:col-span-1 sm:max-w-none' : ''}
              >
                <figure
                  role="button"
                  tabIndex={0}
                  onClick={() => handlePolaroidClick(photoNumber)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handlePolaroidClick(photoNumber);
                    }
                  }}
                  className={[
                    'polaroid-shadow relative cursor-pointer select-none rounded-sm bg-[#FAFDF9] p-2 pb-3.5 transition-all duration-300 ease-out hover:z-20 hover:scale-105 active:scale-95 dark:bg-[#F3F6F1]',
                    isMatched ? 'ring-2 ring-[#FFBF46]' : '',
                    isJustClicked ? 'scale-95' : '',
                    photo.tilt,
                  ].join(' ')}
                >
                  <div className="aspect-[4/4.3] w-full overflow-hidden bg-[#575761]/20">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className={`h-full w-full object-cover ${photo.objectPosition}`}
                    />
                  </div>
                  <figcaption className="mt-2.5 text-center font-mono text-[10px] font-bold uppercase tracking-widest text-[#26262C]">
                    {photo.caption}
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </main>

      {/* SECTION 2: HORIZONTAL SCROLL MOMENT (Vertical Scroll -> Sideways Glide!) */}
      <HorizontalShowcase
        lang={lang}
        t={t.horizontal}
        profile={PROFILE}
        repos={REPOS}
      />

      {/* SECTION 3: EDITORIAL POSTCARD CONNECT SECTION (Back to Vertical!) */}
      <section id="connect" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-16 pt-12 sm:px-8 sm:pt-20">
        <Reveal variant="up">
          <div className="paper-shadow relative overflow-hidden rounded-3xl border-2 border-[#575761] bg-[#FAFDF9] p-7 sm:p-10 dark:border-[#648381] dark:bg-[#2D2D36]">
            {/* Decorative Sunflower Corner Accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#FFBF46]/30 blur-2xl"
            />

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="stamp-box inline-block -rotate-1 border border-[#575761] bg-[#FFBF46] px-3 py-0.5 font-mono text-[11px] font-bold tracking-widest text-[#26262C]">
                  {t.connect.eyebrow}
                </span>
                <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold leading-tight tracking-tight text-[#26262C] sm:text-4xl dark:text-[#E4FDE1]">
                  {t.connect.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#575761] dark:text-[#C4D3D1]">
                  {t.connect.subtitle}
                </p>

                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#648381]/35 bg-[#E4FDE1] px-3.5 py-1 font-mono text-xs font-semibold text-[#26262C] dark:bg-[#24242B] dark:text-[#8ACB88]">
                  <ClockIcon className="h-3.5 w-3.5 text-[#648381] dark:text-[#FFBF46]" />
                  <span>
                    {t.connect.localTime}: {wibTime}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-6">
                {/* Copy Email Stamp Card */}
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 border-[#575761]/45 bg-[#E4FDE1]/70 p-4 text-left transition-all hover:-translate-y-0.5 hover:border-[#26262C] hover:bg-[#FFBF46]/40 dark:border-[#648381]/50 dark:bg-[#24242B] dark:hover:border-[#FFBF46]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFBF46] text-[#26262C]">
                      {copied ? <CheckIcon className="h-5 w-5" /> : <MailIcon className="h-5 w-5" />}
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#648381] dark:text-[#8ACB88]">
                        {copied ? t.connect.copiedLabel : t.connect.copyLabel}
                      </p>
                      <p className="truncate font-mono text-xs font-bold text-[#26262C] dark:text-[#E4FDE1]">
                        {PROFILE.email}
                      </p>
                    </div>
                  </div>
                  <CopyIcon className="h-4 w-4 shrink-0 text-[#575761] dark:text-[#8ACB88]" />
                </button>

                {/* LinkedIn */}
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border-2 border-[#575761]/45 bg-[#E4FDE1]/70 p-4 transition-all hover:-translate-y-0.5 hover:border-[#26262C] hover:bg-[#8ACB88]/40 dark:border-[#648381]/50 dark:bg-[#24242B] dark:hover:border-[#8ACB88]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#648381] text-[#E4FDE1]">
                      <LinkedinIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#648381] dark:text-[#8ACB88]">
                        LinkedIn
                      </p>
                      <p className="truncate text-sm font-bold text-[#26262C] dark:text-[#E4FDE1]">
                        {PROFILE.socials.linkedinHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[#575761] dark:text-[#8ACB88]" />
                </a>

                {/* GitHub */}
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border-2 border-[#575761]/45 bg-[#E4FDE1]/70 p-4 transition-all hover:-translate-y-0.5 hover:border-[#26262C] hover:bg-[#8ACB88]/40 dark:border-[#648381]/50 dark:bg-[#24242B] dark:hover:border-[#8ACB88]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#575761] text-[#E4FDE1]">
                      <GithubIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#648381] dark:text-[#8ACB88]">
                        GitHub
                      </p>
                      <p className="truncate font-mono text-xs font-bold text-[#26262C] dark:text-[#E4FDE1]">
                        {PROFILE.socials.githubHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[#575761] dark:text-[#8ACB88]" />
                </a>

                {/* Instagram */}
                <a
                  href={PROFILE.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border-2 border-[#575761]/45 bg-[#E4FDE1]/70 p-4 transition-all hover:-translate-y-0.5 hover:border-[#26262C] hover:bg-[#8ACB88]/40 dark:border-[#648381]/50 dark:bg-[#24242B] dark:hover:border-[#8ACB88]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8ACB88] text-[#26262C]">
                      <InstagramIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#648381] dark:text-[#8ACB88]">
                        Instagram
                      </p>
                      <p className="truncate font-mono text-xs font-bold text-[#26262C] dark:text-[#E4FDE1]">
                        {PROFILE.socials.instagramHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[#575761] dark:text-[#8ACB88]" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Minimal Editorial Footer */}
        <footer className="mt-10 flex flex-col items-center justify-between gap-2 px-1 font-mono text-xs text-[#575761] sm:flex-row dark:text-[#A9C0BE]">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName} ({PROFILE.nickname})
          </p>
          <p>{t.footer}</p>
        </footer>
      </section>
    </div>
  );
}
