import Link from "next/link";
import { featured, type Project } from "@/content/projects";
import { ProjectArt } from "./ProjectArt";
import { Icon } from "./Icons";

export function Stack({ items }: { items: Project["stack"] }) {
  return (
    <ul className="stack">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function SelectedProjects() {
  return (
    <section id="projects" className="wrap section projects">
      <div className="section-heading flex items-end justify-between gap-3">
        <h2>Selected projects</h2>
        <Link className="inline-link" href="/projects">
          All projects <Icon name="arrow" />
        </Link>
      </div>
      <div className="bento">
        {featured.map((project) => (
          <Link key={project.slug} href={"/projects/" + project.slug} className="project">
            <div className="project-text">
              <h3>
                {project.title} <Icon name="out" />
              </h3>
              <p>{project.summary}</p>
              <Stack items={project.stack.slice(0, 3)} />
            </div>
            <ProjectArt slug={project.slug} />
          </Link>
        ))}
      </div>
    </section>
  );
}
