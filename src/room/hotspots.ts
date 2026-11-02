import type { Pose, Vec3 } from "./config";

export type HotspotId = "computer" | "notebook" | "note" | "window" | "music" | "united" | "lamp" | "door";

export type Hotspot = {
  id: HotspotId;
  /** Short label shown on hover / focus. */
  label: string;
  /** Accessible name for the button. */
  aria: string;
  /** World-space anchor for the marker and label. */
  anchor: Vec3;
  /** Short travel toward the object when its panel is open. */
  focus: Pose;
  /** Horizontal side of the screen the panel occupies on wide viewports. */
  title: string;
};

export const hotspots: Hotspot[] = [
  { id: "computer", label: "Things I've made", aria: "Open the computer: things I've made", title: "Things I've made", anchor: [-0.3, 1.1, -2.22], focus: { pos: [-0.25, 1.25, 0.1], look: [-0.4, 1.02, -2.3] } },
  { id: "notebook", label: "Sketchbook", aria: "Open the notebook: sketchbook", title: "Sketchbook", anchor: [0.33, 0.8, -1.98], focus: { pos: [0.55, 1.5, -0.35], look: [0.3, 0.8, -1.98] } },
  { id: "note", label: "How I think", aria: "Open the pinned note: how I think", title: "How I think", anchor: [-1.02, 1.5, -2.47], focus: { pos: [-0.75, 1.5, -0.75], look: [-1.25, 1.42, -2.45] } },
  { id: "window", label: "A little about me", aria: "Open the window: a little about me", title: "A little about me", anchor: [2.56, 1.55, -1.6], focus: { pos: [0.7, 1.5, -0.4], look: [2.5, 1.5, -1.6] } },
  { id: "music", label: "Music", aria: "Open the speaker: music", title: "Music", anchor: [-0.02, 1.76, -2.34], focus: { pos: [0.15, 1.68, -0.9], look: [-0.15, 1.7, -2.3] } },
  { id: "united", label: "Manchester United", aria: "Open the football: Manchester United", title: "Manchester United", anchor: [0.4, 1.76, -2.34], focus: { pos: [0.35, 1.68, -0.9], look: [0.1, 1.68, -2.3] } },
  { id: "lamp", label: "The thought", aria: "Open the desk lamp: a thought", title: "The thought", anchor: [0.31, 1.17, -2.2], focus: { pos: [0.8, 1.4, -0.2], look: [0.3, 1.0, -2.2] } },
  { id: "door", label: "Get in touch", aria: "Open the door: get in touch", title: "Get in touch", anchor: [-2.56, 1.1, -0.1], focus: { pos: [0.4, 1.45, 1.5], look: [-2.5, 1.05, -0.1] } },
];

export const hotspotById = (id: string | null) => hotspots.find((h) => h.id === id) ?? null;
