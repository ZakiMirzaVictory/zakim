import { useEffect, useState } from 'react';
import BentoCard from './components/BentoCard';
import {
  ArrowUpRightIcon,
  AwardIcon,
  CheckIcon,
  ClockIcon,
  CodeIcon,
  CopyIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  MoonIcon,
  SparklesIcon,
  SunIcon,
} from './components/Icons';
import { CONTENT, PROFILE, REPOS, SKILLS } from './data/content';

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
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('zakim-lang') || 'id';
    } catch {
      return 'id';
    }
  });

  const [isDark, setIsDark] = useState(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return true;
  });

  const [copied, setCopied] = useState(false);
  const wibTime = useWibTime();
  const t = CONTENT[lang];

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
    try {
      localStorage.setItem('zakim-lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="relative min-h-screen bg-dot-grid selection:bg-indigo-500 selection:text-white">
      {/* Subtle ambient background gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_65%_50%_at_50%_-10%,rgba(99,102,241,0.16),transparent)] dark:bg-[radial-gradient(ellipse_65%_50%_at_50%_-10%,rgba(99,102,241,0.22),transparent)]"
      />

      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6">
        <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-zinc-200/80 bg-white/80 px-4 py-2.5 backdrop-blur-xl shadow-sm dark:border-white/[0.08] dark:bg-[#121216]/80 dark:shadow-none">
          <a
            href="#top"
            className="flex items-center gap-2 text-base font-extrabold tracking-tight text-zinc-900 dark:text-white"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]" />
            <span>zakim.</span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {[
              { href: '#about', label: t.nav.about },
              { href: '#journey', label: t.nav.journey },
              { href: '#lab', label: t.nav.lab },
              { href: '#connect', label: t.nav.connect },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-xl px-3.5 py-1.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* Bilingual Toggle */}
            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center rounded-xl border border-zinc-200 bg-zinc-100/80 p-0.5 text-xs font-semibold dark:border-white/10 dark:bg-white/[0.05]"
            >
              <button
                type="button"
                onClick={() => setLang('id')}
                className={`cursor-pointer rounded-lg px-2.5 py-1 transition-all ${
                  lang === 'id'
                    ? 'bg-white text-zinc-900 shadow-xs dark:bg-indigo-500 dark:text-white'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`cursor-pointer rounded-lg px-2.5 py-1 transition-all ${
                  lang === 'en'
                    ? 'bg-white text-zinc-900 shadow-xs dark:bg-indigo-500 dark:text-white'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            {/* Dark / Light Toggle */}
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-zinc-200 bg-zinc-100/80 text-zinc-700 transition-all hover:border-indigo-400/50 hover:text-indigo-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-300 dark:hover:text-indigo-400"
            >
              {isDark ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Main Bento Grid */}
      <main id="top" className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {/* ROW 1A: Hero Identity Card */}
          <BentoCard id="about" delay={0} className="flex flex-col justify-between lg:col-span-8">
            <div>
              {/* Live status pill */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {t.hero.status}
              </div>

              {/* Name + Nickname */}
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl dark:text-white">
                  {PROFILE.fullName}
                </h1>
                <span className="rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                  a.k.a. {PROFILE.nickname}
                </span>
              </div>

              <p className="mt-2.5 text-sm font-semibold text-indigo-600 sm:text-base dark:text-indigo-400">
                {t.hero.role}
              </p>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                {t.hero.bio}
              </p>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-indigo-600 active:scale-[0.98] dark:bg-white dark:text-zinc-950 dark:hover:bg-indigo-400 dark:hover:text-zinc-950"
                >
                  {copied ? (
                    <>
                      <CheckIcon className="h-4 w-4 text-emerald-400 dark:text-emerald-700" />
                      <span>{t.hero.copied}</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="h-4 w-4" />
                      <span>{t.hero.copyEmail}</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm font-semibold text-zinc-800 transition-all hover:border-zinc-300 hover:bg-zinc-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:border-white/20 dark:hover:bg-white/[0.08]"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm font-semibold text-zinc-800 transition-all hover:border-zinc-300 hover:bg-zinc-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:border-white/20 dark:hover:bg-white/[0.08]"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={PROFILE.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm font-semibold text-zinc-800 transition-all hover:border-zinc-300 hover:bg-zinc-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:border-white/20 dark:hover:bg-white/[0.08]"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>{PROFILE.socials.instagramHandle}</span>
                </a>
              </div>
            </div>

            {/* Bottom Metadata Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-zinc-200/80 pt-4 font-mono text-xs text-zinc-500 dark:border-white/[0.07] dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPinIcon className="h-3.5 w-3.5 text-indigo-500" />
                {PROFILE.location[lang]}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ClockIcon className="h-3.5 w-3.5 text-indigo-500" />
                {t.hero.localTime}: {wibTime}
              </span>
            </div>
          </BentoCard>

          {/* ROW 1B: 3:4 Portrait Photo Card */}
          <BentoCard
            delay={80}
            noPadding
            className="relative aspect-[3/4] min-h-[340px] lg:col-span-4 lg:aspect-auto lg:h-full"
          >
            <img
              src={PROFILE.photo}
              alt="Zaki Mirza Victory (Zakim)"
              className="h-full w-full object-cover object-[64%_16%] scale-[1.12] transition-transform duration-500 ease-out group-hover:scale-[1.16]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

            {/* Top-right subtle badge */}
            <div className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/35 px-3 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md">
              {t.photoCard.badge}
            </div>

            {/* Bottom glass caption */}
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/15 bg-black/45 px-4 py-3 text-white backdrop-blur-md">
              <div>
                <p className="text-sm font-bold leading-tight">{PROFILE.nickname}</p>
                <p className="text-xs text-zinc-300">{t.photoCard.role}</p>
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 font-mono text-xs font-bold">
                3:4
              </span>
            </div>
          </BentoCard>

          {/* ROW 2A: Featured In Media / SNBP Achievement Card */}
          <BentoCard
            delay={140}
            className="relative flex flex-col justify-between bg-gradient-to-br from-indigo-50/90 via-white to-violet-50/70 dark:from-indigo-950/40 dark:via-[#121216] dark:to-violet-950/30 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                  <AwardIcon className="h-3.5 w-3.5" />
                  {t.spotlight.eyebrow}
                </span>
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {t.spotlight.date}
                </span>
              </div>

              <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
                {t.spotlight.title}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {t.spotlight.summary}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-indigo-500/15 pt-4">
              <span className="truncate font-mono text-xs text-zinc-500 dark:text-zinc-400">
                {t.spotlight.source}
              </span>
              <a
                href={PROFILE.articleUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition-all hover:bg-indigo-500 active:scale-[0.98]"
              >
                <span>{t.spotlight.cta}</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </BentoCard>

          {/* ROW 2B: Education & Organization Journey */}
          <BentoCard id="journey" delay={200} className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              {t.journey.eyebrow}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              {t.journey.title}
            </h2>

            <div className="mt-6 space-y-5">
              {t.journey.items.map((item, idx) => (
                <div
                  key={item.role}
                  className="relative rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4 transition-colors hover:border-indigo-500/30 dark:border-white/[0.06] dark:bg-white/[0.02]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          idx === 0 ? 'bg-indigo-500' : 'bg-violet-400'
                        }`}
                      />
                      <span className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        {item.period}
                      </span>
                    </span>
                    <span className="rounded-lg bg-zinc-200/70 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-700 dark:bg-white/[0.07] dark:text-zinc-300">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-2 text-base font-bold text-zinc-900 dark:text-white">
                    {item.role}
                  </h3>
                  <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {item.org}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </BentoCard>

          {/* ROW 3A: Tech Stack & Currently Learning */}
          <BentoCard delay={260} className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                {t.skills.eyebrow}
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
                {t.skills.title}
              </h2>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                {t.skills.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {SKILLS.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-200/90 bg-zinc-50 px-3 py-1.5 text-sm font-medium text-zinc-800 transition-all hover:-translate-y-0.5 hover:border-indigo-400/50 hover:bg-white dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:bg-white/[0.08]"
                  >
                    <span className={`h-2 w-2 rounded-full ${skill.dot}`} />
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-zinc-200/80 pt-4 dark:border-white/[0.07]">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {t.skills.softSkillLabel}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {t.skills.softSkills.map((soft) => (
                  <span
                    key={soft}
                    className="rounded-lg bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-700 dark:text-indigo-300"
                  >
                    {soft}
                  </span>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* ROW 3B: Code Lab / Building in Public */}
          <BentoCard id="lab" delay={320} className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    <CodeIcon className="h-3.5 w-3.5" />
                    {t.lab.eyebrow}
                  </p>
                  <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
                    {t.lab.title}
                  </h2>
                </div>

                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-indigo-400/50 hover:text-indigo-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:text-indigo-400"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>{t.lab.visitGithub}</span>
                  <ArrowUpRightIcon className="h-3 w-3" />
                </a>
              </div>

              {/* Contribution pill */}
              <div className="mt-3 inline-flex items-center gap-2 rounded-lg bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {t.lab.contributions}
              </div>

              {/* Repo Grid */}
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {REPOS.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group/repo flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4 transition-all hover:border-indigo-500/40 hover:bg-white dark:border-white/[0.06] dark:bg-white/[0.02] dark:hover:border-indigo-400/35 dark:hover:bg-white/[0.05]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-mono text-sm font-bold text-zinc-900 group-hover/repo:text-indigo-600 dark:text-white dark:group-hover/repo:text-indigo-400">
                          {repo.name}
                        </span>
                        <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform group-hover/repo:-translate-y-0.5 group-hover/repo:translate-x-0.5 group-hover/repo:text-indigo-500" />
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {repo.desc[lang]}
                      </p>
                    </div>
                    <div className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                      <span className={`h-2 w-2 rounded-full ${repo.dot}`} />
                      {repo.tag}
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Cooking soon banner */}
            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-dashed border-indigo-500/30 bg-indigo-500/[0.05] px-4 py-3 dark:bg-indigo-500/[0.08]">
              <SparklesIcon className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
              <div>
                <p className="text-xs font-bold text-zinc-900 dark:text-white">
                  {t.lab.cookingTitle}
                </p>
                <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                  {t.lab.cookingDesc}
                </p>
              </div>
            </div>
          </BentoCard>

          {/* ROW 4: Full-Width Connect Bento Card */}
          <BentoCard id="connect" delay={380} className="lg:col-span-12">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {t.connect.eyebrow}
                </p>
                <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
                  {t.connect.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {t.connect.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
                {/* Copy Email Tile */}
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-zinc-200/90 bg-zinc-50/80 p-4 text-left transition-all hover:border-indigo-500/40 hover:bg-white active:scale-[0.99] dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-indigo-400/40 dark:hover:bg-white/[0.06]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                      {copied ? <CheckIcon className="h-5 w-5 text-emerald-500" /> : <MailIcon className="h-5 w-5" />}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                        {copied ? t.connect.copiedLabel : t.connect.copyLabel}
                      </p>
                      <p className="truncate font-mono text-xs font-bold text-zinc-900 dark:text-white">
                        {PROFILE.email}
                      </p>
                    </div>
                  </div>
                  <CopyIcon className="h-4 w-4 shrink-0 text-zinc-400" />
                </button>

                {/* LinkedIn Tile */}
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200/90 bg-zinc-50/80 p-4 transition-all hover:border-indigo-500/40 hover:bg-white dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-indigo-400/40 dark:hover:bg-white/[0.06]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                      <LinkedinIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">LinkedIn</p>
                      <p className="truncate text-sm font-bold text-zinc-900 dark:text-white">
                        {PROFILE.socials.linkedinHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-zinc-400" />
                </a>

                {/* GitHub Tile */}
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200/90 bg-zinc-50/80 p-4 transition-all hover:border-indigo-500/40 hover:bg-white dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-indigo-400/40 dark:hover:bg-white/[0.06]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-500/10 text-zinc-800 dark:text-zinc-200">
                      <GithubIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">GitHub</p>
                      <p className="truncate font-mono text-xs font-bold text-zinc-900 dark:text-white">
                        {PROFILE.socials.githubHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-zinc-400" />
                </a>

                {/* Instagram Tile */}
                <a
                  href={PROFILE.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200/90 bg-zinc-50/80 p-4 transition-all hover:border-indigo-500/40 hover:bg-white dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-indigo-400/40 dark:hover:bg-white/[0.06]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pink-500/10 text-pink-600 dark:text-pink-400">
                      <InstagramIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Instagram</p>
                      <p className="truncate font-mono text-xs font-bold text-zinc-900 dark:text-white">
                        {PROFILE.socials.instagramHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-zinc-400" />
                </a>
              </div>
            </div>
          </BentoCard>
        </div>

        {/* Minimal Footer */}
        <footer className="mt-10 flex flex-col items-center justify-between gap-2 px-2 text-xs text-zinc-500 sm:flex-row dark:text-zinc-500">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName} ({PROFILE.nickname})
          </p>
          <p>{t.footer}</p>
        </footer>
      </main>
    </div>
  );
}
