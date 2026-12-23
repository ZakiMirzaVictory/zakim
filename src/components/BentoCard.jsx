export default function BentoCard({
  children,
  className = '',
  delay = 0,
  id,
  noPadding = false,
}) {
  return (
    <section
      id={id}
      style={{ animationDelay: `${delay}ms` }}
      className={[
        'animate-fade-up group relative overflow-hidden rounded-3xl',
        'border border-zinc-200/80 dark:border-white/[0.08]',
        'bg-white/90 dark:bg-[#121216]/90 backdrop-blur-md',
        'shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:shadow-none',
        'transition-all duration-300 ease-out',
        'hover:border-indigo-500/35 dark:hover:border-indigo-400/30',
        'hover:shadow-[0_12px_32px_-12px_rgba(79,70,229,0.16)] dark:hover:shadow-[0_12px_36px_-12px_rgba(99,102,241,0.22)]',
        'hover:-translate-y-0.5',
        noPadding ? '' : 'p-6 sm:p-7',
        className,
      ].join(' ')}
    >
      {children}
    </section>
  );
}
