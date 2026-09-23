"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { artifacts, links, notes, nowPlaying, projects, roles } from "@/content/site";

export default function Home() {
  const [open, setOpen] = useState(false);
  const rewindProject = projects.find((project) => project.slug === "rewind");

  return <main>
    <header className="topbar">
      <a className="wordmark" href="#entry" aria-label="Musa - beginning">MUSA<span>.</span></a>
      <div className="header-actions">
        <a className="work-shortcut" href="#work">here for the work</a>
        <button className="menu-button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="room-nav">
          {open ? <X size={18} /> : <Menu size={18} />} <span>{open ? "close" : "explore"}</span>
        </button>
      </div>
      <nav id="room-nav" className={open ? "room-nav is-open" : "room-nav"} aria-label="In this room" hidden={!open}>
        {[['#me', 'me, briefly'], ['#process', 'how I think'], ['#made', "things I've made"], ['#sketchbook', 'sketchbook'], ['#work', 'the work']].map(([href, label]) => <a onClick={() => setOpen(false)} href={href} key={href}>{label}</a>)}
      </nav>
    </header>

    <section id="entry" className="entrance" data-room-entrance aria-labelledby="opening-title">
      <p className="eyebrow rise">a room in my head <span>- Lagos, Nigeria</span></p><div className="sun-mark" aria-hidden="true"><i /><i /><i /><i /></div>
      <h1 id="opening-title"><span className="thin">Musa</span><br />Umaru.</h1>
      <div className="entrance-bottom"><p className="opening-thought">Quiet guy.<br /><em>Loud imagination.</em></p><a className="scroll-invite" href="#me"><span>come in</span><ArrowDown size={16} /></a></div>
      <p className="margin-note note-one">a few things I&apos;ve been<br />thinking about</p><p className="margin-note note-two">the door is open</p>
    </section>

    <section id="me" className="me room-section"><p className="section-index">01 / the person</p><div className="me-grid"><div data-reveal><p className="small-label">before the work</p><h2>I spend a lot<br />of time <em>inside</em><br />my head.</h2></div><div className="me-copy" data-reveal><p>I&apos;m Musa. I&apos;m usually somewhere between noticing a problem, imagining a different version of it, and trying to make that version real.</p><p>Outside the screen: peace, family, music, football, ordinary Lagos evenings - and ideas that tend to stay with me until I try them.</p><div className="personal-list"><span>curious, quietly</span><span>Manchester United</span><span>somewhere in Lagos</span><span>always making notes</span></div></div></div><aside className="listening-note" aria-label="Currently listening to" data-reveal><span>currently listening to</span><strong>{nowPlaying}</strong></aside><div className="tape-note" data-reveal>Technology is the medium.<br /><strong>Imagination is the reason.</strong></div></section>
    <section className="artifacts room-section" aria-labelledby="artifact-title"><p className="section-index">a few real things</p><h2 id="artifact-title">Things that make<br />the room feel <em>lived in.</em></h2><div className="artifact-grid">{artifacts.map((artifact, index) => <figure key={artifact.title} className={`artifact artifact-${index + 1}`}><div className="artifact-image"><Image src={artifact.image} alt={artifact.alt} placeholder="blur" sizes="(max-width: 700px) 86vw, 30vw" /></div><figcaption><strong>{artifact.title}</strong><span>{artifact.note}</span></figcaption></figure>)}</div></section>
    <section id="process" className="process room-section" aria-labelledby="process-heading"><p className="section-index">02 / a working method</p><h2 id="process-heading" data-reveal>Most things begin<br />with a <em>small discomfort.</em></h2><div className="process-path">{[["01", "Notice", "Something feels unnecessarily difficult."], ["02", "Imagine", "What if it worked another way?"], ["03", "Research", "Stay with the question long enough."], ["04", "Build", "Make a version that can be touched."], ["05", "Learn", "See what breaks. Build again."]].map(([num, title, text]) => <article className="process-step" data-process-step key={num}><span>{num}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section id="made" className="made room-section" aria-labelledby="made-heading"><div className="section-head"><p className="section-index">03 / artifacts</p><p className="small-label">things that were once only thoughts</p></div><h2 id="made-heading" data-reveal>Things I&apos;ve<br /><em>made.</em></h2>{projects.slice(0, 2).map((project, index) => <article className={`project-story project-${index + 1}`} key={project.name}><div className="project-image" data-parallax><Image src={project.image!} alt={`${project.name} project artifact`} placeholder="blur" /></div><div className="project-text" data-reveal><p className="small-label">{project.kicker}</p><h3>{project.name}</h3><p className="project-thought">{project.thought}</p><p>{project.summary}</p><span className="built-with">Built with: {project.stack}</span><Link href={`/projects/${project.slug}`}>open the story <ArrowUpRight size={15} /></Link></div></article>)}{rewindProject && <article className="rewind"><div data-reveal><p className="small-label">{rewindProject.kicker}</p><h3>Rewind</h3><p>{rewindProject.summary}</p><Link href="/projects/rewind">the technical notes <ArrowUpRight size={15} /></Link></div><Image src={rewindProject.image!} alt="Rewind development artifact" placeholder="blur" data-parallax /><p className="rewind-scribble">built because<br />I was curious</p></article>}<div className="project-shelf" data-reveal><p className="small-label">more things from the archive</p>{projects.filter((project) => !["olubadan", "xpay", "rewind"].includes(project.slug)).map((project) => <Link href={`/projects/${project.slug}`} key={project.slug}><span>{project.kicker}</span><strong>{project.name}</strong><ArrowUpRight size={17} /></Link>)}</div></section>
    <section id="sketchbook" className="sketchbook room-section"><p className="section-index">04 / the sketchbook</p><div className="sketch-intro"><h2>Unfinished<br /><em>on purpose.</em></h2><p>Thoughts, loose ends, experiments and questions that have not yet become a thing. A small shelf that should keep changing.</p></div><div className="notes">{notes.map((note) => <article key={note.title}><span>{note.date}<b>{note.kind}</b></span><div><h3>{note.title}</h3><p>{note.text}</p></div><i>-&gt;</i></article>)}</div></section>
    <section id="work" className="work room-section"><p className="section-index">05 / the formal version</p><div className="work-grid"><div><h2>The work<br />behind the <em>room.</em></h2><p>For people who want the practical details: selected projects, experience and the tools I reach for when an idea needs structure.</p><div className="roles">{roles.map((role) => <article key={role.role}><span>{role.period}</span><h3>{role.role}</h3><strong>{role.place}</strong><p>{role.detail}</p></article>)}</div></div><div className="work-list"><p>I currently build mostly with</p><ul><li>TypeScript / React / Next.js</li><li>Node.js / NestJS / Python</li><li>PostgreSQL / MongoDB / Prisma</li><li>Docker / Ubuntu / Nginx</li><li>AI integrations / multi-agent systems</li></ul><a href={links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>{links.linkedin.startsWith("http") && <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a>}<a href={links.resume} target="_blank" rel="noreferrer">If you need the formal version of me - resume</a></div></div></section>
    <section id="contact" className="exit room-section"><p className="small-label">the door, whenever you need it</p><h2>If something in this room<br />made you <em>curious,</em><br />say hello.</h2><a className="email" href={`mailto:${links.email}`}>{links.email} <ArrowUpRight /></a><footer><span>MUSA / 2026</span><span>It&apos;s possible. Don&apos;t stop building.</span></footer></section>
  </main>;
}
