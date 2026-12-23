import { useRef, useState } from 'react';

export default function InteractivePortrait({ photo, name, tapeLabel, madeByLabel, studioSub }) {
  const containerRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMouseMove = (e) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0 -> 1
    const py = (e.clientY - rect.top) / rect.height; // 0 -> 1

    const ry = (px - 0.5) * 18; // -9deg to +9deg
    const rx = (0.5 - py) * 16; // -8deg to +8deg

    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  const shadowX = 10 - tilt.ry * 0.9;
  const shadowY = 10 + tilt.rx * 0.9;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1000px' }}
      className="group/hero relative mx-auto max-w-sm cursor-pointer select-none lg:mx-0"
    >
      {/* Tilted decorative backing paper with counter-parallax */}
      <div
        aria-hidden="true"
        style={{
          transform: tilt.active
            ? `translate3d(${-tilt.ry * 1.1}px, ${tilt.rx * 1.1}px, 0) rotate(${-4 - tilt.ry * 0.25}deg) scale(1.03)`
            : 'translate3d(0, 0, 0) rotate(-3deg)',
        }}
        className="pointer-events-none absolute -inset-1.5 rounded-2xl border-2 border-dashed border-[#648381]/70 bg-[#8ACB88]/35 transition-transform duration-300 ease-out dark:bg-[#8ACB88]/15"
      />

      {/* Top-left Tilted Washi Tape Badge (pops forward on hover) */}
      <div
        style={{
          transform: tilt.active
            ? `translate3d(${tilt.ry * 0.9}px, ${-tilt.rx * 0.9 - 4}px, 0) rotate(${tilt.ry * 0.4}deg) scale(1.06)`
            : 'translate3d(0, 0, 0) rotate(-3deg)',
        }}
        className="stamp-box pointer-events-none absolute -left-2 -top-3 z-30 border-2 border-[#26262C] bg-[#8ACB88] px-3 py-0.5 font-mono text-[10px] font-extrabold tracking-widest text-[#26262C] transition-transform duration-200 ease-out"
      >
        {tapeLabel}
      </div>

      {/* Main 3D Tilt Photo Card */}
      <div
        style={{
          transform: tilt.active
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale3d(1.03, 1.03, 1.03)`
            : 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
          boxShadow: `${shadowX}px ${shadowY}px 0px #FFBF46`,
          transition: tilt.active
            ? 'transform 80ms linear, box-shadow 80ms linear'
            : 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 500ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="relative z-10 aspect-[3/4] overflow-hidden rounded-2xl border-[3px] border-[#26262C] bg-[#575761] will-change-transform dark:border-[#E4FDE1]"
      >
        <img
          src={photo}
          alt={name}
          style={{
            transform: tilt.active
              ? `scale(1.08) translate3d(${-tilt.ry * 0.45}px, ${tilt.rx * 0.45}px, 0)`
              : 'scale(1)',
            transition: tilt.active
              ? 'transform 100ms linear'
              : 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="h-full w-full object-cover object-center will-change-transform"
        />

        {/* Cursor-following glossy sunlight glare */}
        <div
          aria-hidden="true"
          style={{
            opacity: tilt.active ? 0.38 : 0,
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 248, 220, 0.85), rgba(255, 191, 70, 0.18) 38%, transparent 70%)`,
          }}
          className="pointer-events-none absolute inset-0 mix-blend-overlay transition-opacity duration-300"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#26262C]/80 via-transparent to-transparent" />

        {/* Bottom-left Wordmark (subtle parallax float) */}
        <div
          style={{
            transform: tilt.active
              ? `translate3d(${tilt.ry * 0.4}px, ${-tilt.rx * 0.4}px, 0)`
              : 'translate3d(0, 0, 0)',
          }}
          className="pointer-events-none absolute bottom-4 left-4 text-white transition-transform duration-150 ease-out"
        >
          <p className="font-[family-name:var(--font-display)] text-3xl font-bold leading-none tracking-tight">
            zakim<span className="text-[#FFBF46]">.</span>
          </p>
          <p className="mt-1 font-mono text-[10px] tracking-widest text-[#E4FDE1]/90 uppercase">
            {studioSub}
          </p>
        </div>
      </div>

      {/* Tilted "MADE BY ZAKIM" Stamp (pops & straightens playfully on hover) */}
      <div
        style={{
          transform: tilt.active
            ? `translate3d(${tilt.ry * 1.1}px, ${-tilt.rx * 1.1 + 4}px, 0) rotate(${2 - tilt.ry * 0.3}deg) scale(1.06)`
            : 'translate3d(0, 0, 0) rotate(-3deg)',
        }}
        className="stamp-box pointer-events-none absolute -bottom-3 -right-2 z-30 border-2 border-[#26262C] bg-[#FAFDF9] px-3.5 py-1.5 font-mono text-xs font-bold tracking-widest text-[#26262C] transition-transform duration-200 ease-out dark:border-[#FFBF46] dark:bg-[#24242B] dark:text-[#FFBF46]"
      >
        {madeByLabel}
      </div>
    </div>
  );
}
