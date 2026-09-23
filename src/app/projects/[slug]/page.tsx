import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { projects } from "@/content/site";

type PageProps = { params: { slug: string } };

export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }

export function generateMetadata({ params }: PageProps): Metadata {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) return {};
  return { title: `${project.name} | Musa Umaru`, description: project.summary, alternates: { canonical: `/projects/${project.slug}` }, openGraph: { title: `${project.name} | Musa Umaru`, description: project.thought, type: "article" } };
}

export default function ProjectPage({ params }: PageProps) {
  const project = projects.find((item) => item.slug === params.slug);
  if (!project) notFound();
  return <main className="case-study">
    <header className="case-nav"><Link href="/#made"><ArrowLeft size={16} /> back to the room</Link><span>MUSA / project note</span></header>
    <section className="case-hero"><p className="small-label">{project.kicker}</p><h1>{project.name}</h1><p>{project.thought}</p>{project.image ? <Image src={project.image} alt={`${project.name} project artifact`} priority /> : <div className="case-image-placeholder">a work in progress</div>}</section>
    <section className="case-story"><p className="section-index">the story so far</p><div className="story-grid"><article><span>01 / I noticed</span><p>{project.noticed}</p></article><article><span>02 / I wondered</span><p>{project.wondered}</p></article><article><span>03 / I tried</span><p>{project.tried}</p></article><article><span>04 / I learned</span><p>{project.learned}</p></article></div><div className="case-facts"><p><span>built with</span>{project.stack}</p><p><span>status</span>{project.status}</p></div><div className="build-notes"><p className="small-label">a few things inside the build</p>{project.highlights.map((highlight) => <p key={highlight}>{highlight}</p>)}</div><p className="case-placeholder">A working record of the question, the build, and what it taught me.</p><Link href="/#contact" className="case-contact">ask about this project <ArrowUpRight size={16} /></Link></section>
    <div className="case-links">{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">visit the live project <ArrowUpRight size={16} /></a>}{project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer">view the source <ArrowUpRight size={16} /></a>}</div>
  </main>;
}
