import Link from "next/link";
import { Icon } from "@/components/Icons";
import { projects, repositoryUrl } from "@/content/projects";
import { Stack } from "@/components/Projects";
import { ProjectArt } from "@/components/ProjectArt";
import { Filter } from "./Filter";

export const metadata = {
  title: "Projects",
  description: "Browse Siva Surya’s AI systems, full-stack applications, and software projects.",
  alternates: process.env.SITE_URL ? { canonical: "/projects" } : undefined,
};

export default function Projects() {
  return (
    <div className="wrap inner">
      <Link className="inline-link back" href="/#projects">
        <Icon name="arrow" /> Back to portfolio
      </Link>
      <h1>All projects</h1>
      <Filter categories={[...new Set(projects.map((project) => project.category))]}>
        {projects.map((project) => (
          <article
            id={project.slug}
            tabIndex={-1}
            className="archive-item"
            aria-labelledby={"title-" + project.slug}
            key={project.slug}
            data-category={project.category}
            data-search={[project.title, project.summary, ...project.stack].join(" ").toLowerCase()}
          >
            <div className="archive-heading">
              <div>
                <span className="category">{project.category}</span>
                <h2 id={"title-" + project.slug}>{project.title}</h2>
              </div>
              <div className="preview">
                <ProjectArt slug={project.slug} />
              </div>
            </div>
            <p>{project.summary}</p>
            <Stack items={project.stack.slice(0, 4)} />
            <div className="archive-actions">
              {project.study && (
                <Link
                  className="inline-link"
                  href={"/projects/" + project.slug}
                  prefetch={false}
                  aria-label={"Case study for " + project.title}
                >
                  Case study <Icon name="arrow" size={16} />
                </Link>
              )}
              {project.demo && (
                <a className="inline-link" href={project.demo} aria-label={"Open app for " + project.title}>
                  Open app <Icon name="out" size={15} />
                </a>
              )}
              <a
                className="inline-link"
                href={repositoryUrl(project)}
                aria-label={project.title + " on GitHub"}
              >
                <Icon name="github" size={17} /> GitHub
              </a>
            </div>
          </article>
        ))}
      </Filter>
    </div>
  );
}
