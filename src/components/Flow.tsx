"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "motion/mini";
import { Icon } from "./Icons";
import type { Step } from "@/content/projects";

export function Flow({ steps }: { steps: Step[] }) {
  const list = useRef<HTMLOListElement>(null);
  const [allOpen, setAllOpen] = useState(false);
  useEffect(() => {
    const root = list.current!;
    const nodes = root.querySelectorAll("details");
    const running = new Map<HTMLDetailsElement, ReturnType<typeof animate>>();
    function toggle(event: Event) {
      const node = event.target;
      if (!(node instanceof HTMLDetailsElement)) return;
      setAllOpen(Array.from(nodes).every((item) => item.open));
      running.get(node)?.cancel();
      running.delete(node);
      const panel = node.querySelector(".step-content");
      if (node.open && panel && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        running.set(
          node,
          animate(
            panel,
            { opacity: [0.7, 1], transform: ["translateY(-3px)", "translateY(0)"] },
            { duration: 0.16 },
          ),
        );
      }
    }
    root.addEventListener("toggle", toggle, true);
    return () => {
      root.removeEventListener("toggle", toggle, true);
      running.forEach((animation) => animation.cancel());
    };
  }, []);
  return (
    <section className="architecture" aria-labelledby="architecture-title">
      <div className="flow-header">
        <h3 id="architecture-title">System walkthrough</h3>
        <button
          aria-controls="architecture-steps"
          className="flow-control"
          onClick={() => {
            list.current?.querySelectorAll("details").forEach((node) => {
              node.open = !allOpen;
            });
            setAllOpen(!allOpen);
          }}
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>
      <ol id="architecture-steps" className="flow" ref={list}>
        {steps.map((step, i) => (
          <li key={step.title}>
            <details open={i === 0}>
              <summary>
                <span aria-hidden="true" className="step">
                  {i + 1}
                </span>
                <span>
                  {step.title}
                  <small>{step.component}</small>
                </span>
                <Icon name="chevron" size={18} />
              </summary>
              <div className="step-content">
                <p>{step.detail}</p>
                <div className="step-result">
                  <Icon name="arrow" size={17} />
                  <span>
                    <span className="sr-only">Output. </span>
                    {step.result}
                  </span>
                </div>
              </div>
            </details>
            {i < steps.length - 1 && (
              <svg
                className="connector"
                aria-hidden="true"
                width="16"
                height="22"
                viewBox="0 0 16 22"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
              >
                <path d="M8 0v20m-5-6 5 6 5-6" />
              </svg>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
