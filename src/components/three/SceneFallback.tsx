"use client";

/**
 * Static composition shown when the 3D scene is unavailable or
 * intentionally skipped (reduced motion, small screens, no WebGL).
 */
export function SceneFallback() {
  return (
    <div
      aria-hidden
      className="relative aspect-[16/9] w-full overflow-hidden border border-line bg-surface"
    >
      <svg viewBox="0 0 640 360" className="absolute inset-0 h-full w-full">
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <g className="text-line">
            {Array.from({ length: 13 }, (_, i) => (
              <line key={`v${i}`} x1={i * 53.3} y1="0" x2={i * 53.3} y2="360" />
            ))}
            {Array.from({ length: 8 }, (_, i) => (
              <line key={`h${i}`} x1="0" y1={i * 51.4} x2="640" y2={i * 51.4} />
            ))}
          </g>
          <g className="text-muted" strokeWidth="1.5">
            <rect x="160" y="120" width="106" height="51" />
            <rect x="266" y="94" width="107" height="77" />
            <rect x="373" y="146" width="107" height="51" />
            <line x1="266" y1="145" x2="160" y2="145" />
            <line x1="373" y1="171" x2="266" y2="171" />
          </g>
          <g className="text-ink" strokeWidth="1.5">
            <rect x="266" y="171" width="107" height="103" fill="var(--color-accent)" stroke="var(--color-ink)" />
          </g>
        </g>
      </svg>
      <p className="absolute bottom-4 left-4 text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
        Modular system architecture
      </p>
    </div>
  );
}
