"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { CHAPTERS } from "./chapters";
import { useExperience } from "./hooks";
import { links } from "@/content/site";

export default function ChapterNav() {
  const active = useExperience((s) => s.active);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    menu.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); button.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { root.style.overflow = ""; document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="topbar">
        <a className="wordmark" href="#arrival" aria-label="Musa Umaru, back to the start">MUSA<span>.</span></a>
        <nav className="topnav" aria-label="Chapters">
          {CHAPTERS.map((c, i) => (
            <a key={c.id} href={`#${c.id}`} aria-current={active === i ? "location" : undefined}>
              <span>{String(i).padStart(2, "0")}</span>{c.label}
            </a>
          ))}
        </nav>
        <div className="topactions">
          <a className="pill" href={links.resume} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={14} aria-hidden="true" /></a>
          <button ref={button} className="menu-button" type="button" aria-expanded={open} aria-controls="chapter-menu" onClick={() => setOpen((v) => !v)}>
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}<span>{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </header>

      <nav id="chapter-menu" ref={menu} className="sheet" aria-label="Chapters" hidden={!open}>
        <ol>
          {CHAPTERS.map((c, i) => (
            <li key={c.id}>
              <a href={`#${c.id}`} aria-current={active === i ? "location" : undefined} onClick={() => setOpen(false)}>
                <span>{String(i).padStart(2, "0")}</span>{c.label}
              </a>
            </li>
          ))}
        </ol>
        <a className="sheet-resume" href={links.resume} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={16} aria-hidden="true" /></a>
      </nav>

      <nav className="rail" aria-label="Progress">
        <span className="rail-track" aria-hidden="true"><i /></span>
        <ol>
          {CHAPTERS.map((c, i) => (
            <li key={c.id}>
              <a href={`#${c.id}`} aria-current={active === i ? "location" : undefined} aria-label={`${String(i).padStart(2, "0")} ${c.label}`}>
                <b aria-hidden="true">{c.label}</b><i aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
