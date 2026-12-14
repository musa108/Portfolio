"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const TARGETS = "[data-reveal],[data-lines],[data-stagger]";

/**
 * Adds `is-in` to marked elements as they enter the viewport. Purely progressive: the head script only enables
 * hiding when motion is allowed, and CSS reveals everything after a failsafe delay if this never runs.
 */
export default function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) { root.classList.remove("motion-ready"); return; }
    root.classList.add("motion-ready");
    const items = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
      { threshold: 0.12, rootMargin: "0px 0px -6%" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
