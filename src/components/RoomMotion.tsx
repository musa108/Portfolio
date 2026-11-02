"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const TARGETS = "[data-reveal],[data-lines],[data-stagger],[data-draw]";

/**
 * Site-wide motion. Re-runs on every route change (the layout persists across navigations, the page DOM does not).
 * Everything here is progressive: without JS, or with reduced motion, content is simply visible.
 */
export default function RoomMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { root.classList.remove("motion-ready"); return; }
    root.classList.add("motion-ready");

    /* reveal on enter; anything already on screen reveals right after first paint so the entrance still plays */
    const items = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-revealed"); io.unobserve(e.target); } }),
      { threshold: 0.12, rootMargin: "0px 0px -6%" },
    );
    items.forEach((el) => io.observe(el));

    /* process steps light up as they pass through */
    const steps = Array.from(document.querySelectorAll<HTMLElement>("[data-process-step]"));
    const stepIo = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("is-active", e.isIntersecting)), { threshold: 0.72 });
    steps.forEach((s) => stepIo.observe(s));

    /* scroll progress + gentle parallax, one rAF-throttled pass */
    const par = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let raf = 0;
    const frame = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll-p", max > 0 ? (window.scrollY / max).toFixed(4) : "0");
      par.forEach((el) => {
        const b = el.getBoundingClientRect();
        const d = (b.top + b.height / 2 - window.innerHeight / 2) / window.innerHeight;
        el.style.setProperty("--drift", `${Math.max(-14, Math.min(14, d * -18)).toFixed(2)}px`);
      });
    };
    const onScroll = () => { if (!raf) raf = window.requestAnimationFrame(frame); };
    frame();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect(); stepIo.disconnect();
      window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return null;
}
