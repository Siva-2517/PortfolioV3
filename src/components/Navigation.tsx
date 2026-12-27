"use client";
import { useEffect, useState } from "react";
import { Disclosure } from "./Disclosure";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Icon } from "./Icons";

import type { Command } from "@/lib/commands";
import { CommandPalette } from "./CommandPalette";

export function Navigation({ commands, links }: { commands: Command[]; links: string[] }) {
  const pathname = usePathname();
  const [section, setSection] = useState("home");
  useEffect(() => {
    const header = document.querySelector(".site-header");
    const observer = new IntersectionObserver(([entry]) =>
      header?.classList.toggle("floating", !entry.isIntersecting),
    );
    observer.observe(document.getElementById("scroll-marker")!);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (pathname !== "/") return;
    const sections = document.querySelectorAll("main section[id], #contact");
    const update = () => {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const visible = Array.from(sections).findLast((s) => s.getBoundingClientRect().top <= 145);
      setSection(atEnd ? "contact" : (visible?.id ?? "home"));
    };
    // Re-evaluate only at section boundaries, including jumps from keyboard navigation.
    let observer: IntersectionObserver;
    function observe() {
      observer?.disconnect();
      const bottom = Math.max(0, window.innerHeight - 145);
      observer = new IntersectionObserver(update, { rootMargin: "0px 0px -" + bottom + "px 0px" });
      sections.forEach((section) => observer.observe(section));
    }
    observe();
    const contact = document.getElementById("contact");
    const end = new IntersectionObserver(update, { threshold: 1 });
    if (contact) end.observe(contact);
    window.addEventListener("resize", observe);
    return () => {
      observer.disconnect();
      end.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, [pathname]);
  const current = pathname === "/" ? section : "projects";
  const items = links.map((label) => (
    <a
      key={label}
      href={"/#" + label.toLowerCase()}
      aria-current={current === label.toLowerCase() ? "location" : undefined}
    >
      {label}
    </a>
  ));
  return (
    <>
      <nav className="desktop-nav" aria-label="Main">
        {items}
      </nav>
      <div className="nav-actions flex items-center gap-3">
        <CommandPalette commands={commands} />
        <Link
          className="talk button"
          href="#contact"
          aria-current={current === "contact" ? "location" : undefined}
        >
          Let’s talk <Icon name="out" size={16} />
        </Link>
        <Disclosure className="mobile-nav">
          <summary aria-label="Navigation menu">
            <Icon name="menu" />
            <Icon name="close" />
          </summary>
          <nav aria-label="Mobile">{items}</nav>
        </Disclosure>
      </div>
    </>
  );
}
