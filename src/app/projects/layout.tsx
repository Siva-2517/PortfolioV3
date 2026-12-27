import "./projects.css";

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <noscript>
        <style>{".filters,.flow-control{display:none}"}</style>
      </noscript>
    </>
  );
}
