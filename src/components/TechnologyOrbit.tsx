import { useState } from "react";
import { Icon } from "./Icons";

const marks = {
  React: (
    <g stroke="#64dcff" fill="none" strokeWidth="1.6">
      {[0, 60, 120].map((a) => (
        <ellipse key={a} transform={"rotate(" + a + " 16 16)"} cx="16" cy="16" rx="15" ry="5" />
      ))}
      <circle cx="16" cy="16" r="2.3" fill="#64dcff" />
    </g>
  ),
  Python: (
    <g>
      <path fill="#65afff" d="M8 14V8Q8 3 16 3t8 5v5q0 3-4 3h-8q-5 0-5 6v2Q2 24 2 17t5-7h9V9H8Z" />
      <path fill="#ffda66" d="M24 18v6q0 5-8 5t-8-5v-4q0-3 4-3h8q5 0 5-6V8q5 0 5 7t-5 7h-9v1h8Z" />
      <circle cx="12" cy="6.5" r="1.3" />
      <circle cx="20" cy="25.5" r="1.3" />
    </g>
  ),
  MongoDB: <path fill="#68d38a" d="M16 1Q1 18 15 28v3h2v-3Q31 18 16 1M16 8l1 19h-2Z" />,
  FastAPI: (
    <>
      <circle cx="16" cy="16" r="14" fill="#078577" />
      <path fill="#fff" d="M20 5 7 18h8l-3 9 13-14h-8Z" />
    </>
  ),
  Redis: (
    <g>
      {[9, 4.5, 0].map((y) => (
        <path
          key={y}
          transform={"translate(0 " + y + ")"}
          fill="#ff6858"
          stroke="#832d41"
          d="M2 9 16 3 30 9v4l-14 6L2 13Z"
        />
      ))}
      <path fill="white" d="m12 9 4-2 4 2-4 2Z" />
    </g>
  ),
  "Node.js": (
    <>
      <path fill="none" stroke="#8fce76" strokeWidth="2" d="M16 1 29 8v16l-13 7L3 24V8Z" />
      <text x="16" y="21" textAnchor="middle" fill="#8fce76" fontSize="14" fontWeight="700">
        JS
      </text>
    </>
  ),
  // https://github.com/langchain-ai/docs/blob/main/src/images/brand/langgraph-icon.png
  LangGraph: <image href="/langgraph-icon.png" width="32" height="32" />,
  PostgreSQL: (
    <g stroke="#73b9ff" strokeWidth="2" fill="#182b47">
      <path d="M5 8v16c0 7 22 7 22 0V8Z" />
      <ellipse cx="16" cy="8" rx="11" ry="5" />
      <path d="M5 16c0 7 22 7 22 0" />
    </g>
  ),
};
const rings = [
  ["Python", "FastAPI", "LangGraph"],
  ["React", "Redis", "MongoDB", "Node.js", "PostgreSQL"],
] as const;

// Server and browser trig functions can differ in the last decimal places.
function orbitPercent(value: number) {
  return Number(value.toFixed(4)) + "%";
}

export function TechnologyOrbit({ selected, select }: { selected: string; select: (name: string) => void }) {
  const [paused, pause] = useState(false);
  return (
    <div className="orbit-view" data-paused={paused}>
      <div className="orbit-core">
        <Icon name="trace" size={34} />
        <span>AI systems</span>
      </div>
      {rings.map((ring, i) => (
        <div key={i} className={"orbit orbit-" + i}>
          {ring.map((name, j) => {
            const angle = (2 * Math.PI * (j + 0.23)) / ring.length;
            return (
              <button
                key={name}
                className="orbit-node"
                aria-label={"Show projects using " + name}
                title={name}
                aria-pressed={selected === name}
                onClick={() => select(name)}
                style={{
                  left: orbitPercent(50 + 50 * Math.sin(angle)),
                  top: orbitPercent(50 - 50 * Math.cos(angle)),
                }}
              >
                <svg aria-hidden="true" width="28" height="28" viewBox="0 0 32 32">
                  {marks[name]}
                </svg>
              </button>
            );
          })}
        </div>
      ))}
      <button
        className="orbit-toggle"
        aria-label={paused ? "Play skill orbit" : "Pause skill orbit"}
        onClick={() => pause(!paused)}
      >
        <Icon name={paused ? "play" : "pause"} size={16} />
      </button>
    </div>
  );
}
