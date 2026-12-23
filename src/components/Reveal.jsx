import { useEffect, useRef, useState } from 'react';

const HIDDEN_STYLES = {
  up: 'opacity-0 translate-y-12 scale-[0.96]',
  left: 'opacity-0 -translate-x-12 rotate-[-1.5deg]',
  right: 'opacity-0 translate-x-12 rotate-[1.5deg]',
  pop: 'opacity-0 translate-y-10 scale-[0.9] rotate-[-2deg]',
};

export default function Reveal({
  children,
  variant = 'up',
  delay = 0,
  className = '',
  as: Tag = 'div',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
      className={[
        'transition-[opacity,transform] duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform',
        visible ? 'opacity-100 translate-x-0 translate-y-0 scale-100 rotate-0' : HIDDEN_STYLES[variant] || HIDDEN_STYLES.up,
        className,
      ].join(' ')}
    >
      {children}
    </Tag>
  );
}
