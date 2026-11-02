"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { bindHistory } from "./nav";
import { detectWebGL, pickTier, prefersReducedMotion, readMode } from "./capabilities";
import { setRoom, useRoom } from "./store";
import RoomOverlay from "./RoomOverlay";
import RoomPoster from "./RoomPoster";
import DiscoveryPanel from "./DiscoveryPanel";

// WebGL is browser-only and heavy: never render it on the server, and only fetch it after first paint.
const RoomCanvas = dynamic(() => import("./canvas/RoomCanvas"), { ssr: false });

export default function RoomExperience() {
  const [mount, setMount] = useState<null | { still: boolean; adaptive: boolean }>(null);
  const mode = useRoom((s) => s.mode);

  useEffect(() => {
    const unbind = bindHistory();
    const q = readMode();
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setRoom({ reduced: mq.matches });
    setRoom({ reduced: prefersReducedMotion(), tier: q.tier ?? pickTier() });
    mq.addEventListener("change", onMq);
    let cancel = 0;
    if (q.off || !detectWebGL()) setRoom({ mode: "poster", reason: q.off ? "disabled" : "no-webgl" });
    else {
      const go = () => setMount({ still: q.still, adaptive: q.adaptive });
      const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      cancel = ric ? ric(go, { timeout: 1200 }) : window.setTimeout(go, 150);
    }
    return () => { unbind(); mq.removeEventListener("change", onMq); if (cancel) window.clearTimeout(cancel); };
  }, []);

  // If the canvas gives up (or never starts), tear it down so it stops consuming the GPU.
  const showCanvas = mount && mode !== "poster";

  return (
    <section id="entry" className="room-hero" aria-labelledby="opening-title" data-room-entrance data-mode={mode} data-still={mount?.still ? "1" : undefined}>
      <RoomPoster />
      {showCanvas && <RoomCanvas still={mount.still} adaptive={mount.adaptive} />}
      <RoomOverlay />
      <DiscoveryPanel />
      {mode === "pending" && mount && <p className="room-loading" role="status">waking the room</p>}
    </section>
  );
}
