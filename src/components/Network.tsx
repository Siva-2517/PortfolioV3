"use client";
import { useEffect, useRef, useState } from "react";
import type { animate } from "@/lib/network";
import { Icon } from "./Icons";

export function Network() {
  const ref = useRef<HTMLCanvasElement>(null);
  const controller = useRef<ReturnType<typeof animate>>(undefined);
  const pauseRequested = useRef(false);
  const [active, setActive] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(max-width: 760px), (pointer: coarse)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let generation = 0;
    function stop() {
      generation++;
      controller.current?.destroy();
      controller.current = undefined;
      if (ref.current) ref.current.width = 720;
    }
    async function update() {
      stop();
      const request = generation;
      setActive(false);
      if (reduced.matches || connection?.saveData) return;
      try {
        const { animate } = await import("@/lib/network");
        if (request !== generation || !ref.current) return;
        controller.current = animate(ref.current, compact.matches);
        if (pauseRequested.current) controller.current?.pause(true);
        setActive(!!controller.current);
      } catch (error) {
        // The poster is already visible if canvas or the lazy chunk is unavailable.
        if (process.env.NODE_ENV === "development") console.warn("Neural animation unavailable", error);
        stop();
      }
    }
    void update();
    reduced.addEventListener("change", update);
    compact.addEventListener("change", update);
    return () => {
      stop();
      reduced.removeEventListener("change", update);
      compact.removeEventListener("change", update);
    };
  }, []);
  return (
    <div className={"network" + (active ? " live" : "")}>
      <canvas ref={ref} aria-hidden="true" width={720} height={600} />
      {active && (
        <button
          className="pause"
          aria-label={paused ? "Play neural animation" : "Pause neural animation"}
          onClick={() => {
            pauseRequested.current = !paused;
            controller.current?.pause(!paused);
            setPaused(!paused);
          }}
        >
          <Icon name={paused ? "play" : "pause"} size={14} />
        </button>
      )}
    </div>
  );
}
