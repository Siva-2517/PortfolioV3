"use client";

import { useEffect, useRef } from "react";

export function Disclosure({ className, children }: { className: string; children: React.ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function dismiss(event: Event) {
      const disclosure = menu.current;
      const target = event.target;
      if (!disclosure?.open || !(target instanceof Node) || disclosure.contains(target)) return;
      // WebKit focuses the containing <main> between pointerdown and click
      // on a download link. Closing here would remove the link mid-click.
      if (event.type === "focusin" && target.contains(disclosure)) return;
      disclosure.open = false;
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);
  return (
    <details
      ref={menu}
      className={className}
      onClick={(e) => {
        const link = (e.target as Element).closest("a");
        if (!link) return;
        e.currentTarget.open = false;
        if (link.hasAttribute("download")) e.currentTarget.querySelector("summary")?.focus();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      {children}
    </details>
  );
}
