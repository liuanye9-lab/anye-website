import React, { useEffect, useRef, useState } from 'react';
import { PageId } from '../content/siteData';

interface Props {
  theme: 'dark' | 'light';
  activePage: PageId;
}

interface PageCamera {
  panX: number;
  pitchY: number;
  zoom: number;
  baseVeil: number;
  grassVis: number;
}

/**
 * Each of the 7 pages lives at a distinct spatial coordinate along ONE continuous
 * endless prairie. Navigating between pages glides the WebGL2 camera smoothly across
 * the steppe without ever flashing, resetting, or cutting to a flat void.
 */
const PAGE_CAMERA: Record<PageId, PageCamera> = {
  home: { panX: 0.0, pitchY: 0.0, zoom: 1.03, baseVeil: 0.0, grassVis: 1.0 },
  works: { panX: 0.24, pitchY: -0.022, zoom: 1.08, baseVeil: 0.56, grassVis: 0.72 },
  articles: { panX: 0.48, pitchY: -0.048, zoom: 1.06, baseVeil: 0.68, grassVis: 0.46 },
  notes: { panX: 0.66, pitchY: -0.018, zoom: 1.10, baseVeil: 0.58, grassVis: 0.68 },
  uses: { panX: 0.84, pitchY: 0.012, zoom: 1.08, baseVeil: 0.56, grassVis: 0.72 },
  friends: { panX: 1.02, pitchY: -0.012, zoom: 1.05, baseVeil: 0.52, grassVis: 0.76 },
  about: { panX: 1.20, pitchY: -0.026, zoom: 1.07, baseVeil: 0.58, grassVis: 0.68 },
};

