import { projects } from "@/content/projects";
import { profile } from "@/content/profile";
import { resumes } from "@/content/resumes";

export const sections = ["Home", "Projects", "About", "Experience", "Skills"];
export type Command = { label: string; group: string; href: string; keywords?: string; download?: boolean };

export const commands: Command[] = [
  ...sections.map((label) => ({ label, group: "Navigation", href: "/#" + label.toLowerCase() })),
  { label: "All projects", group: "Navigation", href: "/projects" },
  { label: "Experiments", group: "Navigation", href: "/#research" },
  { label: "Open source & credentials", group: "Navigation", href: "/#contributions" },
  { label: "Contact", group: "Navigation", href: "#contact" },
  ...projects.map((p) => ({
    label: p.title,
    group: p.study ? "Case study" : "Project",
    keywords: p.stack.join(" "),
    href: p.study ? "/projects/" + p.slug : "/projects#" + p.slug,
  })),
  ...resumes.map((r) => ({
    label: r.role + " résumé",
    group: "Download",
    keywords: "resume pdf",
    href: r.href,
    download: true,
  })),
  { label: "GitHub", group: "Profile", href: profile.github },
  { label: "LinkedIn", group: "Profile", href: profile.linkedin },
  { label: "LeetCode", group: "Profile", href: profile.leetcode },
];
