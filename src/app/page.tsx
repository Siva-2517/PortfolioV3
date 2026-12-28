import { profile } from "@/content/profile";
import { Socials } from "@/components/Personal";
import { ResumeMenu } from "@/components/ResumeMenu";
import { Icon } from "@/components/Icons";
import { SelectedProjects } from "@/components/Projects";
import { Background } from "@/components/Background";
import { NeuralArrival } from "@/components/arrival/NeuralArrival";
import { Network } from "@/components/Network";

export const metadata = { alternates: process.env.SITE_URL ? { canonical: "/" } : undefined };

export default function Home() {
  return (
    <>
      <link rel="preload" as="image" href="/network.webp" fetchPriority="high" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: profile.name,
            sameAs: [profile.github, profile.linkedin, profile.leetcode],
            knowsAbout: ["Agentic AI", "Backend engineering", "Full-stack development"],
          }).replace(/</g, "\\u003c"),
        }}
      />
      <NeuralArrival />
      <section className="hero" id="home" aria-labelledby="name">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="intro">Hi, I’m</p>
            <h1 id="name">
              {profile.name}
              <span>.</span>
            </h1>
            <p className="role">{profile.role}</p>
            <p className="summary">{profile.summary}</p>
            <div className="actions flex flex-wrap items-center gap-3">
              <a href="#projects" className="button primary">
                Explore projects <Icon name="down" size={18} />
              </a>
              <ResumeMenu />
            </div>
            <Socials />
          </div>
          <Network />
        </div>
      </section>
      <SelectedProjects />
      <Background />
    </>
  );
}
