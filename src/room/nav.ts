import { getRoom, setRoom } from "./store";
import { hotspotById } from "./hotspots";

/**
 * Panel state lives in the URL hash (#/room/<id>) so browser back/forward, refresh and shared links
 * behave predictably and never fight Next's router. Entries we create carry `roomPanel` in history.state,
 * so "close" can pop our own entry (Back closes, Forward reopens) instead of stacking new ones.
 * Note: Next 14 patches pushState/replaceState and requires an object for `state`, never null.
 */
const PREFIX = "#/room/";
const base = () => window.location.pathname + window.location.search;
const state = () => ({ ...(window.history.state ?? {}) });

export const readHash = () => {
  if (typeof window === "undefined") return null;
  const h = window.location.hash;
  if (!h.startsWith(PREFIX)) return null;
  const id = h.slice(PREFIX.length);
  return hotspotById(id) ? id : null;
};

export function syncFromHash() {
  const id = readHash();
  setRoom({ panel: id, ...(id ? { entered: true } : {}) });
}

export function openPanel(id: string) {
  if (!hotspotById(id) || getRoom().panel === id) return;
  const was = getRoom().panel;
  if (was) window.history.replaceState({ ...state(), roomPanel: true }, "", `${base()}${PREFIX}${id}`);
  else window.history.pushState({ ...state(), roomPanel: true }, "", `${base()}${PREFIX}${id}`);
  setRoom({ entered: true, hovered: null, panel: id });
}

export function closePanel() {
  if (!getRoom().panel) return;
  if (window.history.state?.roomPanel) { window.history.back(); setRoom({ panel: null }); return; }
  window.history.replaceState(state(), "", base());
  setRoom({ panel: null });
}

export function bindHistory() {
  const sync = () => syncFromHash();
  window.addEventListener("hashchange", sync);
  window.addEventListener("popstate", sync);
  syncFromHash();
  return () => { window.removeEventListener("hashchange", sync); window.removeEventListener("popstate", sync); };
}
