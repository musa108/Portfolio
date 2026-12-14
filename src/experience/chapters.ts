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

export const INK = "#15132e";

export const CHAPTERS: readonly Chapter[] = [
  { id: "arrival", label: "Arrival", bg: "#f7efdd", accent: "#e8431f", accent2: "#f2a33a", glow: "#ffd9a0", glowAt: [78, 34],
    offset: { wide: [2.6, 0.1], narrow: [0, 2.4] }, scale: { wide: 1, narrow: 0.72 }, cameraZ: 10, cameraY: 0.2, yaw: 0 },
  { id: "perspective", label: "Perspective", bg: "#ffddbd", accent: "#d9486b", accent2: "#f08a4b", glow: "#fff0d6", glowAt: [24, 58],
    offset: { wide: [-2.9, -0.1], narrow: [0, 2.6] }, scale: { wide: 0.95, narrow: 0.66 }, cameraZ: 9.2, cameraY: 0, yaw: 0.6 },
  { id: "engineering", label: "Engineering", bg: "#d4e8f7", accent: "#2447e0", accent2: "#19a7ce", glow: "#f2fbff", glowAt: [72, 42],
    offset: { wide: [3, 0], narrow: [0, 2.6] }, scale: { wide: 0.92, narrow: 0.62 }, cameraZ: 10.4, cameraY: 0.5, yaw: 0.35 },
  { id: "work", label: "Work", bg: "#fbe58f", accent: "#e5531b", accent2: "#7a3fe0", glow: "#fff7c9", glowAt: [62, 46],
    offset: { wide: [3.5, 0.3], narrow: [0, 2.2] }, scale: { wide: 0.88, narrow: 0.6 }, cameraZ: 11, cameraY: 0.2, yaw: -0.55 },
  { id: "systems", label: "Systems", bg: "#c6ebd6", accent: "#0e9f6e", accent2: "#2447e0", glow: "#f0fff7", glowAt: [74, 50],
    offset: { wide: [3, -0.1], narrow: [0, 2.6] }, scale: { wide: 1, narrow: 0.64 }, cameraZ: 9.6, cameraY: 0, yaw: 0.2 },
  { id: "experience", label: "Experience", bg: "#e4d8fa", accent: "#6b3fd8", accent2: "#e8431f", glow: "#ffffff", glowAt: [50, 30],
    offset: { wide: [2.9, -0.6], narrow: [0, 2.8] }, scale: { wide: 0.9, narrow: 0.58 }, cameraZ: 10.6, cameraY: 1.4, yaw: 0 },
  { id: "contact", label: "Contact", bg: "#ffc9b3", accent: "#e8431f", accent2: "#ffb020", glow: "#fff1e0", glowAt: [50, 58],
    offset: { wide: [3.2, 0], narrow: [0, 1.2] }, scale: { wide: 1, narrow: 0.75 }, cameraZ: 9.6, cameraY: 0, yaw: 0 },
] as const;

export const CHAPTER_COUNT = CHAPTERS.length;