/* ============================================================================
   WEBGL2 SHADERS — Persistent Continuous Running Prairie Engine
   - Fixed root-level world layer behind every section & every page.
   - Seamless MIRRORED_REPEAT horizon panning synced to native scroll + page shifts,
     so scrolling feels like running smoothly across an endless grassland.
   - GPU-instanced foreground grass blades wrap & glide in multi-depth parallax
     driven by scroll velocity, traveling wind fronts, and cursor aerodynamic wake.
   - Dynamic atmospheric reading veil deepens smoothly behind content cards so
     APCA legibility stays crisp while the living steppe breathes continuously.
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
uniform float uJourney;     // continuous horizontal prairie travel (page pan + scroll stride)
uniform float uPitchY;      // subtle vertical camera framing per page/scroll
uniform float uZoom;        // camera zoom depth
uniform float uVeil;        // dynamic reading atmospheric veil (0.0 open Hero -> 0.68 long-form reading)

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
  vec2 anchor = aspect < 0.85 ? vec2(0.66, 0.58) : vec2(0.50, 0.58);

  // Subtle living lens breath + continuous journey forward zoom & elevation glide
  float breathX = sin(uTime * 0.22) * 0.0020;
  float breathY = cos(uTime * 0.17) * 0.0012;
  vec2 zoomedUv = (vUv - vec2(0.5, 0.55)) / uZoom + vec2(0.5, 0.55);
  zoomedUv.y += uPitchY;

  vec2 baseUv = coverUv(zoomedUv, uRes, uImgRes, anchor);

  // Depth stratification: sky glides slower, midground hills medium, foreground fastest (true running parallax!)
  float depth = smoothstep(0.42, 0.94, baseUv.y);
  float runShiftX = uJourney * (0.14 + depth * 0.34);

  vec2 camShift = vec2(
    (uMouse.x * 0.014 + breathX) * (0.22 + depth * 0.92),
    (uMouse.y * 0.008 + breathY) * (0.18 + depth * 0.68)
  );
  vec2 imgUv = vec2(baseUv.x + runShiftX - camShift.x, baseUv.y - camShift.y);

  // Traveling prairie wind ripples below the ridge line
  float grassMask = smoothstep(0.58, 0.72, imgUv.y);
  float windPrimary = fbm(vec2(imgUv.x * 6.2 - uTime * 0.42, imgUv.y * 10.5 - uTime * 0.08));
  float windGust = sin(imgUv.x * 11.0 - uTime * 1.45 + imgUv.y * 4.0) * 0.5 + 0.5;
  float windDisplace = ((windPrimary - 0.5) * 0.0080 + (windGust - 0.5) * 0.0030) * grassMask;

  // Gentle cloud drift in upper sky
  float skyMask = 1.0 - smoothstep(0.28, 0.50, imgUv.y);
  float cloudDrift = (fbm(vec2(imgUv.x * 2.4 - uTime * 0.025, imgUv.y * 3.2)) - 0.5) * 0.004 * skyMask;

  // Horizontal UV uses GL_MIRRORED_REPEAT (endless seamless steppe!), vertical stays safely clamped
  vec2 sampleUv = vec2(
    imgUv.x + windDisplace + cloudDrift,
    clamp(imgUv.y + windDisplace * 0.25, 0.003, 0.997)
  );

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
  vec3 sheenTint = mix(vec3(0.25, 0.29, 0.21), vec3(0.32, 0.30, 0.20), lightBlend);
  col += sheenTint * sheenWave * grassMask * (0.13 + 0.08 * lightBlend);

  // Drifting highland valley mist along the mountain saddle
  float mistBand = exp(-pow((imgUv.y - 0.555) / 0.095, 2.0));
  float mistNoise1 = fbm(vec2(imgUv.x * 3.0 - uTime * 0.048, imgUv.y * 5.2 + 1.3));
  float mistNoise2 = fbm(vec2(imgUv.x * 5.4 - uTime * 0.082, imgUv.y * 7.8 - 2.1));
  float mist = smoothstep(0.36, 0.84, mistNoise1 * 0.65 + mistNoise2 * 0.35) * mistBand;
  vec3 mistColor = mix(vec3(0.34, 0.38, 0.33), vec3(0.95, 0.92, 0.86), lightBlend);
  col = mix(col, mistColor, mist * mix(0.20, 0.32, lightBlend));

  // Soft breathing atmospheric sunbeam glow
  float sunBreath = 0.86 + 0.14 * sin(uTime * 0.42);
  float sunSpot = exp(-pow((fract(imgUv.x) - 0.62) / 0.38, 2.0)) * exp(-pow((imgUv.y - 0.53) / 0.16, 2.0));
  vec3 sunTint = mix(vec3(0.17, 0.15, 0.10), vec3(0.26, 0.22, 0.15), lightBlend);
  col += sunTint * sunSpot * sunBreath * 0.34;

  // Optical Legibility Scrim in upper sky + dynamic atmospheric reading veil as you travel into content
  vec3 canvasDark = vec3(16.0, 18.0, 16.0) / 255.0;     // #101210
  vec3 canvasLight = vec3(246.0, 244.0, 239.0) / 255.0; // #F6F4EF
  vec3 canvasCol = mix(canvasDark, canvasLight, uLight);

  float portrait = 1.0 - smoothstep(0.68, 0.92, aspect);
  float scrimReach = mix(0.46, 0.62, portrait);
  float topScrim = (1.0 - smoothstep(0.0, scrimReach, vUv.y)) * mix(mix(0.48, 0.68, portrait), mix(0.54, 0.72, portrait), uLight);
  col = mix(col, canvasCol, topScrim);

  // Dynamic continuous reading veil (0.0 at open Hero -> 0.56–0.68 behind editorial cards)
  // Keeps the lower horizon slightly more translucent so you always feel the living prairie gliding past!
  float veilShape = uVeil * (1.0 - smoothstep(0.62, 0.96, vUv.y) * 0.24);
  col = mix(col, canvasCol, clamp(veilShape, 0.0, 0.82));

  fragColor = vec4(col, 1.0);
}
`;

const GRASS_VERT = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aBladeCoord;
layout(location = 1) in vec4 aInstPos;    // x: ndcX, y: baseY, z: depth (0..1), w: height
layout(location = 2) in vec4 aInstStyle;  // x: width, y: lean, z: phase, w: colorSeed

uniform float uTime;
uniform float uLight;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform vec2 uMouseVel;
uniform float uJourney;
uniform float uScrollVel;
uniform float uGrassVis;

out float vT;
out float vEdge;
out float vDepth;
out float vWind;
out float vSeed;
out float vScreenY;
out float vVis;

void main() {
  float side = aBladeCoord.x;
  float t = aBladeCoord.y;

  float baseX = aInstPos.x;
  float baseY = aInstPos.y;
  float depth = aInstPos.z;
  float height = aInstPos.w * (0.76 + 0.24 * uGrassVis);
  float width = aInstStyle.x;
  float lean = aInstStyle.y;
  float phase = aInstStyle.z;
  float seed = aInstStyle.w;

  float aspect = uRes.x / max(uRes.y, 1.0);
  float xScale = 1.0 / max(aspect, 0.72);

  // Seamless endless lateral running wrap across the viewport!
  // Nearer blades rush faster than distant blades when scrolling or switching pages.
  float parallaxSpeed = 0.45 + depth * 1.45;
  float wrappedX = mod(baseX - uJourney * parallaxSpeed + 1.24, 2.48) - 1.24;

  float px = wrappedX - uMouse.x * (0.018 + depth * 0.068);
  float py = baseY - uMouse.y * (0.010 + depth * 0.032) - (1.0 - uGrassVis) * (0.12 + depth * 0.14);

  // Coherent traveling prairie wind waves + subtle running-breeze surge from scroll velocity
  float gustEnvelope = 0.62 + 0.38 * sin(uTime * 0.48 - px * 1.15);
  float wavePrimary = sin(px * 3.4 - uTime * 1.55 + depth * 2.2 + phase * 0.25);
  float waveRipple  = sin(px * 8.4 - uTime * 2.85 + phase * 1.35) * 0.32;
  float runBreeze = clamp(uScrollVel * 0.85, -0.65, 0.65) * (0.35 + 0.65 * depth);
  float windForce = (0.38 + wavePrimary * 0.56 + waveRipple * 0.26) * gustEnvelope + runBreeze;

  // Interactive cursor aerodynamic wake
  vec2 bladeTipApprox = vec2(px, py + height * 0.65);
  vec2 mouseNdc = vec2(uMouse.x, -uMouse.y);
  vec2 diff = bladeTipApprox - mouseNdc;
  diff.x *= aspect * 0.68;
  float dist = length(diff);
  float wakeInfluence = smoothstep(0.36, 0.0, dist);
  float pushDir = sign(diff.x + 0.0001) * 0.18 + uMouseVel.x * 2.4;
  float interactiveBend = wakeInfluence * pushDir * (0.45 + 0.55 * depth);

  float bend = pow(t, 1.85) * (lean + windForce * 0.21 + interactiveBend) * height * 2.35;
  float droop = pow(t, 2.3) * abs(windForce + interactiveBend) * height * 0.18;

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
  vScreenY = pos.y * 0.5 + 0.5;
  vVis = uGrassVis;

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
in float vVis;

uniform float uLight;

out vec4 fragColor;

void main() {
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

  float edgeSoft = smoothstep(1.0, 0.28, abs(vEdge));
  float centerRib = 1.0 - 0.16 * abs(vEdge);
  col *= centerRib;

  vec3 rimTint = mix(vec3(0.20, 0.19, 0.13), vec3(0.28, 0.23, 0.12), uLight);
  col += rimTint * pow(vT, 2.1) * vWind * (0.40 + 0.40 * vDepth);

  vec3 haze = mix(vec3(0.115, 0.132, 0.098), vec3(0.68, 0.63, 0.46), uLight);
  col = mix(haze, col, 0.48 + 0.52 * vDepth);

  vec3 canvasCol = mix(vec3(16.0, 18.0, 16.0) / 255.0, vec3(246.0, 244.0, 239.0) / 255.0, uLight);
  float bottomBlend = smoothstep(0.01, 0.12, vScreenY);
  col = mix(canvasCol, col, bottomBlend);

  float depthAlpha = 0.36 + 0.64 * smoothstep(0.0, 0.55, vDepth);
  float alpha = smoothstep(0.0, 0.18, vT) * edgeSoft * depthAlpha * vVis;
  alpha *= smoothstep(0.0, 0.06, vScreenY);

  fragColor = vec4(col, alpha);
}
`;

const MOTE_VERT = `#version 300 es
precision highp float;

layout(location = 0) in vec4 aMote;

uniform float uTime;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform float uJourney;

out float vAlpha;

void main() {
  float sx = aMote.x;
  float sy = aMote.y;
  float spd = aMote.z;
  float sz = aMote.w;

  // Drift smoothly on the prairie breeze + glide past as you run through sections
  float x = fract(sx + uTime * (0.016 + spd * 0.020) - uJourney * (0.18 + spd * 0.25)) * 2.2 - 1.1;
  float bob = sin(uTime * (0.7 + spd * 0.9) + sx * 19.0) * 0.045;
  float y = mix(-0.84, -0.05, sy) + bob;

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
uniform float uVeil;

out vec4 fragColor;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float soft = pow(1.0 - d * 2.0, 2.2);

  vec3 darkMote = vec3(0.88, 0.87, 0.70);
  vec3 lightMote = vec3(0.99, 0.96, 0.84);
  vec3 col = mix(darkMote, lightMote, uLight);

  float veilDim = 1.0 - uVeil * 0.42;
  fragColor = vec4(col, soft * vAlpha * mix(0.40, 0.50, uLight) * veilDim);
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
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  return tex;
}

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

export const WildernessLivingCanvas: React.FC<Props> = ({ theme, activePage }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<'dark' | 'light'>(theme);
  const pageRef = useRef<PageId>(activePage);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    pageRef.current = activePage;
  }, [activePage]);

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

    let disposed = false;
    const bgVao = gl.createVertexArray();
    const texDark = createPlaceholderTexture(gl, [16, 18, 16, 255]);
    const texLight = createPlaceholderTexture(gl, [246, 244, 239, 255]);
    let imgW = 1344;
    let imgH = 756;
    let loadedCount = 0;

    const loadTex = (url: string, tex: WebGLTexture | null, unit: number) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
      img.onload = () => {
        if (disposed || !tex) return;
        imgW = img.naturalWidth || 1344;
        imgH = img.naturalHeight || 756;
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        // MIRRORED_REPEAT enables infinite seamless running across the prairie!
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        loadedCount += 1;
        if (loadedCount >= 2 && !disposed) {
          setWebglReady(true);
        }
      };
    };
    loadTex('/images/wilderness-twilight.jpg', texDark, 0);
    loadTex('/images/wilderness-morning.jpg', texLight, 1);

    const isMobile = window.innerWidth < 768;
    const BLADE_COUNT = isMobile ? 1650 : 3400;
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
      const depth = i / (BLADE_COUNT - 1);
      const x = rand() * 2.48 - 1.24;
      const hillSlope = 0.085 * Math.sin(x * 1.45) + 0.028 * Math.sin(x * 2.8 + 0.5);
      const tuftCluster = 0.74 + 0.26 * Math.sin(x * 5.2 + 0.9) + 0.16 * Math.sin(x * 12.7 - 0.4);
      const isTallStalk = rand() > 0.86 ? 1.35 : 1.0;

      const baseY = -0.62 - depth * 0.46 + hillSlope * (1.0 - depth * 0.55) + (rand() - 0.5) * 0.08;
      const height = (0.085 + depth * 0.20) * (0.68 + rand() * 0.54) * tuftCluster * isTallStalk;
      const width = (0.0024 + depth * 0.0040) * (0.72 + rand() * 0.56);
      const lean = (rand() - 0.28) * 0.38;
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

    const MOTE_COUNT = isMobile ? 24 : 44;
    const moteData = new Float32Array(MOTE_COUNT * 4);
    for (let i = 0; i < MOTE_COUNT; i++) {
      moteData[i * 4 + 0] = rand();
      moteData[i * 4 + 1] = rand();
      moteData[i * 4 + 2] = rand();
      moteData[i * 4 + 3] = 3.0 + rand() * 5.0;
    }
    const moteVao = gl.createVertexArray();
    gl.bindVertexArray(moteVao);
    const moteBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, moteBuf);
    gl.bufferData(gl.ARRAY_BUFFER, moteData, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);

    gl.bindVertexArray(null);

    const uBg = {
      texDark: gl.getUniformLocation(bgProg, 'uTexDark'),
      texLight: gl.getUniformLocation(bgProg, 'uTexLight'),
      res: gl.getUniformLocation(bgProg, 'uRes'),
      imgRes: gl.getUniformLocation(bgProg, 'uImgRes'),
      time: gl.getUniformLocation(bgProg, 'uTime'),
      light: gl.getUniformLocation(bgProg, 'uLight'),
      mouse: gl.getUniformLocation(bgProg, 'uMouse'),
      journey: gl.getUniformLocation(bgProg, 'uJourney'),
      pitchY: gl.getUniformLocation(bgProg, 'uPitchY'),
      zoom: gl.getUniformLocation(bgProg, 'uZoom'),
      veil: gl.getUniformLocation(bgProg, 'uVeil'),
    };
    const uGrass = {
      time: gl.getUniformLocation(grassProg, 'uTime'),
      light: gl.getUniformLocation(grassProg, 'uLight'),
      res: gl.getUniformLocation(grassProg, 'uRes'),
      mouse: gl.getUniformLocation(grassProg, 'uMouse'),
      mouseVel: gl.getUniformLocation(grassProg, 'uMouseVel'),
      journey: gl.getUniformLocation(grassProg, 'uJourney'),
      scrollVel: gl.getUniformLocation(grassProg, 'uScrollVel'),
      grassVis: gl.getUniformLocation(grassProg, 'uGrassVis'),
    };
    const uMote = {
      time: gl.getUniformLocation(moteProg, 'uTime'),
      res: gl.getUniformLocation(moteProg, 'uRes'),
      mouse: gl.getUniformLocation(moteProg, 'uMouse'),
      journey: gl.getUniformLocation(moteProg, 'uJourney'),
      light: gl.getUniformLocation(moteProg, 'uLight'),
      veil: gl.getUniformLocation(moteProg, 'uVeil'),
    };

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

    let time = 0;
    let curLight = themeRef.current === 'light' ? 1 : 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let curMouseX = 0;
    let curMouseY = 0;
    let mouseVelX = 0;
    let mouseVelY = 0;

    // Continuous journey camera state (smoothly glides across pages AND scroll positions!)
    const initCam = PAGE_CAMERA[pageRef.current];
    let curJourney = initCam.panX;
    let curPitchY = initCam.pitchY;
    let curZoom = initCam.zoom;
    let curVeil = initCam.baseVeil;
    let curGrassVis = initCam.grassVis;
    let prevScrollY = window.scrollY || 0;
    let curScrollVel = 0;

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / (window.innerWidth || 1440)) * 2 - 1;
      const ny = (e.clientY / (window.innerHeight || 900)) * 2 - 1;
      targetMouseX = Math.max(-1, Math.min(1, nx));
      targetMouseY = Math.max(-1, Math.min(1, ny));
    };
    const onPointerLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
    };

    let rafId: number | null = null;
    let lastTs = performance.now();

    const computeTargets = () => {
      const page = pageRef.current;
      const cam = PAGE_CAMERA[page];
      const vh = window.innerHeight || 900;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - vh);
      const sy = window.scrollY || 0;
      const progress = Math.max(0, Math.min(1, sy / maxScroll));

      // Running stride: scrolling down advances eastward along the endless prairie
      const scrollStride = progress * (page === 'home' ? 0.92 : 0.42);
      const targetJourney = cam.panX + scrollStride;

      // Home Hero stays wide open (veil = 0) at scroll 0, smoothly deepens behind content cards,
      // then opens slightly at the Footer so swaying grass blades close the journey full-circle.
      let targetVeil = cam.baseVeil;
      let targetGrassVis = cam.grassVis;
      let targetPitchY = cam.pitchY - progress * 0.032;
      let targetZoom = cam.zoom + Math.sin(progress * Math.PI) * 0.055;

      if (page === 'home') {
        const heroExit = Math.max(0, Math.min(1, (sy - vh * 0.22) / (vh * 0.52)));
        const footerOpen = Math.max(0, Math.min(1, (progress - 0.86) / 0.14));
        targetVeil = heroExit * 0.58 - footerOpen * 0.18;
        targetGrassVis = 1.0 - heroExit * 0.34 + footerOpen * 0.22;
      }

      return { targetJourney, targetPitchY, targetZoom, targetVeil, targetGrassVis, sy };
    };

    const drawFrame = () => {
      gl.disable(gl.DEPTH_TEST);
      gl.disable(gl.BLEND);

      // Pass 1: Continuous Living Prairie Horizon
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
      gl.uniform1f(uBg.time, time);
      gl.uniform1f(uBg.light, curLight);
      gl.uniform2f(uBg.mouse, curMouseX, curMouseY);
      gl.uniform1f(uBg.journey, curJourney);
      gl.uniform1f(uBg.pitchY, curPitchY);
      gl.uniform1f(uBg.zoom, curZoom);
      gl.uniform1f(uBg.veil, curVeil);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      // Pass 2: Seamless Parallax-Wrapped Foreground Windblown Grass Blades
      gl.useProgram(grassProg);
      gl.bindVertexArray(grassVao);
      gl.uniform1f(uGrass.time, time);
      gl.uniform1f(uGrass.light, curLight);
      gl.uniform2f(uGrass.res, width, height);
      gl.uniform2f(uGrass.mouse, curMouseX, curMouseY);
      gl.uniform2f(uGrass.mouseVel, mouseVelX, mouseVelY);
      gl.uniform1f(uGrass.journey, curJourney);
      gl.uniform1f(uGrass.scrollVel, curScrollVel);
      gl.uniform1f(uGrass.grassVis, curGrassVis);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEGMENTS + 1) * 2, BLADE_COUNT);

      // Pass 3: Wind-Borne Prairie Light Motes
      gl.useProgram(moteProg);
      gl.bindVertexArray(moteVao);
      gl.uniform1f(uMote.time, time);
      gl.uniform2f(uMote.res, width, height);
      gl.uniform2f(uMote.mouse, curMouseX, curMouseY);
      gl.uniform1f(uMote.journey, curJourney);
      gl.uniform1f(uMote.light, curLight);
      gl.uniform1f(uMote.veil, curVeil);
      gl.drawArrays(gl.POINTS, 0, MOTE_COUNT);

      gl.bindVertexArray(null);
    };

    const render = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      time += dt;

      const targetLight = themeRef.current === 'light' ? 1 : 0;
      curLight += (targetLight - curLight) * Math.min(1, dt * 3.8);

      const prevMX = curMouseX;
      const prevMY = curMouseY;
      curMouseX += (targetMouseX - curMouseX) * Math.min(1, dt * 5.2);
      curMouseY += (targetMouseY - curMouseY) * Math.min(1, dt * 5.2);
      mouseVelX = mouseVelX * 0.84 + ((curMouseX - prevMX) / dt) * 0.16;
      mouseVelY = mouseVelY * 0.84 + ((curMouseY - prevMY) / dt) * 0.16;

      const { targetJourney, targetPitchY, targetZoom, targetVeil, targetGrassVis, sy } = computeTargets();
      const rawScrollVel = (sy - prevScrollY) / Math.max(1, window.innerHeight || 900) / dt;
      prevScrollY = sy;
      curScrollVel = curScrollVel * 0.86 + Math.max(-2.5, Math.min(2.5, rawScrollVel)) * 0.14;

      const camSmooth = Math.min(1, dt * 4.4);
      curJourney += (targetJourney - curJourney) * camSmooth;
      curPitchY += (targetPitchY - curPitchY) * camSmooth;
      curZoom += (targetZoom - curZoom) * camSmooth;
      curVeil += (targetVeil - curVeil) * Math.min(1, dt * 5.0);
      curGrassVis += (targetGrassVis - curGrassVis) * camSmooth;

      drawFrame();

      if (!prefersReduced && !document.hidden) {
        rafId = window.requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    const onVisChange = () => {
      if (document.hidden) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (!prefersReduced && rafId === null) {
        lastTs = performance.now();
        rafId = window.requestAnimationFrame(render);
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });
    document.addEventListener('visibilitychange', onVisChange);

    drawFrame();
    if (!prefersReduced) {
      rafId = window.requestAnimationFrame(render);
    }

    return () => {
      disposed = true;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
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
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
    >
      {/* Instant FCP photographic fallback (also serves reduced-motion / non-WebGL2 devices) */}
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

      {/* Persistent Root-Level Real-Time WebGL2 Living Prairie World */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 w-full h-full block transition-opacity duration-500 ease-out ${
          webglReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
