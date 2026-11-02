import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { LIMITS, POSES, type Pose } from "../config";
import { hotspots, hotspotById } from "../hotspots";
import { bridge, getRoom } from "../store";

const rad = THREE.MathUtils.degToRad;
const damp = (a: number, b: number, lambda: number, dt: number) => a + (b - a) * (1 - Math.exp(-lambda * dt));
const heading = (p: Pose) => {
  const dx = p.look[0] - p.pos[0], dy = p.look[1] - p.pos[1], dz = p.look[2] - p.pos[2];
  return { yaw: Math.atan2(dx, -dz), pitch: Math.atan2(dy, Math.hypot(dx, dz)) };
};
const lerpPose = (a: Pose, b: Pose, t: number): Pose => ({
  pos: [a.pos[0] + (b.pos[0] - a.pos[0]) * t, a.pos[1] + (b.pos[1] - a.pos[1]) * t, a.pos[2] + (b.pos[2] - a.pos[2]) * t],
  look: [a.look[0] + (b.look[0] - a.look[0]) * t, a.look[1] + (b.look[1] - a.look[1]) * t, a.look[2] + (b.look[2] - a.look[2]) * t],
});

/**
 * Standing-in-the-room look rig, not a free-fly camera: the position barely moves, the head turns
 * within hard limits, and a short dolly happens only when an object is opened. Visitor input always
 * outranks ambient drift. `still` freezes everything for deterministic captures and tests.
 */
