"use client";

import { Children, isValidElement, useRef, useState, useEffect } from "react";
import { Icon } from "@/components/Icons";

export function Filter({ categories, children }: { categories: string[]; children: React.ReactNode }) {
  const [{ selected, query }, setFilter] = useState({ selected: "All", query: "" });
  const search = useRef<HTMLInputElement>(null);
  // Scope the search to this history entry. Back restores it without sending terms to the server.
  useEffect(() => {
    function restore() {
      const saved = history.state?.projectFilter;
      if (saved && typeof saved.query === "string" && typeof saved.selected === "string") setFilter(saved);
    }
    // A command can jump to a card currently excluded by the archive filters.
    let frame = 0;
    function reveal() {
      const id = location.hash.slice(1);
      if (!id || id === "contact" || id === "top" || id === "main") return;
      setFilter({ selected: "All", query: "" });
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const card = document.getElementById(id);
        card?.focus({ preventScroll: true });
        card?.scrollIntoView({ block: "start" });
      });
    }
    restore();
    window.addEventListener("popstate", restore);
    window.addEventListener("hashchange", reveal);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", reveal);
      window.removeEventListener("popstate", restore);
    };
  }, []);
  function filter(selected: string, query: string) {
    const projectFilter = { selected, query };
    setFilter(projectFilter);
    history.replaceState({ ...history.state, projectFilter }, "", location.pathname + location.search);
  }

  const words = query.trim().toLowerCase().split(/\s+/);
  const visible = Children.toArray(children).filter((child) => {
    if (!isValidElement<{ "data-category": string; "data-search": string }>(child)) return false;
    return (
      (selected === "All" || child.props["data-category"] === selected) &&
      words.every((word) => child.props["data-search"].includes(word))
    );
  });

  return (
    <>
      <div className="filters">
        <div role="group" aria-label="Filter projects">
          {["All", ...categories].map((category) => (
            <button
              key={category}
              aria-pressed={selected === category}
              onClick={() => filter(category, query)}
            >
              {category}
            </button>
          ))}
        </div>
        <label>
          <Icon name="search" size={18} />
          <input
            ref={search}
            type="search"
            value={query}
            onChange={(e) => filter(selected, e.target.value)}
            placeholder="Search projects or tools"
            aria-label="Search projects or tools"
          />
        </label>
      </div>
      <p className="sr-only" role="status">
        {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>
      {!visible.length && (
        <div className="empty">
          <h2>No matching projects</h2>
          <button
            className="inline-link"
            onClick={() => {
              filter("All", "");
              search.current?.focus();
            }}
          >
            Clear filters
          </button>
        </div>
      )}
      <div className="archive-grid">{visible}</div>
    </>
  );
}
