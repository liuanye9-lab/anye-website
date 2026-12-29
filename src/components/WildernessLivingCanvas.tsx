import React, { useEffect, useRef, useState } from 'react';

interface Props {
  theme: 'dark' | 'light';
}

/* ============================================================================
   WEBGL2 SHADERS — Living Wilderness Engine
   Pass 1: Photographic horizon + 2.5D depth parallax + traveling grass ripples
           + valley mist + chromatic dusk-to-dawn light sweep.
   Pass 2: 2,200 GPU-instanced tapered foreground grass blades driven by
           coherent wind fronts, cursor aerodynamic wake & scroll depth dive.
   Pass 3: 48 subtle wind-borne golden meadow bokeh motes hovering over grass.
   ============================================================================ */

const BG_VERT = `#version 300 es
precision highp float;
const vec2 POS[4] = vec2[4](
  vec2(-1.0, -1.0),
  vec2( 1.0, -1.0),
  vec2(-1.0,  1.0),
  vec2( 1.0,  1.0)
);
out vec2 vUv;
void main() {
  vec2 p = POS[gl_VertexID];
  vUv = p * 0.5 + 0.5;
  vUv.y = 1.0 - vUv.y;
  gl_Position = vec4(p, 0.0, 1.0);
}
`;

const BG_FRAG = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uTexDark;
uniform sampler2D uTexLight;
uniform vec2 uRes;
uniform vec2 uImgRes;
uniform float uTime;
uniform float uLight;       // 0.0 = twilight dark, 1.0 = morning light
uniform vec2 uMouse;        // normalized -1..1
uniform float uScroll;      // 0..1

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.02 + vec2(13.1, 7.7);
    a *= 0.5;
  }
  return v;
}

vec2 coverUv(vec2 uv, vec2 viewRes, vec2 texRes, vec2 anchor) {
  float viewAspect = viewRes.x / max(viewRes.y, 1.0);
  float texAspect = texRes.x / max(texRes.y, 1.0);
  vec2 scale = vec2(1.0);
  if (viewAspect > texAspect) {
    scale.y = texAspect / viewAspect;
  } else {
    scale.x = viewAspect / texAspect;
  }
  return (uv - anchor) * scale + anchor;
}

