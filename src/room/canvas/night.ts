import { getTheme } from "@/lib/theme";

/**
 * 0 = day, 1 = night. Written once per frame by RoomLighting (damped toward the site theme)
 * and read imperatively by anything that needs to follow it. Never React state.
 */
export const night = { value: 0, target: 0, screenI: 0.8 };

export const syncNightToTheme = (snap: boolean) => {
  night.target = getTheme() === "dark" ? 1 : 0;
  if (snap) night.value = night.target;
};
