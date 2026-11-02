"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, RotateCcw } from "lucide-react";
import { hotspots, hotspotById } from "./hotspots";
import { closePanel, openPanel } from "./nav";
import { bridge, getRoom, setRoom, useRoom } from "./store";
import { posterSpots } from "./posterSpots";

/** Where a (u,v) point of a `cover`-fitted image lands inside a box. */
const cover = (u: number, v: number, iw: number, ih: number, bw: number, bh: number) => {
  const s = Math.max(bw / iw, bh / ih);
  return [(bw - iw * s) / 2 + u * iw * s, (bh - ih * s) / 2 + v * ih * s] as const;
};

export default function RoomOverlay() {
  const entered = useRoom((s) => s.entered);
  const panel = useRoom((s) => s.panel);
  const mode = useRoom((s) => s.mode);
  const hov = useRoom((s) => s.hovered ?? s.panel);
  const view = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const index = useRef<HTMLElement>(null);

  /* Marker positions: before/without WebGL they come from the baked poster; once live the camera drives them. */
  useEffect(() => {
    const host = view.current; if (!host || mode === "live") return;
    const place = () => {
      const r = host.getBoundingClientRect();
      const kind = r.width / r.height < 1 ? "portrait" : "landscape";
      const P = posterSpots[kind];
      for (const h of hotspots) {
        const el = bridge.markers.get(h.id); const uv = P.spots[h.id];
        if (!el) continue;
        if (!uv) { el.dataset.off = "1"; continue; }
        const [x, y] = cover(uv[0], uv[1], P.w, P.h, r.width, r.height);
        el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`; el.dataset.off = x < 0 || y < 0 || x > r.width || y > r.height ? "1" : "0";
        if (bridge.label && getRoom().hovered === h.id) bridge.label.style.transform = el.style.transform;
      }
    };
    place();
    const ro = new ResizeObserver(place); ro.observe(host);
    const unsub = setInterval(place, 400); // label follows hover in poster mode; cheap and bounded
    return () => { ro.disconnect(); clearInterval(unsub); };
  }, [mode, entered]);

  /* Escape always closes an open panel, with or without WebGL. */
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape" && getRoom().panel) closePanel(); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  /* Tell the camera how much of the frame the overlay covers, so the room stays centred in what's visible. */
  useEffect(() => {
    const measure = () => {
      const wide = window.matchMedia("(min-width: 901px)").matches;
      const ins = { left: 0, right: 0, top: 0, bottom: 0 };
      const p = document.querySelector<HTMLElement>(".room-panel");
      if (p) { const r = p.getBoundingClientRect(); if (wide) ins.right = r.width; else ins.bottom = r.height; }
      else if (!wide && intro.current) { ins.bottom = intro.current.getBoundingClientRect().height; }
      if (!wide && !p && entered && index.current) ins.bottom = index.current.getBoundingClientRect().height;
      Object.assign(bridge.inset, ins);
    };
    measure();
    const ro = new ResizeObserver(measure);
    [intro.current, index.current, document.querySelector(".room-panel")].forEach((e) => e && ro.observe(e));
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 60);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); clearTimeout(t); };
  }, [entered, panel]);

  const onKey = (e: React.KeyboardEvent) => {
    const k = e.key; const n = bridge.nudge;
    if (k === "ArrowLeft") n.yaw -= 0.07; else if (k === "ArrowRight") n.yaw += 0.07;
    else if (k === "ArrowUp") n.pitch += 0.04; else if (k === "ArrowDown") n.pitch -= 0.04;
    else if (k === "Home" || k === "r" || k === "R") bridge.resetTick++;
    else return;
    e.preventDefault(); if (!getRoom().entered) setRoom({ entered: true });
  };

  const enter = () => {
    // the card's controls are about to disappear; hand keyboard focus to the room itself, synchronously,
    // so a slow frame can never move it again after the visitor's next keypress
    view.current?.focus({ preventScroll: true });
    setRoom({ entered: true });
  };

  const label = hotspotById(hov)?.label ?? "";

  return (
    <div className="room-ui" data-entered={entered ? "1" : "0"} data-panel={panel ? "1" : "0"} data-mode={mode}>
      <div className="room-view" ref={view} tabIndex={0} role="group" aria-label="The room. Use the arrow keys to look around, Home to reset the view, Tab to move between objects." onKeyDown={onKey}>
        {hotspots.map((h) => (
          <button
            key={h.id}
            ref={(el) => { if (el) bridge.markers.set(h.id, el); else bridge.markers.delete(h.id); }}
            className="room-marker"
            data-on={panel === h.id ? "1" : "0"}
            aria-label={h.aria}
            tabIndex={entered ? 0 : -1}
            onClick={() => openPanel(h.id)}
            onMouseEnter={() => getRoom().entered && setRoom({ hovered: h.id })}
            onMouseLeave={() => getRoom().hovered === h.id && setRoom({ hovered: null })}
            onFocus={() => setRoom({ hovered: h.id })}
            onBlur={() => getRoom().hovered === h.id && setRoom({ hovered: null })}
          ><span aria-hidden="true" /></button>
        ))}
        <div className="room-label" ref={(el) => { bridge.label = el; }} data-show={label && entered && !panel ? "1" : "0"} aria-hidden="true"><span>{label}</span></div>
      </div>

      <div className="room-intro" ref={intro} data-collapsed={entered ? "1" : "0"}>
        <p className="room-eyebrow">a room in my head <span>- Lagos, Nigeria</span></p>
        <h1 id="opening-title">Musa Umaru.</h1>
        <div className="room-intro-more">
          <p className="room-lede">I spend a lot of time inside my head.</p>
          <p className="room-sub">This is a little of what happens in there.</p>
          <div className="room-intro-actions">
            <button className="room-enter" onClick={enter}>Enter the room <ArrowDown size={15} aria-hidden /></button>
            <a className="room-skip" href="#work">or skip to the work</a>
          </div>
        </div>
      </div>

      <div className="room-dock">
        <div className="room-hud" data-show={entered && !panel ? "1" : "0"}>
          <p className="room-hint">Look around. Find something interesting.</p>
          <div className="room-actions">
            <button onClick={() => { bridge.resetTick++; closePanel(); }}><RotateCcw size={14} aria-hidden /> reset view</button>
            <a href="#work"><ArrowDown size={14} aria-hidden /> leave the room</a>
          </div>
        </div>

        <nav className="room-index" ref={index} aria-label="Everything in the room" data-show={entered ? "1" : "0"}>
          <ul>
            {hotspots.map((h) => (
              <li key={h.id}><button aria-current={panel === h.id ? "true" : undefined} onClick={() => openPanel(h.id)}>{h.label}</button></li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
