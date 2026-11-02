import { useEffect, useMemo } from "react";
import { createMaterials, MatsContext } from "./materials";
import { RoomShell } from "./RoomShell";
import { Desk, Chair, Shelf, Plant } from "./Furniture";
import { Computer, Notebook, Lamp, DeskDressing } from "./DeskObjects";
import { PinnedNote, WallScraps, ShelfItems, Door, WindowAssembly, Curtains } from "./WallObjects";
import { RoomLighting } from "./RoomLighting";
import type { Tier } from "../config";

/** Scene composition. Everything is procedural geometry + generated textures, so swapping a part for a GLB later touches one component. */
export function RoomScene({ tier }: { tier: Tier }) {
  const { m, dispose } = useMemo(() => createMaterials(), []);
  useEffect(() => dispose, [dispose]);
  return (
    <MatsContext.Provider value={m}>
      <RoomLighting tier={tier} />
      <RoomShell />
      <Desk />
      <Chair />
      <Shelf />
      <Computer />
      <Notebook />
      <Lamp />
      <DeskDressing />
      <PinnedNote />
      <WallScraps />
      <ShelfItems />
      <Door />
      <WindowAssembly />
      <Curtains />
      <Plant position={[-2.1, 0, -2.1]} scale={1.0} />
      <Plant position={[2.3, 0.0, -0.3]} scale={0.8} />
    </MatsContext.Provider>
  );
}
