/**
 * Custom GLSL WebGL Shaders for Cinema 4D / After Effects Atmosphere:
 *  1. Volumetric God-Ray / Light-Beam Shader (additive depth-faded light shafts)
 *  2. Bokeh Depth-of-Field 3D Particle Shader (soft circle-of-confusion + twinkle)
 *  3. Holographic 3D Point-Cloud Relief Shader (for the 11,624-dot portrait)
 *  4. Animated Architectural Energy Floor Grid Shader (infinite perspective horizon)
 */

export const VOLUMETRIC_BEAM_VERT = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewPos;

void main() {
  vUv = uv;
  vNormal = normalize(normalMatrix * normal);
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vViewPos = -mvPos.xyz;
  gl_Position = projectionMatrix * mvPos;
}
`;

export const VOLUMETRIC_BEAM_FRAG = /* glsl */ `
uniform float uTime;
uniform vec3 uColor;
uniform float uOpacity;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewPos;

void main() {
  // Soft fresnel edge attenuation so cones feel volumetric, never hard polygons
  vec3 viewDir = normalize(vViewPos);
  float edge = pow(abs(dot(normalize(vNormal), viewDir)), 1.65);
  // Top-to-bottom beam falloff + subtle drifting caustic shimmer
  float verticalFade = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.08, vUv.y);
  float rays = 0.72 + 0.28 * sin(vUv.x * 26.0 + uTime * 1.4) * cos(vUv.x * 13.0 - uTime * 0.9);
  float alpha = edge * verticalFade * rays * uOpacity;
  gl_FragColor = vec4(uColor, alpha);
}
`;

export const BOKEH_PARTICLE_VERT = /* glsl */ `
attribute float aSize;
attribute float aSeed;
attribute vec3 aColor;

uniform float uTime;
uniform float uPixelRatio;
uniform float uFocusDist;

varying vec3 vColor;
varying float vBlur;
varying float vAlpha;

void main() {
  vColor = aColor;
  vec3 pos = position;
  pos.y += sin(uTime * 0.55 + aSeed * 19.0) * 0.35;
  pos.x += cos(uTime * 0.42 + aSeed * 11.0) * 0.28;

  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  float dist = max(1.0, -mvPos.z);

  // Depth of Field circle of confusion
  float coc = clamp(abs(dist - uFocusDist) / 9.5, 0.0, 1.0);
  vBlur = coc;

  float twinkle = 0.65 + 0.35 * sin(uTime * 2.8 + aSeed * 31.4);
  vAlpha = twinkle * (1.0 - smoothstep(18.0, 34.0, dist)) * (1.0 - coc * 0.45);

  float pointSize = aSize * (1.0 + coc * 2.4) * (240.0 / dist) * uPixelRatio;
  gl_PointSize = clamp(pointSize, 2.0, 72.0);
  gl_Position = projectionMatrix * mvPos;
}
`;

export const BOKEH_PARTICLE_FRAG = /* glsl */ `
varying vec3 vColor;
varying float vBlur;
varying float vAlpha;

void main() {
  vec2 uv = gl_PointCoord - vec2(0.5);
  float r = length(uv);
  if (r > 0.5) discard;

  // Sharp core when in focus, creamy bokeh disc with bright rim when defocused
  float sharp = exp(-r * r * 22.0);
  float bokehDisc = smoothstep(0.5, 0.36, r) * (0.55 + 0.45 * smoothstep(0.2, 0.43, r));
  float mask = mix(sharp, bokehDisc * 0.72, vBlur);

  gl_FragColor = vec4(vColor, mask * vAlpha);
}
`;

export const PORTRAIT_CLOUD_VERT = /* glsl */ `
attribute float aIntensity;
attribute vec3 aScatter;
attribute float aDelay;

uniform float uProgress;
uniform float uTime;
uniform float uScanY;

varying float vIntensity;
varying float vScanGlow;
varying float vAlpha;

void main() {
  float p = clamp((uProgress - aDelay) / max(0.001, 1.0 - aDelay), 0.0, 1.0);
  // Smooth cubic ease-out
  float e = 1.0 - pow(1.0 - p, 3.0);

  vec3 pos = mix(aScatter, position, e);
  // Subtle volumetric breathing in Z
  pos.z += sin(pos.y * 2.2 + uTime * 2.4) * 0.04 * e;

  float scanDist = abs(pos.y - uScanY);
  vScanGlow = exp(-scanDist * scanDist * 6.5);
  vIntensity = aIntensity;
  vAlpha = smoothstep(0.0, 0.25, e) * (0.45 + 0.55 * aIntensity);

  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  float dist = max(1.0, -mvPos.z);
  gl_PointSize = clamp((1.6 + aIntensity * 2.4 + vScanGlow * 2.2) * (10.5 / dist), 1.4, 9.5);
  gl_Position = projectionMatrix * mvPos;
}
`;

export const PORTRAIT_CLOUD_FRAG = /* glsl */ `
varying float vIntensity;
varying float vScanGlow;
varying float vAlpha;

void main() {
  vec2 uv = gl_PointCoord - vec2(0.5);
  float r = length(uv);
  if (r > 0.5) discard;
  float soft = smoothstep(0.5, 0.12, r);
  vec3 baseCol = mix(vec3(0.24, 0.56, 1.0), vec3(0.95, 0.98, 1.0), vIntensity);
  vec3 col = mix(baseCol, vec3(0.45, 0.92, 1.0), vScanGlow * 0.85);
  gl_FragColor = vec4(col, soft * vAlpha);
}
`;

export const FLOOR_GRID_VERT = /* glsl */ `
varying vec3 vWorldPos;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const FLOOR_GRID_FRAG = /* glsl */ `
uniform float uTime;
uniform float uSpeed;
uniform vec3 uGridColor;
uniform float uOpacity;

varying vec3 vWorldPos;

void main() {
  vec2 coord = vec2(vWorldPos.x * 0.7, vWorldPos.z * 0.7 + uTime * uSpeed);
  vec2 grid = abs(fract(coord - 0.5) - 0.5) / fwidth(coord);
  float line = 1.0 - min(min(grid.x, grid.y), 1.0);

  // Subtle major subdivision highlight every 4 units
  vec2 majorCoord = coord * 0.25;
  vec2 majorGrid = abs(fract(majorCoord - 0.5) - 0.5) / fwidth(majorCoord);
  float majorLine = 1.0 - min(min(majorGrid.x, majorGrid.y), 1.0);

  float dist = length(vWorldPos.xz);
  float fade = exp(-dist * 0.085);

  float pulse = 0.72 + 0.28 * sin(vWorldPos.z * 0.45 + uTime * 3.5);
  vec3 col = mix(uGridColor, vec3(0.45, 0.85, 1.0), majorLine * 0.7);
  float alpha = (line * 0.35 + majorLine * 0.65) * fade * pulse * uOpacity;

  gl_FragColor = vec4(col, alpha);
}
`;
