"use client";

import Image from "next/image";
import { Link } from "next-view-transitions";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import RoomExperience from "@/room/RoomExperience";
import ThemeToggle from "@/components/ThemeToggle";
import Lines from "@/components/Lines";
import { artifacts, links, notes, nowPlaying, process as method, projects, roles } from "@/content/site";

export default function Home() {
  const [open, setOpen] = useState(false);
  const rewindProject = projects.find((project) => project.slug === "rewind");

  return <main>
    <header className="topbar">
      <a className="wordmark" href="#entry" aria-label="Musa - beginning">MUSA<span>.</span></a>
      <div className="header-actions">
        <a className="work-shortcut" href="#work">here for the work</a>
        <ThemeToggle />
        <button className="menu-button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="room-nav">
          {open ? <X size={18} /> : <Menu size={18} />} <span>{open ? "close" : "explore"}</span>
        </button>
      </div>
      <nav id="room-nav" className={open ? "room-nav is-open" : "room-nav"} aria-label="In this room" hidden={!open}>
        {[['#me', 'me, briefly'], ['#process', 'how I think'], ['#made', "things I've made"], ['#sketchbook', 'sketchbook'], ['#work', 'the work']].map(([href, label]) => <a onClick={() => setOpen(false)} href={href} key={href}>{label}</a>)}
      </nav>
    </header>

    <RoomExperience />

    <section id="me" className="me room-section"><p className="section-index">01 / the person</p><div className="me-grid"><div><p className="small-label" data-reveal>before the work</p><h2 data-lines><Lines>I spend a lot<>of time <em>inside</em></>my head.</Lines></h2></div><div className="me-copy" data-reveal><p>I&apos;m Musa. I&apos;m usually somewhere between noticing a problem, imagining a different version of it, and trying to make that version real.</p><p>Outside the screen: peace, family, music, football, ordinary Lagos evenings - and ideas that tend to stay with me until I try them.</p><div className="personal-list"><span>curious, quietly</span><span>Manchester United</span><span>somewhere in Lagos</span><span>always making notes</span></div></div></div><aside className="listening-note" aria-label="Currently listening to" data-reveal><span>currently listening to</span><strong>{nowPlaying}</strong></aside><div className="tape-note" data-reveal>Technology is the medium.<br /><strong>Imagination is the reason.</strong></div></section>
    <section className="artifacts room-section" aria-labelledby="artifact-title"><p className="section-index">a few real things</p><h2 id="artifact-title" data-lines><Lines>Things that make<>the room feel <em>lived in.</em></></Lines></h2><div className="artifact-grid" data-stagger>{artifacts.map((artifact, index) => <figure key={artifact.title} className={`artifact artifact-${index + 1}`}><div className="artifact-image"><Image src={artifact.image} alt={artifact.alt} placeholder="blur" sizes="(max-width: 700px) 86vw, 30vw" /></div><figcaption><strong>{artifact.title}</strong><span>{artifact.note}</span></figcaption></figure>)}</div></section>
    <section id="process" className="process room-section" aria-labelledby="process-heading"><p className="section-index">02 / a working method</p><h2 id="process-heading" data-lines><Lines>Most things begin<>with a <em>small discomfort.</em></></Lines></h2><div className="process-path" data-draw data-stagger>{method.map(({ num, title, text }) => <article className="process-step" data-process-step key={num}><span>{num}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section id="made" className="made room-section" aria-labelledby="made-heading"><div className="section-head"><p className="section-index">03 / artifacts</p><p className="small-label">things that were once only thoughts</p></div><h2 id="made-heading" data-lines><Lines>Things I&apos;ve<em>made.</em></Lines></h2>{projects.slice(0, 2).map((project, index) => <article className={`project-story project-${index + 1}`} key={project.name}><div className="project-image" data-parallax><Image src={project.image!} alt={`${project.name} project artifact`} placeholder="blur" style={{ viewTransitionName: `proj-${project.slug}` }} /></div><div className="project-text" data-reveal><p className="small-label">{project.kicker}</p><h3>{project.name}</h3><p className="project-thought">{project.thought}</p><p>{project.summary}</p><span className="built-with">Built with: {project.stack}</span><Link href={`/projects/${project.slug}`}>open the story <ArrowUpRight size={15} /></Link></div></article>)}{rewindProject && <article className="rewind"><div data-reveal><p className="small-label">{rewindProject.kicker}</p><h3>Rewind</h3><p>{rewindProject.summary}</p><Link href="/projects/rewind">the technical notes <ArrowUpRight size={15} /></Link></div><Image src={rewindProject.image!} alt="Rewind development artifact" placeholder="blur" data-parallax style={{ viewTransitionName: "proj-rewind" }} /><p className="rewind-scribble">built because<br />I was curious</p></article>}<div className="project-shelf" data-stagger data-reveal><p className="small-label">more things from the archive</p>{projects.filter((project) => !["olubadan", "xpay", "rewind"].includes(project.slug)).map((project) => <Link href={`/projects/${project.slug}`} key={project.slug}><span>{project.kicker}</span><strong>{project.name}</strong><ArrowUpRight size={17} /></Link>)}</div></section>
    <section id="sketchbook" className="sketchbook room-section"><p className="section-index">04 / the sketchbook</p><div className="sketch-intro"><h2 data-lines><Lines>Unfinished<em>on purpose.</em></Lines></h2><p>Thoughts, loose ends, experiments and questions that have not yet become a thing. A small shelf that should keep changing.</p></div><div className="notes" data-stagger>{notes.map((note) => <article key={note.title}><span>{note.date}<b>{note.kind}</b></span><div><h3>{note.title}</h3><p>{note.text}</p></div><i>-&gt;</i></article>)}</div></section>
    <section id="work" className="work room-section"><p className="section-index">05 / the formal version</p><div className="work-grid"><div><h2 data-lines><Lines>The work<>behind the <em>room.</em></></Lines></h2><p>For people who want the practical details: selected projects, experience and the tools I reach for when an idea needs structure.</p><div className="roles" data-stagger>{roles.map((role) => <article key={role.role}><span>{role.period}</span><h3>{role.role}</h3><strong>{role.place}</strong><p>{role.detail}</p></article>)}</div></div><div className="work-list"><p>I currently build mostly with</p><ul><li>TypeScript / React / Next.js</li><li>Node.js / NestJS / Python</li><li>PostgreSQL / MongoDB / Prisma</li><li>Docker / Ubuntu / Nginx</li><li>AI integrations / multi-agent systems</li></ul><a href={links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>{links.linkedin.startsWith("http") && <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a>}<a href={links.resume} target="_blank" rel="noreferrer">If you need the formal version of me - resume</a></div></div></section>
    <section id="contact" className="exit room-section"><p className="small-label">the door, whenever you need it</p><h2 data-lines><Lines>If something in this room<>made you <em>curious,</em></>say hello.</Lines></h2><a className="email" href={`mailto:${links.email}`}>{links.email} <ArrowUpRight /></a><footer><span>MUSA / 2026</span><span>It&apos;s possible. Don&apos;t stop building.</span></footer></section>
  </main>;
}
