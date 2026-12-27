import Link from "next/link";
import { notFound } from "next/navigation";
import { featured, repositoryUrl } from "@/content/projects";
import { Flow } from "@/components/Flow";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { Stack } from "@/components/Projects";
import { Icon } from "@/components/Icons";
import { ProjectArt } from "@/components/ProjectArt";
import "./study.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return featured.map(({ slug }) => ({ slug }));
}

async function loadProject(params: Props["params"]) {
  const { slug } = await params;
  return featured.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const { title, study, summary, slug } = await loadProject(params);
  return {
    title,
    description: summary,
    openGraph: { title: title + " — " + study.question, description: summary, type: "article" },
    alternates: process.env.SITE_URL ? { canonical: "/projects/" + slug } : undefined,
  };
}

export default async function Study({ params }: Props) {
  const project = await loadProject(params);
  const { study } = project;
  const next = featured[(featured.indexOf(project) + 1) % featured.length];
  return (
    <article className="wrap inner study">
      <Link className="inline-link back" href="/projects">
        <Icon name="arrow" /> All projects
      </Link>
      <div className="case-intro">
        <div>
          <h1>{project.title}</h1>
          <p className="summary">{project.summary}</p>
          <Stack items={project.stack} />
          <div className="study-actions">
            {project.demo && (
              <a className="button primary" href={project.demo}>
                Open app <Icon name="out" size={15} />
              </a>
            )}
            <a className="button" href={repositoryUrl(project)}>
              <Icon name="github" /> GitHub <Icon name="out" size={14} />
            </a>
            {study.resource && (
              <a className="inline-link" href={study.resource.href}>
                {study.resource.label} <Icon name="out" size={15} />
              </a>
            )}
          </div>
        </div>
        <div className="case-illustration">
          <ProjectArt slug={project.slug} />
        </div>
      </div>
      <div className="case-body reading">
        <h2>{study.question}</h2>
        <p>{study.problem}</p>
        <h3>My contribution</h3>
        <p>{study.contribution}</p>
        <div className="map-view">
          <h3>Architecture</h3>
          <ArchitectureDiagram key={project.slug} steps={study.steps} input={study.input} />
        </div>
        <Flow key={project.slug} steps={study.steps} />
        <h3>Design tradeoff</h3>
        <p>{study.tradeoff}</p>
        <h3>Outcome</h3>
        <p>{study.outcome}</p>
        <h3>Limitations</h3>
        <p>{study.limitation}</p>
        <Link className="inline-link next" href={"/projects/" + next.slug}>
          <span>
            Next project <strong>{next.title}</strong>
          </span>
          <Icon name="arrow" size={24} />
        </Link>
      </div>
    </article>
  );
}
