import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import ExperienceRoot from "@/experience/ExperienceRoot";
import Reveal from "@/experience/Reveal";
import Lines from "@/components/Lines";
import CopyEmailButton from "@/components/CopyEmailButton";
import Showcase from "./Showcase";
import { Link } from "next-view-transitions";
import { KIND_LABEL, showStatus, aboutLines, engineeringSteps, lagosStreet, links, projects, roles, toolkit } from "@/content/site";

const bySlug = (slugs: string[]) => slugs.map((s) => projects.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => Boolean(p));
const work = bySlug(["xpay", "olubadan", "leave-management-system", "linkstore"]);
const systems = bySlug(["orkestra", "agent-town", "rewind"]);

export default function Home() {
  return (
    <>
      <ExperienceRoot />
      <Reveal />
      <main id="content">
        {/* 00 */}
        <section id="arrival" data-chapter="arrival" className="chapter chapter-arrival" aria-labelledby="arrival-title">
          <p className="eyebrow" data-reveal>An interactive edition · Lagos, Nigeria</p>
          <h1 id="arrival-title" data-lines><Lines>Musa<>Umaru</></Lines></h1>
          <p className="role" data-reveal>Software Engineer <span>&amp;</span> Blockchain Engineer</p>
          <p className="statement" data-reveal>I build software for the places where everyday systems create friction: payments, workflows, records, and intelligent agents.</p>
          <p className="actions" data-reveal>
            <a className="btn btn-solid" href="#work">Selected work <ArrowDown size={16} aria-hidden="true" /></a>
            <a className="btn" href={links.resume} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={16} aria-hidden="true" /></a>
          </p>
          <a className="scroll-cue" href="#perspective"><span>Scroll</span><i aria-hidden="true" /></a>
        </section>

        {/* 01 */}
        <section id="perspective" data-chapter="perspective" className="chapter chapter-perspective" aria-labelledby="perspective-title">
          <div className="col col-right">
            <p className="index" data-reveal>01 / Perspective</p>
            <h2 id="perspective-title" data-lines><Lines>Noticing,<>imagining,</>making.</Lines></h2>
            <div className="panel prose" data-reveal>
              <p>{aboutLines.intro}</p>
              <p>{aboutLines.outside}</p>
            </div>
            <figure className="photo" data-reveal>
              <Image src={lagosStreet.src} alt={lagosStreet.alt} placeholder="blur" sizes="(max-width: 900px) 80vw, 24rem" />
              <figcaption>{lagosStreet.caption}</figcaption>
            </figure>
          </div>
        </section>

        {/* 02 */}
        <section id="engineering" data-chapter="engineering" className="chapter chapter-engineering" aria-labelledby="engineering-title">
          <div className="col">
            <p className="index" data-reveal>02 / Engineering</p>
            <h2 id="engineering-title" data-lines><Lines>How a problem<>becomes a system.</></Lines></h2>
            <ol className="steps" data-stagger>
              {engineeringSteps.map((s) => (
                <li key={s.num} className="step panel">
                  <span className="step-num" aria-hidden="true">{s.num}</span>
                  <div><h3>{s.title}</h3><p>{s.text}</p><p className="evidence-line">{s.evidence}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 03 */}
        <section id="work" data-chapter="work" className="chapter chapter-work" aria-labelledby="work-title">
          <p className="index" data-reveal>03 / Selected work</p>
          <h2 id="work-title" data-lines><Lines>Things built,<>shipped, and <em>kept running.</em></></Lines></h2>
          <p className="lede" data-reveal>Production systems, internal tools and products built end to end. Every project is labelled for what it is.</p>
          <div className="showcases">{work.map((p, i) => <Showcase key={p.slug} project={p} index={i} />)}</div>
        </section>

        {/* 04 */}
        <section id="systems" data-chapter="systems" className="chapter chapter-systems" aria-labelledby="systems-title">
          <p className="index" data-reveal>04 / Systems and exploration</p>
          <h2 id="systems-title" data-lines><Lines>Where I test<>ideas that <em>don&apos;t exist yet.</em></></Lines></h2>
          <p className="lede" data-reveal>AI agents, orchestration, and low-level systems. These are hackathon builds and experiments, not production claims.</p>
          <ul className="lab" data-stagger>
            {systems.map((p, i) => (
              <li key={p.slug} className="lab-row panel">
                <span className="lab-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <div className="lab-main">
                  <p className="showcase-meta"><span className="chip">{KIND_LABEL[p.kind]}</span>{showStatus(p) && <span className="chip chip-quiet">{p.status}</span>}</p>
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                  <p className="stack">{p.stack}</p>
                </div>
                <p className="links">
                  <Link href={`/projects/${p.slug}`}>Case study <ArrowUpRight size={15} aria-hidden="true" /></Link>
                  {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer">Live <ArrowUpRight size={15} aria-hidden="true" /></a>}
                  {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noreferrer">Source <ArrowUpRight size={15} aria-hidden="true" /></a>}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* 05 */}
        <section id="experience" data-chapter="experience" className="chapter chapter-experience" aria-labelledby="experience-title">
          <p className="index" data-reveal>05 / Experience and capabilities</p>
          <h2 id="experience-title" data-lines><Lines>The formal<>version.</></Lines></h2>
          <div className="two-col">
            <div data-stagger>
              <h3 className="sub">Experience</h3>
              <ol className="roles">
                {roles.map((r) => (
                  <li key={r.role} className="panel">
                    <p className="role-period">{r.period}{r.ended && <b>{r.ended}</b>}</p>
                    <h4>{r.role}</h4>
                    <p className="role-place">{r.place}</p>
                    <p>{r.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div data-stagger>
              <h3 className="sub">Toolkit</h3>
              <dl className="toolkit panel">
                {toolkit.map((t) => <div key={t.group}><dt>{t.group}</dt><dd>{t.items}</dd></div>)}
              </dl>
              <p className="actions"><a className="btn btn-solid" href={links.resume} target="_blank" rel="noreferrer">Download resume <ArrowUpRight size={16} aria-hidden="true" /></a></p>
            </div>
          </div>
        </section>

        {/* 06 */}
        <section id="contact" data-chapter="contact" className="chapter chapter-contact" aria-labelledby="contact-title">
          <p className="index" data-reveal>06 / Contact</p>
          <h2 id="contact-title" data-lines><Lines>If something here<>made you curious,</>say hello.</Lines></h2>
          <a className="email" href={`mailto:${links.email}`} data-reveal>{links.email}<ArrowUpRight aria-hidden="true" /></a>
          <p className="actions" data-reveal>
            <CopyEmailButton email={links.email} />
            <a className="btn btn-solid" href={links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="btn" href={links.resume} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="btn" href={links.domain} target="_blank" rel="noreferrer">zaheerdev.vercel.app <ArrowUpRight size={16} aria-hidden="true" /></a>
          </p>
          <footer className="foot"><span>Musa Umaru / 2026</span><a href="#arrival">Back to the start</a></footer>
        </section>
      </main>
    </>
  );
}
