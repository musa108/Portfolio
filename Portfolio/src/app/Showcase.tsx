import Image from "next/image";
import { Link } from "next-view-transitions";
import { ArrowUpRight } from "lucide-react";
import { KIND_LABEL, showStatus, type Project } from "@/content/site";

/** One immersive project panel: problem, what was built, evidence, links. Only verified content is shown. */
export default function Showcase({ project, index }: { project: Project; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <article className="showcase" data-kind={project.kind} data-reveal aria-labelledby={`p-${project.slug}`}>
      <div className="showcase-text">
        <p className="showcase-meta"><span className="showcase-num" aria-hidden="true">{num}</span><span className="chip">{KIND_LABEL[project.kind]}</span>{showStatus(project) && <span className="chip chip-quiet">{project.status}</span>}</p>
        <h3 id={`p-${project.slug}`}>{project.name}</h3>
        <p className="thought">{project.thought}</p>
        <dl className="facts">
          <div><dt>The problem</dt><dd>{project.noticed}</dd></div>
          <div><dt>What I built</dt><dd>{project.tried}</dd></div>
        </dl>
        <ul className="evidence" aria-label={`${project.name} highlights`}>{project.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        <p className="stack">{project.stack}</p>
        <p className="links">
          <Link href={`/projects/${project.slug}`}>Case study <ArrowUpRight size={15} aria-hidden="true" /></Link>
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Live <ArrowUpRight size={15} aria-hidden="true" /></a>}
          {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer">Source <ArrowUpRight size={15} aria-hidden="true" /></a>}
        </p>
      </div>
      {project.image ? (
        <figure className="showcase-media">
          <Image src={project.image} alt={`${project.name} project screenshot`} placeholder="blur" sizes="(max-width: 900px) 92vw, 46vw" style={{ viewTransitionName: `proj-${project.slug}` }} />
        </figure>
      ) : (
        <div className="showcase-media showcase-private" role="img" aria-label="No public screenshot: private internal system">
          <span>{project.name}</span><small>Private internal system. No public screenshots.</small>
        </div>
      )}
    </article>
  );
}
