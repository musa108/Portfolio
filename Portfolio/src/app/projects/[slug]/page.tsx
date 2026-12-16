import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "next-view-transitions";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import Reveal from "@/experience/Reveal";
import { KIND_LABEL, projects } from "@/content/site";

type PageProps = { params: { slug: string } };

export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }

export function generateMetadata({ params }: PageProps): Metadata {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) return {};
  return { title: `${project.name} | Musa Umaru`, description: project.summary, alternates: { canonical: `/projects/${project.slug}` }, openGraph: { title: `${project.name} | Musa Umaru`, description: project.thought, type: "article" } };
}

export default function ProjectPage({ params }: PageProps) {
  const index = projects.findIndex((item) => item.slug === params.slug);
  const project = projects[index];
  if (!project) notFound();
  const next = projects[(index + 1) % projects.length];
  const meta: [string, React.ReactNode][] = [
    ["Type", KIND_LABEL[project.kind]],
    ["Status", project.status],
    ["Built with", project.stack],
    ...(project.role ? [["My role", project.role] as [string, React.ReactNode]] : []),
    ...(project.liveUrl ? [["Live", <a key="l" href={project.liveUrl} target="_blank" rel="noreferrer">Visit the project <ArrowUpRight size={14} aria-hidden="true" /></a>] as [string, React.ReactNode]] : []),
    ...(project.repoUrl ? [["Source", <a key="r" href={project.repoUrl} target="_blank" rel="noreferrer">View the repository <ArrowUpRight size={14} aria-hidden="true" /></a>] as [string, React.ReactNode]] : []),
  ];
  const story: [string, string][] = [["The problem", project.noticed], ["The question", project.wondered], ["What I built", project.tried], ["What I learned", project.learned]];
  return (
    <div className="case" data-kind={project.kind}>
      <Reveal />
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="case-nav">
        <Link href="/#work"><ArrowLeft size={16} aria-hidden="true" /> Back to the work</Link>
        <span>Musa Umaru / project</span>
      </header>
      <main id="content">
        <section className="case-hero" aria-labelledby="case-title">
          <p className="index">{KIND_LABEL[project.kind]}</p>
          <h1 id="case-title">{project.name}</h1>
          <p className="case-thought">{project.thought}</p>
          <dl className="case-meta" data-stagger>{meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          {project.image
            ? <Image className="case-image" src={project.image} alt={`${project.name} project screenshot`} priority style={{ viewTransitionName: `proj-${project.slug}` }} />
            : <div className="case-image case-private">Private or in-progress work: no public screenshots.</div>}
        </section>
        <section className="case-story" aria-label="Project story">
          <div className="story-grid" data-stagger>{story.map(([label, text]) => <article key={label} className="panel"><h2>{label}</h2><p>{text}</p></article>)}</div>
          {(project.works || project.remaining) && (
            <div className="story-grid" data-stagger>
              {project.works && <article className="panel"><h2>What works today</h2><p>{project.works}</p></article>}
              {project.remaining && <article className="panel"><h2>What is unfinished</h2><p>{project.remaining}</p></article>}
            </div>
          )}
          <div className="panel evidence-block" data-reveal>
            <h2>Inside the build</h2>
            <ul className="evidence">{project.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
          </div>
          {project.screens && project.screens.length > 0 && (
            <div className="case-screens" data-stagger>{project.screens.map((sc) => <figure key={sc.alt}><Image src={sc.src} alt={sc.alt} placeholder="blur" sizes="(max-width: 900px) 90vw, 46vw" />{sc.caption && <figcaption>{sc.caption}</figcaption>}</figure>)}</div>
          )}
          <p className="actions"><Link className="btn btn-solid" href="/#contact">Ask about this project <ArrowUpRight size={16} aria-hidden="true" /></Link></p>
        </section>
      </main>
      <nav className="case-next" aria-label="Next project">
        <Link href={`/projects/${next.slug}`}><span>Next project</span><strong>{next.name}</strong><ArrowUpRight size={26} aria-hidden="true" /></Link>
      </nav>
    </div>
  );
}
