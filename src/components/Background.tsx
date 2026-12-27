import { credentials, experience, profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { Icon } from "./Icons";
import Link from "next/link";
import { SkillsEcosystem } from "./SkillsEcosystem";

function About() {
  const { education } = profile;
  return (
    <section className="section split about" id="about">
      <div>
        <h2>About me</h2>
        <ul className="specialties">
          {["Agentic AI", "Backend systems", "Full-stack development"].map((label) => (
            <li key={label}>{label}</li>
          ))}
        </ul>
      </div>
      <div className="reading">
        <p>
          I’m Siva, an information technology student interested in what happens between a user’s request and
          an AI system’s response.
        </p>
        <p>
          I work on the services behind those interactions, from retrieving context and coordinating tools to
          tracing a failed run. I also build the interfaces that help people see what happened.
        </p>
        <div className="education">
          <div className="education-meta">
            <Icon name="education" size={24} /> Education <small>{education.period}</small>
          </div>
          <h3>{education.degree}</h3>
          <p>
            {education.institution}, {education.city}
          </p>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section split" id="experience">
      <h2>
        Experience <br />
        &amp; training
      </h2>
      <div className="timeline">
        {experience.map((item) => (
          <article key={item.role}>
            <small>{item.period}</small>
            <h3>{item.role}</h3>
            <span>{item.organization}</span>
            <p>{item.description}</p>
            <ul className="stack">
              {item.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
            <a href={item.href} className="inline-link">
              {item.project}
              <Icon name="arrow" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experiments() {
  return (
    <section className="section" id="research">
      <h2>AI experiments</h2>
      <div className="investigations reading">
        <article>
          <Icon name="trace" size={32} />
          <h3>Does the trace support the diagnosis?</h3>
          <p>
            In AgentLens, I check the events cited in an AI-generated investigation against the stored trace.
            Finding the event confirms it exists. The open question is whether it supports the proposed
            explanation.
          </p>
          <Link className="inline-link" href="/projects/agentlens">
            Explore AgentLens <Icon name="arrow" />
          </Link>
        </article>
        <article>
          <Icon name="branch" size={32} />
          <h3>When should a support agent escalate?</h3>
          <p>
            I paired retrieved support examples with explicit handoff rules for billing disputes and account
            lockouts. A relevant past reply can still be inappropriate for a sensitive request.
          </p>
          <Link className="inline-link" href="/projects#support-agent">
            Explore the support agent <Icon name="arrow" />
          </Link>
        </article>
      </div>
    </section>
  );
}

function Contributions() {
  return (
    <section className="section split" id="contributions">
      <h2>
        Open source <br />
        &amp; credentials
      </h2>
      <div>
        <article className="contribution reading">
          <div className="repo-title">
            <Icon name="github" size={26} />
            <h3>OmniRoute</h3>
            <span>
              <Icon name="branch" size={16} /> Merged
            </span>
          </div>
          <p>
            I documented how npm lifecycle scripts run during global installations. The contribution was
            included in release v3.8.52.
          </p>
          <div className="repo-links">
            <a className="inline-link" href="https://github.com/cheaper-inference/OmniRoute/pull/15570">
              Pull request #15570 <Icon name="out" size={16} />
            </a>
            <a
              className="inline-link"
              href="https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52"
            >
              View release <Icon name="out" size={16} />
            </a>
          </div>
        </article>
        <ul className="credentials">
          {credentials.map(([course, issuer]) => (
            <li key={course}>
              <Icon name="award" size={22} />
              <strong>{course}</strong>
              <span>{issuer}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Background() {
  const work = projects.map((p) => ({
    title: p.title,
    stack: p.stack,
    href: p.study ? "/projects/" + p.slug : "/projects#" + p.slug,
  }));
  return (
    <div className="wrap">
      <About />
      <Experience />
      <SkillsEcosystem work={work} />
      <Experiments />
      <Contributions />
    </div>
  );
}
