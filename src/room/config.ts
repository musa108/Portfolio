/** Shared constants for the room. World units are metres; -z runs into the room. */
export type Vec3 = [number, number, number];
export type Tier = "high" | "medium" | "low";

export const ROOM = { minX: -2.6, maxX: 2.6, minZ: -2.5, maxZ: 2.5, height: 2.8 } as const;

export type Pose = { pos: Vec3; look: Vec3 };

/** Camera poses. `arrival` is the poster frame; `explore` is where "Enter the room" settles. */
export const POSES = {
  landscape: {
    arrival: { pos: [1.3, 1.5, 1.75], look: [-0.1, 1.0, -2.1] } as Pose,
    explore: { pos: [1.0, 1.47, 1.2], look: [-0.1, 1.0, -2.1] } as Pose,
    vFov: 35,
    designAspect: 16 / 9,
  },
  portrait: {
    arrival: { pos: [0.55, 1.48, 1.3], look: [-0.25, 1.1, -2.1] } as Pose,
    explore: { pos: [0.35, 1.44, 0.7], look: [-0.25, 1.1, -2.1] } as Pose,
    vFov: 58,
    designAspect: 0.56,
  },
} as const;

/** Look-around limits relative to the pose's own heading, in degrees. */
export const LIMITS = { yaw: 66, pitchUp: 24, pitchDown: 30 } as const;

export const TIERS: Record<Tier, { dpr: number; shadow: number; antialias: boolean }> = {
  high: { dpr: 2, shadow: 2048, antialias: true },
  medium: { dpr: 1.5, shadow: 1024, antialias: true },
  low: { dpr: 1, shadow: 512, antialias: false },
};