void main() {
  float aspect = uRes.x / max(uRes.y, 1.0);
  // Keep distant running silhouettes centered on mobile, full horizon on desktop
  vec2 anchor = aspect < 0.85 ? vec2(0.66, 0.58) : vec2(0.50, 0.58);

  // Subtle scroll camera push-in + gentle living lens breath
  float breathX = sin(uTime * 0.22) * 0.0022;
  float breathY = cos(uTime * 0.17) * 0.0014;
  float zoom = 1.035 + uScroll * 0.085;
  vec2 zoomedUv = (vUv - vec2(0.5, 0.55)) / zoom + vec2(0.5, 0.55);
  zoomedUv.y -= uScroll * 0.035;

  // Base cover UV before depth parallax
  vec2 baseUv = coverUv(zoomedUv, uRes, uImgRes, anchor);

  // Depth stratification: sky = 0.0, ridge = 0.18, rolling hills = 0.55, foreground = 1.0
  float depth = smoothstep(0.45, 0.94, baseUv.y);
  vec2 camShift = vec2(
    (uMouse.x * 0.015 + breathX) * (0.22 + depth * 0.95),
    (uMouse.y * 0.009 + breathY) * (0.18 + depth * 0.72)
  );
  vec2 imgUv = baseUv - camShift;

  // Traveling prairie wind ripples strictly below the ridge line (preserves crisp distant silhouettes)
  float grassMask = smoothstep(0.58, 0.72, imgUv.y);
  float windPrimary = fbm(vec2(imgUv.x * 6.2 - uTime * 0.42, imgUv.y * 10.5 - uTime * 0.08));
  float windGust = sin(imgUv.x * 11.0 - uTime * 1.45 + imgUv.y * 4.0) * 0.5 + 0.5;
  float windDisplace = ((windPrimary - 0.5) * 0.0085 + (windGust - 0.5) * 0.0032) * grassMask;

  // Subtle slow cloud drift in upper sky
  float skyMask = 1.0 - smoothstep(0.28, 0.50, imgUv.y);
  float cloudDrift = (fbm(vec2(imgUv.x * 2.4 - uTime * 0.025, imgUv.y * 3.2)) - 0.5) * 0.004 * skyMask;

  vec2 sampleUv = clamp(imgUv + vec2(windDisplace + cloudDrift, windDisplace * 0.25), 0.002, 0.998);

  vec3 colDark = texture(uTexDark, sampleUv).rgb;
  vec3 colLight = texture(uTexLight, sampleUv).rgb;

  // Chromatic sunrise/twilight light wave sweeping outward from the horizon ridge
  float horizonDist = abs(imgUv.y - 0.54);
  float lightBlend = clamp(uLight * 1.42 - horizonDist * 0.42, 0.0, 1.0);
  lightBlend = smoothstep(0.0, 1.0, lightBlend);
  vec3 col = mix(colDark, colLight, lightBlend);

  // Golden-hour rim bloom right at the transition crest when pulling lamp cord
  float transPeak = 4.0 * uLight * (1.0 - uLight);
  float horizonGlowBand = exp(-pow((imgUv.y - 0.55) / 0.14, 2.0));
  col += vec3(0.26, 0.19, 0.09) * transPeak * horizonGlowBand * 0.65;

  // Traveling wind-crest specular sheen across the midground grass slopes
  float sheenWave = smoothstep(0.46, 0.84, windPrimary * 0.72 + windGust * 0.28);
  vec3 sheenTint = mix(vec3(0.26, 0.30, 0.22), vec3(0.32, 0.30, 0.20), lightBlend);
  col += sheenTint * sheenWave * grassMask * (0.14 + 0.08 * lightBlend);

  // Drifting highland valley mist along the mountain saddle
  float mistBand = exp(-pow((imgUv.y - 0.555) / 0.095, 2.0));
  float mistNoise1 = fbm(vec2(imgUv.x * 3.0 - uTime * 0.048, imgUv.y * 5.2 + 1.3));
  float mistNoise2 = fbm(vec2(imgUv.x * 5.4 - uTime * 0.082, imgUv.y * 7.8 - 2.1));
  float mist = smoothstep(0.36, 0.84, mistNoise1 * 0.65 + mistNoise2 * 0.35) * mistBand;
  vec3 mistColor = mix(vec3(0.34, 0.38, 0.33), vec3(0.95, 0.92, 0.86), lightBlend);
  col = mix(col, mistColor, mist * mix(0.22, 0.34, lightBlend));

  // Soft breathing horizon atmospheric sunbeam glow (subtle, poetic)
  float sunBreath = 0.85 + 0.15 * sin(uTime * 0.42);
  float sunSpot = exp(-pow((imgUv.x - 0.62) / 0.36, 2.0)) * exp(-pow((imgUv.y - 0.53) / 0.16, 2.0));
  vec3 sunTint = mix(vec3(0.18, 0.16, 0.11), vec3(0.28, 0.24, 0.16), lightBlend);
  col += sunTint * sunSpot * sunBreath * 0.38;

  // Restrained Optical Legibility Scrim in upper sky + seamless bottom canvas dissolve
  vec3 canvasDark = vec3(16.0, 18.0, 16.0) / 255.0;     // #101210 (--bg-canvas)
  vec3 canvasLight = vec3(246.0, 244.0, 239.0) / 255.0; // #F6F4EF (--bg-canvas)
  vec3 canvasCol = mix(canvasDark, canvasLight, uLight);

  float topScrim = (1.0 - smoothstep(0.0, 0.44, vUv.y)) * mix(0.46, 0.50, uLight);
  col = mix(col, canvasCol, topScrim);

  // Bottom dissolve (starts lower so foreground instanced grass shines clearly before melting into canvas)
  float bottomFade = smoothstep(0.84, 1.0, vUv.y);
  col = mix(col, canvasCol, bottomFade * 0.94);

  fragColor = vec4(col, 1.0);
}
`;

const GRASS_VERT = `#version 300 es
precision highp float;

// Per-vertex blade shape (0..9 -> 5 segments, 2 sides)
layout(location = 0) in vec2 aBladeCoord; // x: -1 or +1, y: 0..1 from root to tip

// Per-instance blade attributes
layout(location = 1) in vec4 aInstPos;    // x: ndcX (-1.15..1.15), y: baseY, z: depth (0=far..1=near), w: height
layout(location = 2) in vec4 aInstStyle;  // x: width, y: lean, z: phase, w: colorSeed

