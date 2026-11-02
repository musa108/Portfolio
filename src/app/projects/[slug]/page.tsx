import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "next-view-transitions";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { projects } from "@/content/site";
import ThemeToggle from "@/components/ThemeToggle";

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
    ["Status", project.status],
    ["Built with", project.stack],
    ...(project.role ? [["My role", project.role] as [string, React.ReactNode]] : []),
    ...(project.liveUrl ? [["Live", <a key="l" href={project.liveUrl} target="_blank" rel="noreferrer">visit the project <ArrowUpRight size={14} aria-hidden /></a>] as [string, React.ReactNode]] : []),
    ...(project.repoUrl ? [["Source", <a key="r" href={project.repoUrl} target="_blank" rel="noreferrer">view the repository <ArrowUpRight size={14} aria-hidden /></a>] as [string, React.ReactNode]] : []),
  ];
  const story: [string, string][] = [["01 / I noticed", project.noticed], ["02 / I wondered", project.wondered], ["03 / I tried", project.tried], ["04 / I learned", project.learned]];
  return <main className="case-study">
    <header className="case-nav"><Link href="/#made"><ArrowLeft size={16} aria-hidden /> back to the room</Link><span>MUSA / project note</span><ThemeToggle /></header>
    <section className="case-hero">
      <p className="small-label">{project.kicker}</p>
      <h1>{project.name}</h1>
      <p>{project.thought}</p>
      <dl className="case-meta" data-stagger>{meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      {project.image ? <Image src={project.image} alt={`${project.name} project artifact`} priority style={{ viewTransitionName: `proj-${project.slug}` }} /> : <div className="case-image-placeholder">a work in progress</div>}
    </section>
    <section className="case-story">
      <p className="section-index">the story so far</p>
      <div className="story-grid" data-stagger>{story.map(([label, text]) => <article key={label}><span>{label}</span><p>{text}</p></article>)}</div>
      {(project.works || project.remaining) && <div className="case-status" data-stagger>{project.works && <div><span>what works today</span><p>{project.works}</p></div>}{project.remaining && <div><span>what is still unfinished</span><p>{project.remaining}</p></div>}</div>}
      <div className="build-notes" data-stagger><p className="small-label">a few things inside the build</p>{project.highlights.map((highlight) => <p key={highlight}>{highlight}</p>)}</div>
      {project.screens && project.screens.length > 0 && <div className="case-screens" data-stagger>{project.screens.map((sc) => <figure key={sc.alt}><Image src={sc.src} alt={sc.alt} placeholder="blur" sizes="(max-width: 700px) 90vw, 46vw" />{sc.caption && <figcaption>{sc.caption}</figcaption>}</figure>)}</div>}
      <p className="case-placeholder">A working record of the question, the build, and what it taught me.</p>
      <Link href="/#contact" className="case-contact">ask about this project <ArrowUpRight size={16} aria-hidden /></Link>
    </section>
    <nav className="case-next" aria-label="Next project"><Link href={`/projects/${next.slug}`}><span>next project</span><strong>{next.name}</strong><ArrowUpRight size={22} aria-hidden /></Link></nav>
  </main>;
}
