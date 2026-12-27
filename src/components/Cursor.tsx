"use client";

import { useEffect, useRef } from "react";

export function Cursor() {
  const root = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const media = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let dispose: (() => void) | undefined;
    let version = 0;
    async function update() {
      const token = ++version;
      dispose?.();
      dispose = undefined;
      if (
        !media.matches ||
        (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
      )
        return;
      const { track } = await import("@/lib/cursor");
      if (version === token && root.current) dispose = track(root.current);
    }
    void update();
    media.addEventListener("change", update);
    return () => {
      ++version;
      media.removeEventListener("change", update);
      dispose?.();
    };
  }, []);
  return (
    <svg ref={root} className="pointer-light" width="220" height="220" aria-hidden="true">
      <defs>
        <radialGradient id="trail-ink" gradientUnits="userSpaceOnUse" cx="110" cy="110" r="95">
          <stop stopColor="#8bdeff" />
          <stop offset=".6" stopColor="#9b7bff" stopOpacity=".7" />
          <stop offset="1" stopColor="#9b7bff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="halo-ink">
          <stop stopColor="#c8efff" />
          <stop offset="1" stopColor="#925aff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <polyline fill="none" stroke="url(#trail-ink)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="110" cy="110" r="17" fill="url(#halo-ink)" opacity=".27" />
      <circle cx="110" cy="110" r="2.4" fill="#c8eaff" />
    </svg>
  );
}