uniform float uTime;
uniform float uLight;
uniform vec2 uRes;
uniform vec2 uMouse;      // -1..1
uniform vec2 uMouseVel;   // smoothed velocity
uniform float uScroll;    // 0..1

out float vT;
out float vEdge;
out float vDepth;
out float vWind;
out float vSeed;
out float vScreenY;

void main() {
  float side = aBladeCoord.x;
  float t = aBladeCoord.y; // 0 = root, 1 = tip

  float baseX = aInstPos.x;
  float baseY = aInstPos.y;
  float depth = aInstPos.z;
  float height = aInstPos.w;
  float width = aInstStyle.x;
  float lean = aInstStyle.y;
  float phase = aInstStyle.z;
  float seed = aInstStyle.w;

  // Aspect correction so grass blades keep delicate silk-fescue proportions on both desktop & mobile
  float aspect = uRes.x / max(uRes.y, 1.0);
  float xScale = 1.0 / max(aspect, 0.72);

  // Depth parallax with cursor + forward dive on scroll
  float px = baseX - uMouse.x * (0.018 + depth * 0.068) + (baseX * uScroll * (0.05 + depth * 0.14));
  float py = baseY - uMouse.y * (0.010 + depth * 0.032) - uScroll * (0.06 + depth * 0.22);

  // Coherent traveling prairie wind waves (ocean-like rolling grass gusts)
  float gustEnvelope = 0.62 + 0.38 * sin(uTime * 0.48 - px * 1.15);
  float wavePrimary = sin(px * 3.4 - uTime * 1.55 + depth * 2.2 + phase * 0.25);
  float waveRipple  = sin(px * 8.4 - uTime * 2.85 + phase * 1.35) * 0.32;
  float windForce = (0.38 + wavePrimary * 0.56 + waveRipple * 0.26) * gustEnvelope;

  // Interactive cursor aerodynamic wake (parting the grass gently where pointer sweeps)
  vec2 bladeTipApprox = vec2(px, py + height * 0.65);
  vec2 mouseNdc = vec2(uMouse.x, -uMouse.y);
  vec2 diff = bladeTipApprox - mouseNdc;
  diff.x *= aspect * 0.68;
  float dist = length(diff);
  float wakeRadius = 0.36;
  float wakeInfluence = smoothstep(wakeRadius, 0.0, dist);
  float pushDir = sign(diff.x + 0.0001) * 0.18 + uMouseVel.x * 2.4;
  float interactiveBend = wakeInfluence * pushDir * (0.45 + 0.55 * depth);

  // Graceful wind-swept botanical cantilever arch (stiff near root, silky whip at tip)
  float bend = pow(t, 1.85) * (lean + windForce * 0.21 + interactiveBend) * height * 2.35;
  float droop = pow(t, 2.3) * abs(windForce + interactiveBend) * height * 0.18;

  // Taper width gracefully to a whisper-thin tip
  float taper = (1.0 - pow(t, 1.15));
  float halfW = width * taper * xScale;

  vec2 pos = vec2(
    px + bend * xScale + side * halfW,
    py + t * height - droop
  );

  vT = t;
  vEdge = side;
  vDepth = depth;
  vWind = clamp(windForce * 0.5 + 0.5, 0.0, 1.0);
  vSeed = seed;
  vScreenY = pos.y * 0.5 + 0.5; // 0 = bottom, 1 = top

  gl_Position = vec4(pos, 0.0, 1.0);
}
`;

const GRASS_FRAG = `#version 300 es
precision highp float;

in float vT;
in float vEdge;
in float vDepth;
in float vWind;
in float vSeed;
in float vScreenY;

uniform float uLight;

out vec4 fragColor;

