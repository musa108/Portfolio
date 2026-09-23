"use client";

import { useEffect } from "react";

export default function RoomMotion() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;
    document.documentElement.classList.add("motion-ready");

    const revealItems = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const revealObserver = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          revealObserver.unobserve(entry.target);
        }
      }),
      { threshold: 0.14, rootMargin: "0px 0px -8%" },
    );
    revealItems.forEach((item) => revealObserver.observe(item));

    const steps = Array.from(document.querySelectorAll<HTMLElement>("[data-process-step]"));
    const processObserver = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.target.classList.toggle("is-active", entry.isIntersecting)),
      { threshold: 0.72 },
    );
    steps.forEach((step) => processObserver.observe(step));

    const parallaxItems = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let frame = 0;
    const updateParallax = () => {
      frame = 0;
      parallaxItems.forEach((item) => {
        const bounds = item.getBoundingClientRect();
        const center = bounds.top + bounds.height / 2;
        const distance = (center - window.innerHeight / 2) / window.innerHeight;
        item.style.setProperty("--drift", `${Math.max(-14, Math.min(14, distance * -18)).toFixed(2)}px`);
      });
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(updateParallax); };
    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const entrance = document.querySelector<HTMLElement>("[data-room-entrance]");
    let pointerFrame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const updatePointer = () => {
      pointerFrame = 0;
      entrance?.style.setProperty("--pointer-x", `${pointerX.toFixed(3)}`);
      entrance?.style.setProperty("--pointer-y", `${pointerY.toFixed(3)}`);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!entrance || event.pointerType === "touch") return;
      const bounds = entrance.getBoundingClientRect();
      pointerX = (event.clientX - bounds.left) / bounds.width - .5;
      pointerY = (event.clientY - bounds.top) / bounds.height - .5;
      if (!pointerFrame) pointerFrame = window.requestAnimationFrame(updatePointer);
    };
    const onPointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
      if (!pointerFrame) pointerFrame = window.requestAnimationFrame(updatePointer);
    };
    entrance?.addEventListener("pointermove", onPointerMove);
    entrance?.addEventListener("pointerleave", onPointerLeave);

    return () => {
      document.documentElement.classList.remove("motion-ready");
      revealObserver.disconnect();
      processObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      entrance?.removeEventListener("pointermove", onPointerMove);
      entrance?.removeEventListener("pointerleave", onPointerLeave);
      if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
    };
  }, []);

  return null;
}