export function RoomCamera({ still, onReady }: { still: boolean; onReady: () => void }) {
  const { camera, gl, size, invalidate } = useThree();
  const cam = camera as THREE.PerspectiveCamera;
  const S = useRef({
    yawOff: 0, pitchOff: 0, drag: false, lx: 0, ly: 0, lastInput: -100, enter: 0, focus: 0,
    px: 0, py: 0, ptrX: 0, ptrY: 0, shiftX: 0, shiftY: 0, frames: 0, reset: 0, cls: "landscape" as "landscape" | "portrait", first: true,
    focusPose: null as Pose | null, ready: false,
  });
  const v = useRef({ p: new THREE.Vector3(), q: new THREE.Euler(0, 0, 0, "YXZ") });

  /* ---- input ---- */
  useEffect(() => {
    const el = gl.domElement; const s = S.current;
    const hFov = () => 2 * Math.atan(Math.tan(rad(cam.fov) / 2) * cam.aspect);
    const down = (e: PointerEvent) => {
      if (e.button !== 0 || getRoom().panel) return;
      s.drag = true; s.lx = e.clientX; s.ly = e.clientY; s.lastInput = performance.now() / 1000;
      el.setPointerCapture?.(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        const r = el.getBoundingClientRect();
        s.px = ((e.clientX - r.left) / r.width) * 2 - 1; s.py = ((e.clientY - r.top) / r.height) * 2 - 1;
      }
      if (!s.drag) return;
      const dx = e.clientX - s.lx, dy = e.clientY - s.ly; s.lx = e.clientX; s.ly = e.clientY;
      s.yawOff -= dx * (hFov() / el.clientWidth);
      if (e.pointerType !== "touch") s.pitchOff += dy * (rad(cam.fov) / el.clientHeight);
      s.lastInput = performance.now() / 1000;
      document.body.style.cursor = "grabbing";
    };
    const up = (e: PointerEvent) => { s.drag = false; el.releasePointerCapture?.(e.pointerId); if (document.body.style.cursor === "grabbing") document.body.style.cursor = ""; };
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    const leave = () => { s.px = 0; s.py = 0; };
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); el.removeEventListener("pointerleave", leave); };
  }, [gl, cam]);

  useFrame((state, dtRaw) => {
    const s = S.current; const dt = Math.min(dtRaw, 0.05);
    const room = getRoom(); const reduced = room.reduced || still;
    const now = state.clock.elapsedTime;
    const W = size.width, H = size.height, aspect = W / H;

    /* pose class by aspect */
    const cls = aspect < 1 ? "portrait" : "landscape";
    const P = POSES[cls];
    if (s.cls !== cls) { s.cls = cls; s.first = true; }

    const k = (lambda: number) => (reduced || s.first ? 1e3 : lambda);
    s.enter = damp(s.enter, room.entered ? 1 : 0, k(1.6), dt);
    const hs = room.panel ? hotspotById(room.panel) : null;
    if (hs) s.focusPose = hs.focus;
    s.focus = damp(s.focus, hs ? 1 : 0, k(2.4), dt);
    if (!hs && s.focus < 0.002) s.focusPose = null;

    /* nudges + reset */
    if (bridge.nudge.yaw || bridge.nudge.pitch) { s.yawOff += bridge.nudge.yaw; s.pitchOff += bridge.nudge.pitch; bridge.nudge.yaw = bridge.nudge.pitch = 0; s.lastInput = now; }
    if (bridge.resetTick !== s.reset) { s.reset = bridge.resetTick; s.yawOff = 0; s.pitchOff = 0; }
    const lim = { yaw: rad(LIMITS.yaw), up: rad(LIMITS.pitchUp), down: rad(LIMITS.pitchDown) };
    s.yawOff = THREE.MathUtils.clamp(s.yawOff, -lim.yaw, lim.yaw);
    s.pitchOff = THREE.MathUtils.clamp(s.pitchOff, -lim.down, lim.up);

    /* ambient motion: only when idle, never while focused, never under reduced motion */
    const idle = reduced ? 0 : THREE.MathUtils.clamp((now - s.lastInput - 2.5) / 3, 0, 1) * (1 - s.focus);
    const ptr = reduced || !room.entered ? 0 : 1;
    s.ptrX = damp(s.ptrX, s.px * ptr, 3, dt); s.ptrY = damp(s.ptrY, s.py * ptr, 3, dt);
    const driftYaw = (Math.sin(now * 0.11) * 0.012 + Math.sin(now * 0.047 + 1.3) * 0.008) * idle;
    const driftPitch = Math.sin(now * 0.09 + 1) * 0.005 * idle;
    const driftX = Math.sin(now * 0.07) * 0.04 * idle;

    /* base pose: arrival → explore, then the visitor's look offsets */
    const base = lerpPose(P.arrival, P.explore, s.enter);
    const hb = heading(base);
    const yawB = hb.yaw + s.yawOff + driftYaw - s.ptrX * 0.02 * (1 - s.focus);
    const pitchB = hb.pitch + s.pitchOff + driftPitch - s.ptrY * 0.012 * (1 - s.focus);
    let yaw = yawB, pitch = pitchB; const pos = new THREE.Vector3(base.pos[0] + driftX + s.ptrX * 0.05 * (1 - s.focus), base.pos[1], base.pos[2]);
    if (s.focusPose && s.focus > 0) {
      const fp = s.focusPose; const hf = heading(fp);
      yaw = yawB + (hf.yaw - yawB) * s.focus; pitch = pitchB + (hf.pitch - pitchB) * s.focus;
      pos.set(pos.x + (fp.pos[0] - pos.x) * s.focus, pos.y + (fp.pos[1] - pos.y) * s.focus, pos.z + (fp.pos[2] - pos.z) * s.focus);
    }

    /* lens: "cover" fit around the pose's design aspect, so the live frame matches the poster */
    const vf0 = rad(P.vFov);
    const vf = aspect >= P.designAspect ? 2 * Math.atan(Math.tan(vf0 / 2) * (P.designAspect / aspect)) : vf0;
    const fov = THREE.MathUtils.radToDeg(vf);
    if (Math.abs(cam.fov - fov) > 1e-4 || cam.aspect !== aspect) { cam.fov = fov; cam.aspect = aspect; }

    cam.position.copy(pos);
    v.current.q.set(pitch, -yaw, 0);
    cam.quaternion.setFromEuler(v.current.q);

    /* keep the room centred in whatever the overlay is not covering */
    const ins = bridge.inset;
    const tx = (ins.left - ins.right) / 2, ty = (ins.top - ins.bottom) / 2;
    s.shiftX = damp(s.shiftX, tx, k(3), dt); s.shiftY = damp(s.shiftY, ty, k(3), dt);
    if (Math.abs(s.shiftX) > 0.5 || Math.abs(s.shiftY) > 0.5) cam.setViewOffset(W, H, -s.shiftX, -s.shiftY, W, H); else cam.clearViewOffset();
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    s.first = false;

    /* project markers + label into the overlay (direct DOM writes; no React) */
    const vec = v.current.p; const hov = room.hovered ?? room.panel;
    for (const h of hotspots) {
      const el = bridge.markers.get(h.id); if (!el) continue;
      vec.set(...h.anchor).project(cam);
      const off = vec.z > 1 || vec.z < -1 || Math.abs(vec.x) > 1.02 || Math.abs(vec.y) > 1.02;
      const x = (vec.x * 0.5 + 0.5) * W, y = (-vec.y * 0.5 + 0.5) * H;
      el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
      el.dataset.off = off ? "1" : "0";
      if (bridge.label && hov === h.id) { bridge.label.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`; bridge.label.dataset.off = off ? "1" : "0"; }
    }

    if (!s.ready && ++s.frames >= 4) { s.ready = true; onReady(); }
    if (still && s.frames < 8) invalidate(); // deterministic capture: settle a few frames, then stop rendering
  });

  return null;
}

