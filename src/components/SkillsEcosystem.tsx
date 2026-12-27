"use client";
import { useEffect, useRef, useState } from "react";
import { skillGroups } from "@/content/profile";
import { Icon } from "./Icons";
import { TechnologyOrbit } from "./TechnologyOrbit";

type Work = { title: string; href: string; stack: string[] };

export function SkillsEcosystem({ work }: { work: Work[] }) {
  const [selected, select] = useState("Python");
  const [enabled, setEnabled] = useState(false);
  const [compact, setCompact] = useState(false);
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = root.current!;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const observer = new IntersectionObserver(([entry]) => {
      element.classList.toggle("in-view", entry.isIntersecting && !saveData);
    });
    observer.observe(element);
    // Unenhanced labels stay readable until the controls are available.
    const mobile = matchMedia("(max-width: 900px)");
    const resize = () => setCompact(mobile.matches);
    mobile.addEventListener("change", resize);
    const frame = requestAnimationFrame(() => {
      resize();
      setEnabled(true);
    });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      mobile.removeEventListener("change", resize);
    };
  }, []);
  const related = work.filter((p) => p.stack.includes(selected));
  const results = (
    <div className="related" aria-live="polite" aria-atomic="true">
      <h3>Projects using {selected}</h3>
      {related.map((project) => (
        <a key={project.title} href={project.href}>
          {project.title}
          <Icon name="arrow" size={16} />
        </a>
      ))}
    </div>
  );
  const chips = (
    <dl className="tech-list">
      {skillGroups.map(([group, ...items]) => (
        <div key={group}>
          <dt>{group}</dt>
          <dd>
            {items.map((name) =>
              enabled && work.some((p) => p.stack.includes(name)) ? (
                <button key={name} aria-pressed={selected === name} onClick={() => select(name)}>
                  {name}
                </button>
              ) : (
                <span key={name}>{name}</span>
              ),
            )}
          </dd>
          {compact && items.includes(selected) && <dd className="mobile-results">{results}</dd>}
        </div>
      ))}
    </dl>
  );
  return (
    <section className="section" id="skills" ref={root}>
      <h2>Skills &amp; tools</h2>
      <p className="filter-hint">Select a highlighted technology to see where I’ve used it.</p>
      <div className="skill-grid">
        <TechnologyOrbit selected={selected} select={select} />
        {chips}
        {!compact && results}
      </div>
    </section>
  );
}
