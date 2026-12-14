import * as THREE from "three";

const vertexShader = /* glsl */ `
  attribute vec3 aS1; attribute vec3 aS2; attribute vec3 aS3;
  attribute vec3 aS4; attribute vec3 aS5; attribute vec3 aS6;
  attribute float aSeed;
  uniform float uChapter;
  uniform float uTime;
  uniform float uScale;
  uniform float uSize;
  uniform float uMotion;
  uniform vec3 uAccent;
  uniform vec3 uAccent2;
  uniform vec3 uInk;
  varying vec3 vColor;
  varying float vAlpha;

  vec3 shapeFor(float k) {
    return position * step(abs(k - 0.0), 0.5) + aS1 * step(abs(k - 1.0), 0.5) + aS2 * step(abs(k - 2.0), 0.5)
         + aS3 * step(abs(k - 3.0), 0.5) + aS4 * step(abs(k - 4.0), 0.5) + aS5 * step(abs(k - 5.0), 0.5)
         + aS6 * step(abs(k - 6.0), 0.5);
  }

  void main() {
    float f = floor(uChapter);
    float t = uChapter - f;
    // Each point leaves a little earlier or later than its neighbours, so forms dissolve and re-gather.
    float lt = smoothstep(aSeed * 0.35, 0.65 + aSeed * 0.35, t);
    vec3 a = shapeFor(f);
    vec3 b = shapeFor(min(f + 1.0, 6.0));
    vec3 p = mix(a, b, lt);

    float swirl = sin(3.14159265 * lt) * uMotion;
    p += vec3(sin(aSeed * 40.0 + uTime * 0.6), cos(aSeed * 53.0 + uTime * 0.5), sin(aSeed * 31.0 + uTime * 0.4)) * swirl * 1.1;
    p += vec3(sin(uTime * 0.35 + aSeed * 30.0), cos(uTime * 0.3 + aSeed * 20.0), sin(uTime * 0.4 + aSeed * 10.0)) * 0.05 * uMotion;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = max(1.0, uSize * (0.55 + aSeed * 0.95) * uScale / -mv.z);

    vec3 c = mix(uAccent, uAccent2, step(aSeed, 0.34));
    c = mix(c, uInk, step(0.93, aSeed));
    vColor = c;
    vAlpha = mix(0.92, 0.3, clamp((-mv.z - 7.0) / 7.0, 0.0, 1.0));
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(vColor, vAlpha * smoothstep(0.5, 0.28, d));
  }
`;

export function createParticleMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uChapter: { value: 0 },
      uTime: { value: 0 },
      uScale: { value: 800 },
      uSize: { value: 0.034 },
      uMotion: { value: 1 },
      uAccent: { value: new THREE.Vector3() },
      uAccent2: { value: new THREE.Vector3() },
      uInk: { value: new THREE.Vector3(0.082, 0.075, 0.18) },
    },
  });
}

export function createParticleGeometry(shapes: Float32Array[], seeds: Float32Array): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(shapes[0], 3));
  for (let k = 1; k < shapes.length; k++) g.setAttribute(`aS${k}`, new THREE.BufferAttribute(shapes[k], 3));
  g.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
  // Points move far from their first-shape bounds; culling by that box would drop them.
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 8);
  return g;
}