void main() {
  // Film-calibrated prairie palette matched directly to twilight & morning highland photographs
  vec3 darkRoot = vec3(0.042, 0.052, 0.038);
  vec3 darkMid  = mix(vec3(0.100, 0.128, 0.086), vec3(0.148, 0.162, 0.104), vSeed);
  vec3 darkTip  = mix(vec3(0.290, 0.320, 0.225), vec3(0.455, 0.430, 0.305), vSeed * 0.65 + vWind * 0.35);

  vec3 lightRoot = vec3(0.265, 0.238, 0.135);
  vec3 lightMid  = mix(vec3(0.455, 0.410, 0.235), vec3(0.585, 0.495, 0.280), vSeed);
  vec3 lightTip  = mix(vec3(0.790, 0.695, 0.445), vec3(0.915, 0.835, 0.605), vSeed * 0.60 + vWind * 0.40);

  vec3 rootCol = mix(darkRoot, lightRoot, uLight);
  vec3 midCol  = mix(darkMid, lightMid, uLight);
  vec3 tipCol  = mix(darkTip, lightTip, uLight);

  vec3 col = mix(rootCol, midCol, smoothstep(0.0, 0.56, vT));
  col = mix(col, tipCol, smoothstep(0.50, 1.0, vT));

  // Subtle botanical mid-rib highlight & anti-aliased edge feathering (eliminates hard CG polygon look)
  float edgeSoft = smoothstep(1.0, 0.28, abs(vEdge));
  float centerRib = 1.0 - 0.16 * abs(vEdge);
  col *= centerRib;

  // Sunlit/moonlit wind-wave specular sheen on swaying upper tips
  vec3 rimTint = mix(vec3(0.20, 0.19, 0.13), vec3(0.28, 0.23, 0.12), uLight);
  col += rimTint * pow(vT, 2.1) * vWind * (0.40 + 0.40 * vDepth);

  // Atmospheric aerial perspective: distant blades dissolve naturally into the photographed meadow
  vec3 haze = mix(vec3(0.115, 0.132, 0.098), vec3(0.68, 0.63, 0.46), uLight);
  col = mix(haze, col, 0.48 + 0.52 * vDepth);

  // Seamless dissolve into --bg-canvas along the very bottom edge (0..0.15)
  vec3 canvasCol = mix(vec3(16.0, 18.0, 16.0) / 255.0, vec3(246.0, 244.0, 239.0) / 255.0, uLight);
  float bottomBlend = smoothstep(0.02, 0.15, vScreenY);
  col = mix(canvasCol, col, bottomBlend);

  float depthAlpha = 0.36 + 0.64 * smoothstep(0.0, 0.55, vDepth);
  float alpha = smoothstep(0.0, 0.18, vT) * edgeSoft * depthAlpha;
  alpha *= smoothstep(0.0, 0.08, vScreenY);

  fragColor = vec4(col, alpha);
}
`;

const MOTE_VERT = `#version 300 es
precision highp float;

layout(location = 0) in vec4 aMote; // x: seedX, y: seedY, z: speed, w: size

uniform float uTime;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform float uScroll;

out float vAlpha;

void main() {
  float sx = aMote.x;
  float sy = aMote.y;
  float spd = aMote.z;
  float sz = aMote.w;

  // Drift lazily rightward on the prairie breeze, wrapping cleanly
  float x = fract(sx + uTime * (0.018 + spd * 0.022)) * 2.2 - 1.1;
  float bob = sin(uTime * (0.7 + spd * 0.9) + sx * 19.0) * 0.045;
  // Keep motes strictly over the lower grassland & warm horizon mist, clear of sky & typography
  float y = mix(-0.82, -0.08, sy) + bob - uScroll * 0.18;

  // Subtle parallax with pointer
  x -= uMouse.x * (0.025 + spd * 0.035);
  y -= uMouse.y * 0.016;

  float twinkle = 0.55 + 0.45 * sin(uTime * (1.2 + spd * 1.4) + sy * 27.0);
  float edgeFade = smoothstep(-1.08, -0.82, x) * (1.0 - smoothstep(0.82, 1.08, x));
  float bottomFade = smoothstep(-0.92, -0.68, y);
  vAlpha = twinkle * edgeFade * bottomFade;

  float dpr = clamp(uRes.x / 1280.0, 0.75, 1.5);
  gl_PointSize = sz * dpr;
  gl_Position = vec4(x, y, 0.0, 1.0);
}
`;

const MOTE_FRAG = `#version 300 es
precision highp float;

in float vAlpha;
uniform float uLight;

