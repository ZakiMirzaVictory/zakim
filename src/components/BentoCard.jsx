import { useEffect, useRef, useState } from 'react';

export default function BentoCard({
  children,
  className = '',
  delay = 0,
  id,
  noPadding = false,
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [settled, setSettled] = useState(isVisible);

  useEffect(() => {
    if (isVisible) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      setSettled(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible || settled) return;
    const timer = setTimeout(() => setSettled(true), delay + 720);
    return () => clearTimeout(timer);
  }, [isVisible, settled, delay]);

  return (
    <section
      ref={ref}
      id={id}
      style={{
        transitionDelay: isVisible && !settled ? `${delay}ms` : '0ms',
      }}
      className={[
        'group relative overflow-hidden rounded-3xl',
        'border border-zinc-200/80 dark:border-white/[0.08]',
        'bg-white/90 dark:bg-[#121216]/90 backdrop-blur-md',
        'shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:shadow-none',
        settled
          ? 'transition-all duration-300 ease-out'
          : 'transition-[opacity,transform,border-color,box-shadow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform',
        isVisible
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 translate-y-8 scale-[0.985]',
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
