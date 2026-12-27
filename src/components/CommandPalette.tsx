"use client";
import { useEffect, useRef, useState } from "react";
import type { Command } from "@/lib/commands";
import { Icon } from "./Icons";

export function CommandPalette({ commands }: { commands: Command[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [index, setIndex] = useState(0);
  const terms = query.toLowerCase().trim().split(/\s+/);
  const results = commands.filter((c) =>
    terms.every((term) => [c.label, c.group, c.keywords].join(" ").toLowerCase().includes(term)),
  );

  function show() {
    if (document.querySelector("dialog[open]")) return;
    setOpen(true);
    dialog.current?.showModal();
    input.current?.focus();
    if (list.current) list.current.scrollTop = 0;
  }
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else show();
      }
    }
    document.addEventListener("keydown", shortcut);
    const frame = requestAnimationFrame(() => setReady(true));
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", shortcut);
    };
  }, []);
  function move(delta: number) {
    if (!results.length) return;
    const next = (index + delta + results.length) % results.length;
    setIndex(next);
    list.current?.children[next]?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }
  return (
    <>
      <button className="quick" disabled={!ready} onClick={show} aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k">
        <Icon name="search" size={18} />
        <span className="sr-only">Search portfolio</span>
        <kbd>Ctrl K</kbd>
      </button>
      <dialog
        ref={dialog}
        className="palette"
        aria-label="Portfolio search"
        onClose={() => {
          setOpen(false);
          setQuery("");
          setIndex(0);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="search-bar">
          <Icon name="search" />
          <input
            ref={input}
            type="text"
            role="combobox"
            aria-label="Search projects, skills or commands"
            placeholder="Search portfolio"
            autoComplete="off"
            spellCheck={false}
            value={query}
            aria-controls="commands"
            aria-expanded="true"
            aria-autocomplete="list"
            aria-activedescendant={results.length ? "option-" + index : undefined}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
              if (list.current) list.current.scrollTop = 0;
            }}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return;
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                move(e.key === "ArrowDown" ? 1 : -1);
              }
              if (e.key === "Enter") {
                e.preventDefault();
                (list.current?.children[index] as HTMLAnchorElement | undefined)?.click();
              }
            }}
          />
          <button onClick={() => dialog.current?.close()} aria-label="Close search">
            <Icon name="close" />
          </button>
        </div>
        <div ref={list} id="commands" role="listbox" aria-label="Results">
          {open &&
            results.map((c, i) => (
              <a
                key={c.href}
                href={c.href}
                role="option"
                aria-selected={i === index}
                id={"option-" + i}
                tabIndex={-1}
                download={c.download}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => dialog.current?.close()}
              >
                <span>{c.label}</span>
                <small>{c.group}</small>
              </a>
            ))}
        </div>
        {!results.length && <p role="status">No matches. Try Python or AgentLens.</p>}
        <div className="key-hints">
          ↑ ↓ Navigate <span>Enter to select</span> Esc to close
        </div>
      </dialog>
    </>
  );
}