out vec4 fragColor;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float soft = pow(1.0 - d * 2.0, 2.2);

  vec3 darkMote = vec3(0.88, 0.87, 0.70);   // warm twilight glint
  vec3 lightMote = vec3(0.99, 0.96, 0.84);  // sunlit meadow pollen
  vec3 col = mix(darkMote, lightMote, uLight);

  fragColor = vec4(col, soft * vAlpha * mix(0.42, 0.52, uLight));
}
`;

function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

function linkProgram(gl: WebGL2RenderingContext, vsSrc: string, fsSrc: string): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

function createPlaceholderTexture(gl: WebGL2RenderingContext, rgba: [number, number, number, number]) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(rgba));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  return tex;
}

// Deterministic fast PRNG so grass layout is consistent & artistic every load
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const WildernessLivingCanvas: React.FC<Props> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<'dark' | 'light'>(theme);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });
    if (!gl) return;

    const bgProg = linkProgram(gl, BG_VERT, BG_FRAG);
    const grassProg = linkProgram(gl, GRASS_VERT, GRASS_FRAG);
    const moteProg = linkProgram(gl, MOTE_VERT, MOTE_FRAG);
    if (!bgProg || !grassProg || !moteProg) return;

    // ------------------------------------------------------------------
    // 1. Background quad VAO + Dual Textures
    // ------------------------------------------------------------------
    const bgVao = gl.createVertexArray();
    const texDark = createPlaceholderTexture(gl, [18, 20, 17, 255]);
    const texLight = createPlaceholderTexture(gl, [246, 244, 239, 255]);
    let imgW = 1344;
    let imgH = 756;
    let loadedCount = 0;

    const loadTex = (url: string, tex: WebGLTexture | null) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
      img.onload = () => {
        if (!tex) return;
        imgW = img.naturalWidth || 1344;
        imgH = img.naturalHeight || 756;
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        loadedCount += 1;
        if (loadedCount >= 2) {
          setWebglReady(true);
        }
      };
    };
    loadTex('/images/wilderness-twilight.jpg', texDark);
    loadTex('/images/wilderness-morning.jpg', texLight);

    // ------------------------------------------------------------------
    // 2. Instanced Foreground Grass Field (back-to-front depth sorted)
    // ------------------------------------------------------------------
    const isMobile = window.innerWidth < 768;
    const BLADE_COUNT = isMobile ? 1850 : 3800;
    const SEGMENTS = 6;
    const bladeVerts = new Float32Array((SEGMENTS + 1) * 2 * 2);
    let ptr = 0;
    for (let i = 0; i <= SEGMENTS; i++) {
      const t = i / SEGMENTS;
      bladeVerts[ptr++] = -1.0;
      bladeVerts[ptr++] = t;
      bladeVerts[ptr++] = 1.0;
      bladeVerts[ptr++] = t;
    }

    const rand = mulberry32(20260828);
    const instPos = new Float32Array(BLADE_COUNT * 4);
    const instStyle = new Float32Array(BLADE_COUNT * 4);

    for (let i = 0; i < BLADE_COUNT; i++) {
      // Sorted back-to-front: depth 0.0 -> 1.0
      const depth = i / (BLADE_COUNT - 1);
      const x = (rand() * 2.28) - 1.14;
      // Organic natural hillside contour + wild prairie tuft clusters (zero flat horizon seam)
      const hillSlope = 0.095 * x + 0.032 * Math.sin(x * 2.4 + 0.5);
      const tuftCluster = 0.74 + 0.26 * Math.sin(x * 5.2 + 0.9) + 0.16 * Math.sin(x * 12.7 - 0.4);
      const isTallStalk = rand() > 0.86 ? 1.38 : 1.0;

      const baseY = -0.60 - depth * 0.48 + hillSlope * (1.0 - depth * 0.55) + (rand() - 0.5) * 0.08;
      const height = (0.085 + depth * 0.21) * (0.68 + rand() * 0.55) * tuftCluster * isTallStalk;
      // Silky fine fescue blades (half previous thickness -> zero spiky polygon feel)
      const width = (0.0024 + depth * 0.0042) * (0.72 + rand() * 0.56);
      const lean = (rand() - 0.28) * 0.38; // natural wind-swept rightward arch
      const phase = rand() * Math.PI * 2.0;
      const colorSeed = rand();

      instPos[i * 4 + 0] = x;
      instPos[i * 4 + 1] = baseY;
      instPos[i * 4 + 2] = depth;
      instPos[i * 4 + 3] = height;

      instStyle[i * 4 + 0] = width;
      instStyle[i * 4 + 1] = lean;
      instStyle[i * 4 + 2] = phase;
      instStyle[i * 4 + 3] = colorSeed;
    }

    const grassVao = gl.createVertexArray();
    gl.bindVertexArray(grassVao);

    const bladeBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bladeBuf);
    gl.bufferData(gl.ARRAY_BUFFER, bladeVerts, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const posBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, instPos, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(1, 1);

    const styleBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, styleBuf);
    gl.bufferData(gl.ARRAY_BUFFER, instStyle, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(2, 1);

    // ------------------------------------------------------------------
    // 3. Subtle Meadow Wind Bokeh Motes
    // ------------------------------------------------------------------
    const MOTE_COUNT = isMobile ? 28 : 48;
    const moteData = new Float32Array(MOTE_COUNT * 4);
    for (let i = 0; i < MOTE_COUNT; i++) {
      moteData[i * 4 + 0] = rand();
      moteData[i * 4 + 1] = rand();
      moteData[i * 4 + 2] = rand();
      moteData[i * 4 + 3] = 3.0 + rand() * 5.2;
    }
    const moteVao = gl.createVertexArray();
    gl.bindVertexArray(moteVao);
    const moteBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, moteBuf);
    gl.bufferData(gl.ARRAY_BUFFER, moteData, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);

    gl.bindVertexArray(null);

    // Uniform locations
    const uBg = {
      texDark: gl.getUniformLocation(bgProg, 'uTexDark'),
      texLight: gl.getUniformLocation(bgProg, 'uTexLight'),
      res: gl.getUniformLocation(bgProg, 'uRes'),
      imgRes: gl.getUniformLocation(bgProg, 'uImgRes'),
      time: gl.getUniformLocation(bgProg, 'uTime'),
      light: gl.getUniformLocation(bgProg, 'uLight'),
      mouse: gl.getUniformLocation(bgProg, 'uMouse'),
      scroll: gl.getUniformLocation(bgProg, 'uScroll'),
    };
    const uGrass = {
      time: gl.getUniformLocation(grassProg, 'uTime'),
      light: gl.getUniformLocation(grassProg, 'uLight'),
      res: gl.getUniformLocation(grassProg, 'uRes'),
      mouse: gl.getUniformLocation(grassProg, 'uMouse'),
      mouseVel: gl.getUniformLocation(grassProg, 'uMouseVel'),
      scroll: gl.getUniformLocation(grassProg, 'uScroll'),
    };
    const uMote = {
      time: gl.getUniformLocation(moteProg, 'uTime'),
      res: gl.getUniformLocation(moteProg, 'uRes'),
      mouse: gl.getUniformLocation(moteProg, 'uMouse'),
      scroll: gl.getUniformLocation(moteProg, 'uScroll'),
      light: gl.getUniformLocation(moteProg, 'uLight'),
    };

    // ------------------------------------------------------------------
    // 4. Live State, Resize, Pointer Wake, Scroll & Visibility Pause
    // ------------------------------------------------------------------
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 1;
    let height = 1;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2.0);
      width = Math.max(1, Math.round(rect.width * dpr));
      height = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
    };
    resize();

    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let mouseVelX = 0;
    let mouseVelY = 0;
    let lastRawX = 0;
    let lastRawY = 0;
    let hasPointer = false;
    let targetScroll = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight || 900)));
    let scrollVal = targetScroll;
    let lightVal = themeRef.current === 'light' ? 1.0 : 0.0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.height <= 0 || e.clientY > rect.bottom + 80) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetMouseX = Math.max(-1, Math.min(1, nx));
      targetMouseY = Math.max(-1, Math.min(1, ny));
      if (hasPointer) {
        mouseVelX = Math.max(-0.35, Math.min(0.35, mouseVelX + (targetMouseX - lastRawX) * 0.48));
        mouseVelY = Math.max(-0.35, Math.min(0.35, mouseVelY + (targetMouseY - lastRawY) * 0.48));
      }
      lastRawX = targetMouseX;
      lastRawY = targetMouseY;
      hasPointer = true;
    };

    const onPointerLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
      hasPointer = false;
    };

    const onScroll = () => {
      const vh = window.innerHeight || 900;
      targetScroll = Math.min(1, Math.max(0, window.scrollY / vh));
    };

    let isInView = true;
    const io = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true;
        if (isInView && !document.hidden && !prefersReduced && rafId === null) {
          lastTs = performance.now();
          rafId = window.requestAnimationFrame(render);
        }
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    let simTime = 0;
    let lastTs = performance.now();
    let rafId: number | null = null;

    const drawFrame = () => {
      gl.disable(gl.DEPTH_TEST);
      gl.disable(gl.BLEND);

      // Pass 1: Living Photographic Horizon + Wind Ripples + Mist + Dusk/Dawn Sweep
      gl.useProgram(bgProg);
      gl.bindVertexArray(bgVao);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texDark);
      gl.uniform1i(uBg.texDark, 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, texLight);
      gl.uniform1i(uBg.texLight, 1);
      gl.uniform2f(uBg.res, width, height);
      gl.uniform2f(uBg.imgRes, imgW, imgH);
      gl.uniform1f(uBg.time, simTime);
      gl.uniform1f(uBg.light, lightVal);
      gl.uniform2f(uBg.mouse, mouseX, mouseY);
      gl.uniform1f(uBg.scroll, scrollVal);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      // Pass 2: 2,200 GPU-Instanced Windblown Foreground Grass Blades
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(grassProg);
      gl.bindVertexArray(grassVao);
      gl.uniform1f(uGrass.time, simTime);
      gl.uniform1f(uGrass.light, lightVal);
      gl.uniform2f(uGrass.res, width, height);
      gl.uniform2f(uGrass.mouse, mouseX, mouseY);
      gl.uniform2f(uGrass.mouseVel, mouseVelX, mouseVelY);
      gl.uniform1f(uGrass.scroll, scrollVal);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEGMENTS + 1) * 2, BLADE_COUNT);

      // Pass 3: Subtle Wind-Borne Meadow Bokeh Motes
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      gl.useProgram(moteProg);
      gl.bindVertexArray(moteVao);
      gl.uniform1f(uMote.time, simTime);
      gl.uniform2f(uMote.res, width, height);
      gl.uniform2f(uMote.mouse, mouseX, mouseY);
      gl.uniform1f(uMote.scroll, scrollVal);
      gl.uniform1f(uMote.light, lightVal);
      gl.drawArrays(gl.POINTS, 0, MOTE_COUNT);

      gl.bindVertexArray(null);
    };

    const render = (now: number) => {
      rafId = null;
      if (document.hidden || !isInView) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      simTime += dt;

      // Smooth inertial interpolation
      const targetLight = themeRef.current === 'light' ? 1.0 : 0.0;
      lightVal += (targetLight - lightVal) * Math.min(1, dt * 2.4);
      mouseX += (targetMouseX - mouseX) * Math.min(1, dt * 4.2);
      mouseY += (targetMouseY - mouseY) * Math.min(1, dt * 4.2);
      mouseVelX *= Math.pow(0.08, dt);
      mouseVelY *= Math.pow(0.08, dt);
      scrollVal += (targetScroll - scrollVal) * Math.min(1, dt * 8.0);

      drawFrame();

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const onVisChange = () => {
      if (document.hidden) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (isInView && !prefersReduced && rafId === null) {
        lastTs = performance.now();
        rafId = window.requestAnimationFrame(render);
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisChange);

    // Kick off loop (or draw one crisp still frame for prefers-reduced-motion)
    drawFrame();
    if (!prefersReduced) {
      rafId = window.requestAnimationFrame(render);
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisChange);
      gl.deleteBuffer(bladeBuf);
      gl.deleteBuffer(posBuf);
      gl.deleteBuffer(styleBuf);
      gl.deleteBuffer(moteBuf);
      gl.deleteVertexArray(bgVao);
      gl.deleteVertexArray(grassVao);
      gl.deleteVertexArray(moteVao);
      gl.deleteTexture(texDark);
      gl.deleteTexture(texLight);
      gl.deleteProgram(bgProg);
      gl.deleteProgram(grassProg);
      gl.deleteProgram(moteProg);
    };
  }, []);

  const isDark = theme === 'dark';

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none select-none overflow-hidden"
    >
      {/* Instant FCP photographic fallback (also serves non-WebGL2 devices & reduced-motion) */}
      <img
        src="/images/wilderness-twilight.jpg"
        alt=""
        draggable={false}
        className={`absolute inset-0 w-full h-full object-cover object-[66%_58%] sm:object-[50%_58%] transition-opacity duration-700 ease-out ${
          isDark ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <img
        src="/images/wilderness-morning.jpg"
        alt=""
        draggable={false}
        className={`absolute inset-0 w-full h-full object-cover object-[66%_58%] sm:object-[50%_58%] transition-opacity duration-700 ease-out ${
          isDark ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Real-time WebGL2 Living Prairie Canvas (fades in seamlessly once both textures upload) */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 w-full h-full block transition-opacity duration-500 ease-out ${
          webglReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
