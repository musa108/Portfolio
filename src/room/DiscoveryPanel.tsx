"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { aboutLines, artifacts, links, notes, nowPlaying, persistence, process as method, projects } from "@/content/site";
import { hotspotById } from "./hotspots";
import { closePanel } from "./nav";
import { useRoom } from "./store";

/** Ordinary, indexable HTML for each object. Nothing here depends on WebGL. */
function Body({ id }: { id: string }) {
  switch (id) {
    case "computer":
      return (
        <>
          <p className="rp-lede">Ideas that stopped being only thoughts.</p>
          <ul className="rp-projects">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`}><strong>{p.name}</strong><ArrowUpRight size={15} aria-hidden /></Link>
                <p>{p.thought}</p>
                <span>{p.status}</span>
              </li>
            ))}
          </ul>
          <a className="rp-link" href="#made" onClick={closePanel}>Read them as stories</a>
        </>
      );
    case "notebook":
      return (
        <>
          <p className="rp-lede">Thoughts, loose ends, experiments and questions that have not yet become a thing.</p>
          <ul className="rp-notes">
            {notes.map((n) => (
              <li key={n.title}><span>{n.kind} · {n.date}</span><strong>{n.title}</strong><p>{n.text}</p></li>
            ))}
          </ul>
          <a className="rp-link" href="#sketchbook" onClick={closePanel}>The whole sketchbook</a>
        </>
      );
    case "note":
      return (
        <>
          <p className="rp-lede">Most things begin with a small discomfort.</p>
          <ol className="rp-steps">
            {method.map((s) => (<li key={s.num}><span>{s.num}</span><strong>{s.title}</strong><p>{s.text}</p></li>))}
          </ol>
          <a className="rp-link" href="#process" onClick={closePanel}>See it on the page</a>
        </>
      );
    case "window":
      return (
        <>
          <p className="rp-lede">{aboutLines.intro}</p>
          <p>{aboutLines.outside}</p>
          <figure className="rp-figure">
            <Image src={artifacts[1].image} alt={artifacts[1].alt} placeholder="blur" sizes="(max-width: 700px) 90vw, 440px" />
            <figcaption>{artifacts[1].title} - {artifacts[1].note}</figcaption>
          </figure>
          <a className="rp-link" href="#me" onClick={closePanel}>More about me</a>
        </>
      );
    case "music":
      return (
        <>
          <p className="rp-lede">Music is part of the ordinary days.</p>
          <dl className="rp-now"><dt>currently listening to</dt><dd>{nowPlaying}</dd></dl>
          <p className="rp-small">Nothing plays here on its own. It is just a speaker on a shelf.</p>
        </>
      );
    case "united":
      return (
        <>
          <p className="rp-lede">Some evenings are for building. Some are for watching United.</p>
          <p className="rp-tag">Manchester United</p>
        </>
      );
    case "lamp":
      return (
        <>
          <blockquote className="rp-quote">{persistence}</blockquote>
          <p className="rp-small">It&apos;s possible. Don&apos;t stop building.</p>
        </>
      );
    case "door":
      return (
        <>
          <p className="rp-lede">If something in this room made you curious, say hello.</p>
          <a className="rp-email" href={`mailto:${links.email}`}>{links.email} <ArrowUpRight size={18} aria-hidden /></a>
          <ul className="rp-contact">
            <li><a href={links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} aria-hidden /></a></li>
            {links.linkedin.startsWith("http") && <li><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} aria-hidden /></a></li>}
            <li><a href={links.resume} target="_blank" rel="noreferrer">Resume (PDF) <ArrowUpRight size={14} aria-hidden /></a></li>
          </ul>
        </>
      );
    default:
      return null;
  }
}

export default function DiscoveryPanel() {
  const id = useRoom((s) => s.panel);
  const heading = useRef<HTMLHeadingElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const prev = useRef<string | null>(null);

  useEffect(() => {
    // Move focus into the panel whenever it opens or switches object; give it back to the opener on close.
    if (id && !prev.current) opener.current = document.activeElement as HTMLElement | null;
    if (id) heading.current?.focus({ preventScroll: true });
    if (!id && prev.current) { const el = opener.current; if (el && document.contains(el) && el !== document.body) el.focus({ preventScroll: true }); opener.current = null; }
    prev.current = id;
  }, [id]);

  const h = hotspotById(id);
  if (!h || !id) return null;
  return (
    <aside className="room-panel" role="dialog" aria-modal="false" aria-labelledby="room-panel-title" key={id}>
      <button className="rp-close" onClick={closePanel} aria-label="Close and go back to the room"><X size={18} aria-hidden /><span>back to the room</span></button>
      <p className="rp-kicker">{h.label === h.title ? "in the room" : h.label}</p>
      <h2 id="room-panel-title" tabIndex={-1} ref={heading}>{h.title}</h2>
      <div className="rp-body"><Body id={id} /></div>
    </aside>
  );
}
