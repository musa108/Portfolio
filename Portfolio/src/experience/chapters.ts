/**
 * Chapter registry: the single source of truth for chapter order, palette,
 * composition and camera. Scene, CSS atmosphere and navigation all read from here.
 */
export const CHAPTER_IDS = ["arrival", "perspective", "engineering", "work", "systems", "experience", "contact"] as const;
export type ChapterId = (typeof CHAPTER_IDS)[number];

export type Vec2 = readonly [number, number];

export type Chapter = {
  id: ChapterId;
  /** Short label for navigation. */
  label: string;
  /** Page background: always a light, luminous tone. */
  bg: string;
  /** Primary particle / emphasis colour. */
  accent: string;
  /** Secondary particle colour. */
  accent2: string;
  /** Colour of the soft light source behind the content. */
  glow: string;
  /** Light source position as a percentage of the viewport. */
  glowAt: Vec2;
  /** Where the 3D form sits (world units) on wide and narrow screens. */
  offset: { wide: Vec2; narrow: Vec2 };
  /** Uniform scale of the form on wide and narrow screens. */
  scale: { wide: number; narrow: number };
  /** Camera distance and height. */
  cameraZ: number;
  cameraY: number;
  /** Base rotation of the form around the vertical axis (radians). */
  yaw: number;
};

export const INK = "#f8fafc";

export const CHAPTERS: readonly Chapter[] = [
  { id: "arrival", label: "Arrival", bg: "#090b10", accent: "#ff5c39", accent2: "#ffb347", glow: "#3b1712", glowAt: [78, 34],
    offset: { wide: [2.6, 0.1], narrow: [0, 2.4] }, scale: { wide: 1, narrow: 0.72 }, cameraZ: 10, cameraY: 0.2, yaw: 0 },
  { id: "perspective", label: "Perspective", bg: "#0d0a12", accent: "#ff4d79", accent2: "#ff9e5e", glow: "#36142e", glowAt: [24, 58],
    offset: { wide: [-2.9, -0.1], narrow: [0, 2.6] }, scale: { wide: 0.95, narrow: 0.66 }, cameraZ: 9.2, cameraY: 0, yaw: 0.6 },
  { id: "engineering", label: "Engineering", bg: "#080d16", accent: "#3b82f6", accent2: "#22d3ee", glow: "#102a4c", glowAt: [72, 42],
    offset: { wide: [3, 0], narrow: [0, 2.6] }, scale: { wide: 0.92, narrow: 0.62 }, cameraZ: 10.4, cameraY: 0.5, yaw: 0.35 },
  { id: "work", label: "Work", bg: "#0e0b08", accent: "#f59e0b", accent2: "#a855f7", glow: "#33210d", glowAt: [62, 46],
    offset: { wide: [3.5, 0.3], narrow: [0, 2.2] }, scale: { wide: 0.88, narrow: 0.6 }, cameraZ: 11, cameraY: 0.2, yaw: -0.55 },
  { id: "systems", label: "Systems", bg: "#07100d", accent: "#10b981", accent2: "#38bdf8", glow: "#0d3328", glowAt: [74, 50],
    offset: { wide: [3, -0.1], narrow: [0, 2.6] }, scale: { wide: 1, narrow: 0.64 }, cameraZ: 9.6, cameraY: 0, yaw: 0.2 },
  { id: "experience", label: "Experience", bg: "#0c0914", accent: "#8b5cf6", accent2: "#f43f5e", glow: "#261545", glowAt: [50, 30],
    offset: { wide: [2.9, -0.6], narrow: [0, 2.8] }, scale: { wide: 0.9, narrow: 0.58 }, cameraZ: 10.6, cameraY: 1.4, yaw: 0 },
  { id: "contact", label: "Contact", bg: "#0a090d", accent: "#ff5c39", accent2: "#fbbf24", glow: "#361812", glowAt: [50, 58],
    offset: { wide: [3.2, 0], narrow: [0, 1.2] }, scale: { wide: 1, narrow: 0.75 }, cameraZ: 9.6, cameraY: 0, yaw: 0 },
] as const;

export const CHAPTER_COUNT = CHAPTERS.length;
