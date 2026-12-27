import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import localFont from "next/font/local";
import "./globals.css";
import "./interactions.css";
import "./skills.css";
import { Cursor } from "@/components/Cursor";
import { AmbientNetwork } from "@/components/AmbientNetwork";
import { Navigation } from "@/components/Navigation";
import { commands, sections } from "@/lib/commands";
import { Socials } from "@/components/Personal";
import { Icon } from "@/components/Icons";
import { profile } from "@/content/profile";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--inter",
});
const grotesk = localFont({
  src: "../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  adjustFontFallback: false,
  fallback: ["system-ui"],
  weight: "300 700",
  variable: "--grotesk",
});
const title = profile.name + " | " + profile.role;
const description =
  "Explore Siva Surya P’s projects in agentic AI, LLM applications, backend engineering, and full-stack software.";
export const metadata: Metadata = {
  title: { default: title, template: "%s | " + profile.name },
  description,
  openGraph: { title, description, type: "website" },
  robots: process.env.SITE_URL ? { index: true, follow: true } : { index: false, follow: false },
  metadataBase: new URL(process.env.SITE_URL ?? "http://127.0.0.1:" + (process.env.PORT || "3000")),
};

function ContactConnections() {
  return (
    <svg className="contact-connections" viewBox="0 0 420 360" fill="none" aria-hidden="true">
      <g stroke="currentColor">
        <path
          opacity=".24"
          d="M0 15 83 89 40 192 154 246 209 138 83 89 154 246 69 318 0 283M0 141 83 89 174 40 209 138 305 180 254 290 154 246 128 360M0 192 40 192 69 318M254 290 299 360"
        />
        <path opacity=".5" d="M0 60 83 89 209 138 305 180 410 180M0 252 154 246 305 180" />
      </g>
      {[
        [83, 89],
        [40, 192],
        [154, 246],
        [69, 318],
        [174, 40],
        [209, 138],
        [254, 290],
        [305, 180],
        [410, 180],
      ].map(([x, y]) => (
        <g key={x} fill="currentColor">
          <circle cx={x} cy={y} r="9" opacity=".12" />
          <circle cx={x} cy={y} r="3.5" />
        </g>
      ))}
    </svg>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={inter.variable + " " + grotesk.variable}>
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Cursor />
        <AmbientNetwork />
        <div id="scroll-marker" aria-hidden="true" />
        <header className="site-header">
          <div className="wrap flex h-full items-center justify-between">
            <Link className="brand flex items-center" href="/">
              <Image src="/icon.svg" width={36} height={36} alt="" unoptimized />
              Siva Surya
            </Link>
            <Navigation commands={commands} links={sections} />
          </div>
        </header>
        <noscript>
          <style>{".quick,.orbit-view,.map-view,.filter-hint{display:none!important}"}</style>
        </noscript>
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer id="contact" tabIndex={-1} aria-labelledby="contact-heading">
          <div className="contact">
            <ContactConnections />
            <ContactConnections />
            <h2 id="contact-heading">Have an interesting problem to solve?</h2>
            <p>I build AI agents, reliable backend systems, and full-stack applications.</p>
            <div className="contact-actions">
              <a className="button primary" href={profile.linkedin}>
                <Icon name="linkedin" /> Connect on LinkedIn
              </a>
              <a className="button" href={profile.github}>
                <Icon name="github" /> Explore GitHub
              </a>
            </div>
          </div>
          <div className="wrap footer-line">
            <div className="footer-identity">
              <Image src="/icon.svg" width={34} height={34} alt="" unoptimized />
              <div>
                <strong>© {profile.name}</strong>
                <p>{profile.role}</p>
              </div>
            </div>
            <Socials />
            <a className="back-to-top" href="#top">
              Back to top <Icon name="up" size={16} />
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
