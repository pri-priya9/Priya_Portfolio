import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { getProject, projectIds } from "@/content/projects";
import { site } from "@/content/site";
import "../projects.css";

type Props = { params: Promise<{ id: string }> };
type Project = NonNullable<ReturnType<typeof getProject>>;
type PreviewImage = Project["images"][number];
type Feature = { title: string; description: string };

export function generateStaticParams() { return projectIds.map(id => ({ id })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).id);
  if (!project) notFound();
  const title = `${project.title} · ${site.name}`;
  const url = `/projects/${project.id}`;
  return { title, description: project.description, alternates: { canonical: url }, openGraph: { title, description: project.description, url, type: "website", siteName: site.name }, twitter: { card: "summary_large_image", title, description: project.description } };
}

function Preview({ image, hero = false }: { image: PreviewImage; hero?: boolean }) {
  return <figure className="project-visual">
    <a href={image.src} target="_blank" rel="noopener noreferrer" className="project-visual-image" aria-label={`Open ${image.caption} preview (opens in a new tab)`}>
      <PortfolioImage src={image.src} alt={image.alt} width={image.width} height={image.height} quality={85} loading={hero ? "eager" : "lazy"} sizes="(max-width: 600px) 90vw, (max-width: 960px) 85vw, (max-width: 1360px) 52vw, 660px" />
    </a>
    <figcaption><span>Interface concept preview</span><a href={image.src} target="_blank" rel="noopener noreferrer">Open full image<span className="sr-only"> (opens in a new tab)</span></a></figcaption>
  </figure>;
}
function Features({ items, grid = false }: { items: Feature[]; grid?: boolean }) {
  return <ul className={grid ? "project-feature-grid" : "project-feature-list"}>{items.map(feature => <li key={feature.title}><strong>{feature.title}</strong><p>{feature.description}</p></li>)}</ul>;
}
function StackLabel({ name }: { name: string }) {
  const labels: Record<string, string> = { ai: "AI", localAI: "Local AI", llmProviders: "LLM providers", testingAndCI: "Testing & CI", frontendWeb: "Web frontend", opsAndTesting: "Operations & testing", infra: "Infrastructure", nativeAudio: "Native audio" };
  return labels[name] ?? name.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, letter => letter.toUpperCase());
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).id);
  if (!project) notFound();
  const { story } = project;
  const cover = project.images.find(image => image.src === project.thumbnail) ?? (project.thumbnail ? { src: project.thumbnail, width: 1440, height: 900, alt: `${project.title} interface preview`, caption: project.title } : null);
  const gallery = project.images.filter(image => image.src !== project.thumbnail);
  return <div className="project-page" style={{ "--project-accent": `var(--${project.tone})` } as CSSProperties}>
    <a href="#project-main" className="sr-only-focusable project-skip">Skip to content</a>
    <nav aria-label="Back to portfolio" style={{ position: "fixed", top: "max(12px, env(safe-area-inset-top))", left: "clamp(12px, 1.5vw, 24px)", zIndex: 100, display: "flex" }}>
      <Link href="/#projects" className="clay clay--button tone-coral font-display text-sm font-semibold" aria-label="Back to projects" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", minHeight: 44, padding: "10px 20px", whiteSpace: "nowrap" }}>
        <svg viewBox="0 0 24 24" width="18" height="18" style={{ display: "block", flexShrink: 0 }} aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <span>Back</span>
      </Link>
    </nav>
    <main id="project-main" className="project-width">
      <section className="project-hero" aria-labelledby="project-title">
        <div className="project-intro">
          <div className="project-badges"><span className={`clay clay--pill tone-${project.tone}`}>{project.category}</span><span className="project-state">{project.status}</span></div>
          <h1 id="project-title">{story.name}</h1>
          <p className="project-lead">{story.intro}</p>
          {story.note && <p className="project-note">{story.note}</p>}
          {(project.code || project.live) && <div className="project-actions">
            {project.code && <a data-project-repository href={project.code} target="_blank" rel="noopener noreferrer" className="clay clay--button tone-lavender">GitHub repository<span className="sr-only"> (opens in a new tab)</span></a>}
            {project.live && <a data-project-live href={project.live} target="_blank" rel="noopener noreferrer" className="clay clay--button tone-coral">View live project<span className="sr-only"> (opens in a new tab)</span></a>}
          </div>}
        </div>
        {cover && <div className="project-cover clay clay--card tone-white"><Preview image={cover} hero /></div>}
      </section>
      <section id="overview" className="clay clay--card tone-white project-purpose" aria-label="Project overview">
        <div><p className="project-eyebrow">The idea behind it</p><h2>The problem it solves</h2><p>{story.problem}</p></div>
        <div className="project-audience"><h3>Made for</h3><ul>{story.audience.map(audience => <li key={audience}>{audience}</li>)}</ul></div>
      </section>
      <section id="features" className="project-highlights" aria-labelledby="features-title">
        <div className="project-section-heading"><p className="project-eyebrow">Project highlights</p><h2 id="features-title">{gallery.length ? "A closer look" : "What you can do"}</h2></div>
        {gallery.length ? <div className="project-stories">{gallery.map((image, index) => {
          const features = gallery.length === 1 ? story.features : story.features.slice(index * 2, index * 2 + 2);
          return <article key={image.src} className="clay clay--card tone-white project-story">
            <div className="project-story-visual"><Preview image={image} /></div>
            <div className="project-story-copy"><h3>{story.chapters[index] ?? image.caption}</h3><Features items={features} /></div>
          </article>;
        })}</div> : <Features items={story.features} grid />}
      </section>
      <section id="technology" className="clay clay--card tone-white project-build" aria-labelledby="technology-title">
        <div className="project-build-heading"><div><p className="project-eyebrow">Behind the experience</p><h2 id="technology-title">Built with</h2></div><p>Core tools & technologies</p></div>
        <ul className="project-core-stack" aria-label="Core technologies">{story.technologies.map(technology => <li key={technology}>{technology}</li>)}</ul>
        <details className="project-technical">
          <summary>Technical details</summary>
          <div className="project-technical-content">
            <section aria-labelledby="full-stack-title"><h3 id="full-stack-title">Full technology stack</h3><div className="project-stack">{project.techStack.map(([group, technologies]) => <div key={group}><h4><StackLabel name={group} /></h4><ul>{technologies.map(technology => <li key={technology}>{technology}</li>)}</ul></div>)}</div></section>
            <section><h3>Architecture</h3><p>{project.architecture}</p>{project.components.length > 0 && <dl className="project-components">{project.components.map(component => <div key={component.name}><dt>{component.name}</dt><dd>{component.role}</dd></div>)}</dl>}</section>
            <section><h3>Detailed capabilities</h3><ul className="project-detail-list">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></section>
            <section><h3>Current scope</h3><p>{project.statusFull}</p><ul className="project-detail-list">{project.limitations.map(limitation => <li key={limitation}>{limitation}</li>)}</ul></section>
            <section><h3>Project notes</h3><p>{project.notes}</p></section>
          </div>
        </details>
      </section>
      <section className="project-contact" aria-labelledby="project-contact-title"><div><p className="project-eyebrow">Have a project in mind?</p><h2 id="project-contact-title">Let's build your next idea.</h2></div><Link href="/#contact" className="clay clay--button tone-coral">Contact me</Link></section>
      <footer className="project-footer"><p>© {site.footer.year} {site.name}</p><Link href="/#projects">Explore all projects</Link></footer>
    </main>
  </div>;
}
