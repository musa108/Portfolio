import * as THREE from "three";
import { createContext, useContext } from "react";
import * as T from "./textures";

const std = (color: string, rough = 0.7, metal = 0, extra: THREE.MeshStandardMaterialParameters = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });

/** Builds every texture + material once. `dispose()` releases GPU resources on unmount. */
export function createMaterials() {
  const tex: THREE.Texture[] = [];
  const keep = <X extends THREE.Texture>(t: X) => (tex.push(t), t);

  const floorMap = keep(T.floorTexture());
  const plaster = keep(T.plasterTexture());
  const oakMap = keep(T.woodTexture("#c8a06b", 3, [1, 1]));
  const walnutMap = keep(T.woodTexture("#7a5236", 9, [1, 1]));
  const notebook = keep(T.notebookTexture());
  const note = keep(T.noteTexture());
  const screen = keep(T.screenTexture());
  const keys = keep(T.keyboardTexture());
  const ball = keep(T.footballTexture());
  const sky = keep(T.skyTexture());
  const skyNight = keep(T.skyNightTexture());
  const rug = keep(T.rugTexture());
  const blob = keep(T.blobTexture());

  const m = {
    plaster: std("#ffffff", 0.95, 0, { map: plaster }),
    floor: std("#ffffff", 0.52, 0, { map: floorMap, bumpMap: floorMap, bumpScale: 0.6 }),
    ceiling: std("#f1e8d6", 1),
    oak: std("#ffffff", 0.55, 0, { map: oakMap, bumpMap: oakMap, bumpScale: 0.3 }),
    walnut: std("#ffffff", 0.5, 0, { map: walnutMap }),
    cream: std("#efe6d2", 0.7),
    olivePaint: std("#8d935f", 0.6),
    fabric: std("#8a8f5f", 1),
    charcoal: std("#2a2724", 0.45),
    screen: new THREE.MeshStandardMaterial({ color: "#16130f", roughness: 0.3, emissive: "#ffffff", emissiveMap: screen, emissiveIntensity: 0.8 }),
    keyTop: std("#ffffff", 0.7, 0, { map: keys }),
    keyBody: std("#d8cdb6", 0.6),
    paper: std("#ebe0c8", 1),
    pages: std("#e9dec5", 1, 0, { map: notebook }),
    cover: std("#a9553d", 0.8),
    noteMat: std("#ffffff", 0.95, 0, { map: note }),
    lampMetal: std("#3a332d", 0.4, 0.55),
    shade: std("#b8553a", 0.6, 0, { emissive: "#ff8a3c", emissiveIntensity: 0.28, side: THREE.DoubleSide }),
    bulb: new THREE.MeshBasicMaterial({ color: "#ffe2b0", toneMapped: false }),
    mug: std("#c9674a", 0.4),
    brass: std("#b88a3e", 0.35, 0.85),
    scarf: std("#b3322b", 1),
    scarfStripe: std("#f1ead8", 1),
    ball: std("#ffffff", 0.45, 0, { map: ball }),
    speaker: std("#6f4c35", 0.6),
    speakerCone: std("#1f1b18", 0.5),
    pot: std("#b9654a", 0.8),
    soil: std("#3b2a1c", 1),
    leaf: std("#6f7e45", 0.7),
    rug: std("#ffffff", 1, 0, { map: rug }),
    curtain: std("#e8d9ba", 1, 0, { side: THREE.DoubleSide }),
    skyMat: new THREE.MeshBasicMaterial({ map: sky, toneMapped: false }),
    skyNightMat: new THREE.MeshBasicMaterial({ map: skyNight, toneMapped: false, transparent: true, opacity: 0, depthWrite: false }),
    hall: new THREE.MeshBasicMaterial({ color: "#ffd8a0", toneMapped: false }),
    blob: new THREE.MeshBasicMaterial({ map: blob, transparent: true, depthWrite: false, opacity: 0.9 }),
    books: ["#6e7a52", "#b3563f", "#d8c08a", "#4b5a63", "#8a5a3b", "#c9a36a"].map((c) => std(c, 0.8)),
  };

  const dispose = () => {
    tex.forEach((t) => t.dispose());
    Object.values(m).forEach((v) => (Array.isArray(v) ? v.forEach((x) => x.dispose()) : v.dispose()));
  };
  return { m, dispose };
}

export type Mats = ReturnType<typeof createMaterials>["m"];
export const MatsContext = createContext<Mats | null>(null);
export const useMats = () => {
  const v = useContext(MatsContext);
  if (!v) throw new Error("MatsContext missing");
  return v;
};
