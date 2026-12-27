"use client";
import { useState } from "react";
import type { Step } from "@/content/projects";
import { Icon } from "./Icons";

// Follow the same successful path as the text walkthrough. Failures and
// alternative outputs are described in the individual steps.
export function ArchitectureDiagram({ steps, input }: { steps: Step[]; input: string }) {
  const [index, select] = useState(0);
  const active = steps[index];
  return (
    <div className="diagram">
      <div className="map-nodes" role="group" aria-label="Data flow">
        {steps.map((step, i) => (
          <div key={step.title} className={i <= index ? "traced" : undefined}>
            <button aria-pressed={index === i} aria-controls="stage-description" onClick={() => select(i)}>
              <span>{i + 1}</span>
              {step.title}
            </button>
            {i < steps.length - 1 && (
              <svg viewBox="0 0 24 16" aria-hidden="true" fill="none" stroke="currentColor">
                <path d="M0 8h22M16 3l6 5-6 5" strokeWidth="1.6" />
              </svg>
            )}
          </div>
        ))}
      </div>
      <div className="map-detail" aria-live="polite" id="stage-description" aria-atomic="true">
        <small>
          Step {index + 1} of {steps.length}
        </small>
        <h4>{active.component}</h4>
        <p>{active.detail}</p>
        <dl>
          <dt>Input</dt>
          <dd>{index ? steps[index - 1].result : input}</dd>
          <dt>Output</dt>
          <dd>{active.result}</dd>
        </dl>
      </div>
      <div className="map-actions">
        <button disabled={!index} onClick={() => select(index - 1)}>
          <Icon name="arrow" size={16} /> Previous step
        </button>
        <button disabled={index === steps.length - 1} onClick={() => select(index + 1)}>
          Next step <Icon name="arrow" size={16} />
        </button>
      </div>
    </div>
  );
}
