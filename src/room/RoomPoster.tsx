import { useRoom } from "./store";

const ALT = "A cosy room: a wooden desk with a monitor, an open notebook and a lamp, a shelf with a speaker and a football, a pinned note, a door ajar and a window.";

/**
 * A baked frame of the actual scene: the first thing painted, the loading state, and the fallback when
 * WebGL is missing or struggling. Same camera and lighting as the live room, so the hand-off is seamless.
 * Day and night frames both exist; CSS shows the one matching the theme, and the hidden one is never fetched (lazy).
 */
function Frame({ theme, eager }: { theme: "day" | "night"; eager: boolean }) {
  return (
    <picture className={`poster-${theme}`}>
      <source media="(max-aspect-ratio: 1/1)" srcSet={`/room/poster-portrait-${theme}.webp`} />
      <img src={`/room/poster-landscape-${theme}.webp`} width={1600} height={900} alt={ALT} fetchPriority={eager ? "high" : "low"} loading={eager ? "eager" : "lazy"} decoding="async" />
    </picture>
  );
}

export default function RoomPoster() {
  const live = useRoom((s) => s.mode === "live");
  return (
    <div className="room-poster" data-live={live ? "1" : "0"}>
      <Frame theme="night" eager />
      <Frame theme="day" eager={false} />
    </div>
  );
}
