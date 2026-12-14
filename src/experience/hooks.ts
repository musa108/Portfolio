"use client";

import { useSyncExternalStore } from "react";
import { experience, type Snapshot } from "./controller";

/** Subscribes to low-frequency experience state (active chapter, render mode). Never changes per frame. */
export function useExperience<T>(select: (s: Snapshot) => T): T {
  return useSyncExternalStore(
    experience.subscribe,
    () => select(experience.getSnapshot()),
    () => select(experience.getServerSnapshot()),
  );
}
