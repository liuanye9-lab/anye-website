import React, { useEffect, useRef, useState } from 'react';
import { PageId } from '../content/siteData';
import { prairieBus } from '../utils/prairieBus';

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
 * the steppe at unbroken 60fps without ever flashing or cutting to a flat void.
 */
const PAGE_CAMERA: Record<PageId, PageCamera> = {
  home: { panX: 0.0, pitchY: 0.0, zoom: 1.03, baseVeil: 0.0, grassVis: 1.0 },
  works: { panX: 0.28, pitchY: -0.022, zoom: 1.09, baseVeil: 0.42, grassVis: 0.82 },
  articles: { panX: 0.56, pitchY: -0.044, zoom: 1.07, baseVeil: 0.54, grassVis: 0.56 },
  notes: { panX: 0.78, pitchY: -0.016, zoom: 1.10, baseVeil: 0.44, grassVis: 0.78 },
  uses: { panX: 1.00, pitchY: 0.010, zoom: 1.08, baseVeil: 0.42, grassVis: 0.82 },
  friends: { panX: 1.22, pitchY: -0.012, zoom: 1.06, baseVeil: 0.38, grassVis: 0.84 },
  about: { panX: 1.44, pitchY: -0.024, zoom: 1.08, baseVeil: 0.44, grassVis: 0.78 },
};

/* ============================================================================
   WEBGL2 SHADERS — Forward-Running 3D Perspective Prairie World (4 Passes)
   Pass 1: Endless MIRRORED_REPEAT horizon with forward zoom, journey sky
           evolution (dusk -> dawn horizon breath), & dynamic wind shear.
   Pass 2: 3,600 GPU-instanced grass blades rushing TOWARD the camera in true
           3D Z-perspective as you scroll down, bending in your slipstream.
   Pass 3: 16 silk-thin procedural aerodynamic wind ribbons sweeping across the
           steppe, intensifying when running fast or shifting toward "野".
   Pass 4: 48 3D-depth luminous prairie light motes rushing past in parallax.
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
uniform float uJourney;     // continuous horizontal prairie travel
uniform float uRunZ;        // cumulative forward running distance
uniform float uScrollProg;  // 0..1 vertical journey progress (drives subtle horizon dawn evolution)
uniform float uWindEnergy;  // combined scroll-speed + An/Ye wild wind intensity
uniform float uPitchY;      // subtle vertical camera framing per page/scroll
uniform float uZoom;        // camera zoom depth
uniform float uVeil;        // dynamic reading atmospheric veil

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

  // Subtle rhythmic stride camera breath + forward perspective zoom pulse
  float strideBob = sin(uRunZ * 9.0) * 0.0022 * clamp(uWindEnergy, 0.0, 1.0);
  float breathX = sin(uTime * 0.22) * 0.0020;
  float breathY = cos(uTime * 0.17) * 0.0012 + strideBob;

  // Dynamic forward zoom amplifies slightly with running momentum
  float dynZoom = uZoom + clamp(uWindEnergy, 0.0, 1.4) * 0.018;
  vec2 zoomedUv = (vUv - vec2(0.5, 0.54)) / dynZoom + vec2(0.5, 0.54);
  zoomedUv.y += uPitchY;

  vec2 baseUv = coverUv(zoomedUv, uRes, uImgRes, anchor);

  // Multi-plane perspective running parallax: sky glides gently, hills medium, foreground sweeps faster
  float depth = smoothstep(0.42, 0.94, baseUv.y);
  float runShiftX = uJourney * (0.18 + depth * 0.44);

  vec2 camShift = vec2(
    (uMouse.x * 0.015 + breathX) * (0.22 + depth * 0.92),
    (uMouse.y * 0.008 + breathY) * (0.18 + depth * 0.68)
  );
  vec2 imgUv = vec2(baseUv.x + runShiftX - camShift.x, baseUv.y - camShift.y);

  // Traveling prairie wind waves — noticeably accelerated when running fast or shifting toward "野"
  float grassMask = smoothstep(0.57, 0.72, imgUv.y);
  float windSpeed = 1.0 + uWindEnergy * 1.15;
  float windPrimary = fbm(vec2(imgUv.x * 6.4 - uTime * 0.44 * windSpeed - uRunZ * 0.8, imgUv.y * 10.5 - uTime * 0.10));
  float windGust = sin(imgUv.x * 11.5 - uTime * 1.55 * windSpeed + imgUv.y * 4.2) * 0.5 + 0.5;
  float windAmp = 1.0 + uWindEnergy * 0.75;
  float windDisplace = ((windPrimary - 0.5) * 0.0085 + (windGust - 0.5) * 0.0034) * grassMask * windAmp;

  // Gentle cloud drift in upper sky
  float skyMask = 1.0 - smoothstep(0.28, 0.50, imgUv.y);
  float cloudDrift = (fbm(vec2(imgUv.x * 2.4 - uTime * 0.028, imgUv.y * 3.2)) - 0.5) * 0.0045 * skyMask;

  vec2 sampleUv = vec2(
    imgUv.x + windDisplace + cloudDrift,
    clamp(imgUv.y + windDisplace * 0.26, 0.003, 0.997)
  );

  vec3 colDark = texture(uTexDark, sampleUv).rgb;
  vec3 colLight = texture(uTexLight, sampleUv).rgb;

  // Chromatic sunrise/twilight light wave sweeping outward from the horizon ridge
  float horizonDist = abs(imgUv.y - 0.54);
  float lightBlend = clamp(uLight * 1.42 - horizonDist * 0.42, 0.0, 1.0);
  lightBlend = smoothstep(0.0, 1.0, lightBlend);
  vec3 col = mix(colDark, colLight, lightBlend);

  // Journey Horizon Evolution: running deeper into the page subtly warms the distant ridge
  // like twilight approaching first light (never harms dark-mode text legibility!)
  float journeyGlow = sin(clamp(uScrollProg, 0.0, 1.0) * 3.14159) * 0.75 + uScrollProg * 0.35;
  float ridgeRibbon = exp(-pow((imgUv.y - 0.545) / 0.11, 2.0));
  vec3 dawnHint = mix(vec3(0.14, 0.16, 0.11), vec3(0.18, 0.15, 0.08), lightBlend);
  col += dawnHint * ridgeRibbon * journeyGlow * 0.52;

  // Golden-hour rim bloom right at the transition crest when pulling lamp cord
  float transPeak = 4.0 * uLight * (1.0 - uLight);
  float horizonGlowBand = exp(-pow((imgUv.y - 0.55) / 0.14, 2.0));
  col += vec3(0.28, 0.21, 0.10) * transPeak * horizonGlowBand * 0.68;

  // Traveling wind-crest specular sheen across the midground grass slopes
  float sheenWave = smoothstep(0.44, 0.84, windPrimary * 0.70 + windGust * 0.30);
  vec3 sheenTint = mix(vec3(0.26, 0.31, 0.22), vec3(0.34, 0.31, 0.21), lightBlend);
  col += sheenTint * sheenWave * grassMask * (0.14 + 0.09 * lightBlend + uWindEnergy * 0.06);

  // Drifting highland valley mist along the mountain saddle
  float mistBand = exp(-pow((imgUv.y - 0.555) / 0.095, 2.0));
  float mistNoise1 = fbm(vec2(imgUv.x * 3.0 - uTime * 0.055 - uJourney * 0.5, imgUv.y * 5.2 + 1.3));
  float mistNoise2 = fbm(vec2(imgUv.x * 5.4 - uTime * 0.092, imgUv.y * 7.8 - 2.1));
  float mist = smoothstep(0.35, 0.84, mistNoise1 * 0.65 + mistNoise2 * 0.35) * mistBand;
  vec3 mistColor = mix(vec3(0.35, 0.40, 0.34), vec3(0.95, 0.92, 0.86), lightBlend);
  col = mix(col, mistColor, mist * mix(0.22, 0.34, lightBlend));

  // Soft breathing atmospheric sunbeam glow
  float sunBreath = 0.86 + 0.14 * sin(uTime * 0.42);
  float sunSpot = exp(-pow((fract(imgUv.x) - 0.62) / 0.38, 2.0)) * exp(-pow((imgUv.y - 0.53) / 0.16, 2.0));
  vec3 sunTint = mix(vec3(0.18, 0.16, 0.11), vec3(0.26, 0.22, 0.15), lightBlend);
  col += sunTint * sunSpot * sunBreath * 0.34;

  // Optical Legibility Scrim in upper sky + dynamic atmospheric reading veil
  vec3 canvasDark = vec3(16.0, 18.0, 16.0) / 255.0;     // #101210
  vec3 canvasLight = vec3(246.0, 244.0, 239.0) / 255.0; // #F6F4EF
  vec3 canvasCol = mix(canvasDark, canvasLight, uLight);

  float portrait = 1.0 - smoothstep(0.68, 0.92, aspect);
  float scrimReach = mix(0.46, 0.62, portrait);
  float topScrim = (1.0 - smoothstep(0.0, scrimReach, vUv.y)) * mix(mix(0.48, 0.68, portrait), mix(0.54, 0.72, portrait), uLight);
  col = mix(col, canvasCol, topScrim);

  // Lighter, breathing reading veil so the living grassland NEVER vanishes behind cards
  float veilShape = uVeil * (1.0 - smoothstep(0.55, 0.94, vUv.y) * 0.34);
  col = mix(col, canvasCol, clamp(veilShape, 0.0, 0.74));

  fragColor = vec4(col, 1.0);
}
`;

/* ============================================================================
   PASS 2: 3D PERSPECTIVE FORWARD-RUSHING FOREGROUND GRASS FIELD
   Blades emerge smoothly from the mid-horizon (z=0), expand radially toward
   the viewer as you scroll forward (z -> 1), and sweep past your feet!
   ============================================================================ */
const GRASS_VERT = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aBladeCoord;
layout(location = 1) in vec4 aInstPos;    // x: baseX (-1.24..1.24), y: jitterY, z: depthSeed (0..1), w: heightMul
layout(location = 2) in vec4 aInstStyle;  // x: widthMul, y: lean, z: phase, w: colorSeed

uniform float uTime;
uniform float uLight;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform vec2 uMouseVel;
uniform float uJourney;
uniform float uRunZ;
uniform float uScrollVel;
uniform float uWindEnergy;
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
  float jitterY = aInstPos.y;
  float depthSeed = aInstPos.z;
  float heightMul = aInstPos.w;
  float widthMul = aInstStyle.x;
  float lean = aInstStyle.y;
  float phase = aInstStyle.z;
  float seed = aInstStyle.w;

  float aspect = uRes.x / max(uRes.y, 1.0);
  float xScale = 1.0 / max(aspect, 0.72);

  // TRUE 3D FORWARD PERSPECTIVE Z-CYCLE: scrolling pulls grass blades toward you!
  float z = fract(depthSeed + uRunZ * 0.42);
  float persp = 0.46 + pow(z, 1.35) * 0.92;

  // Lateral wrap + radial perspective expansion from the vanishing point
  float lateralX = mod(baseX - uJourney * (0.35 + z * 0.95) + 1.24, 2.48) - 1.24;
  float px = lateralX * (0.72 + z * 0.56) - uMouse.x * (0.018 + z * 0.072);

  float hillSlope = 0.078 * MathSin(lateralX * 1.45) + 0.025 * MathSin(lateralX * 2.8 + 0.5);
  float baseY = -0.58 - pow(z, 1.15) * 0.50 + hillSlope * (1.0 - z * 0.55) + jitterY;
  float py = baseY - uMouse.y * (0.010 + z * 0.032) - (1.0 - uGrassVis) * (0.10 + z * 0.14);

  float height = (0.068 + persp * 0.19) * heightMul * (0.78 + 0.22 * uGrassVis);
  float width = (0.0020 + persp * 0.0038) * widthMul;

  // Coherent traveling prairie wind waves + forward-running slipstream surge
  float windSpd = 1.0 + uWindEnergy * 0.9;
  float gustEnvelope = 0.62 + 0.38 * sin(uTime * 0.52 * windSpd - px * 1.15);
  float wavePrimary = sin(px * 3.4 - uTime * 1.60 * windSpd + z * 2.4 + phase * 0.25);
  float waveRipple  = sin(px * 8.4 - uTime * 2.90 * windSpd + phase * 1.35) * 0.32;
  float runBreeze = (clamp(uScrollVel * 0.95, -0.85, 0.85) + uWindEnergy * 0.42) * (0.35 + 0.65 * z);
  float windForce = (0.38 + wavePrimary * 0.56 + waveRipple * 0.26) * gustEnvelope + runBreeze;

  // Interactive cursor aerodynamic wake
  vec2 bladeTipApprox = vec2(px, py + height * 0.65);
  vec2 mouseNdc = vec2(uMouse.x, -uMouse.y);
  vec2 diff = bladeTipApprox - mouseNdc;
  diff.x *= aspect * 0.68;
  float dist = length(diff);
  float wakeInfluence = smoothstep(0.38, 0.0, dist);
  float pushDir = sign(diff.x + 0.0001) * 0.20 + uMouseVel.x * 2.6;
  float interactiveBend = wakeInfluence * pushDir * (0.45 + 0.55 * z);

  float bend = pow(t, 1.85) * (lean + windForce * 0.22 + interactiveBend) * height * 2.40;
  float droop = pow(t, 2.3) * abs(windForce + interactiveBend) * height * 0.19;

  float taper = (1.0 - pow(t, 1.15));
  float halfW = width * taper * xScale;

  vec2 pos = vec2(
    px + bend * xScale + side * halfW,
    py + t * height - droop
  );

  // Smooth horizon birth (z near 0) and lens-pass exit (z near 1) so no blade ever pops!
  float zFade = smoothstep(0.0, 0.14, z) * smoothstep(1.0, 0.88, z);

  vT = t;
  vEdge = side;
  vDepth = z;
  vWind = clamp(windForce * 0.5 + 0.5, 0.0, 1.0);
  vSeed = seed;
  vScreenY = pos.y * 0.5 + 0.5;
  vVis = uGrassVis * zFade;

  gl_Position = vec4(pos, 0.0, 1.0);
}
`.replace(/MathSin/g, 'sin');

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
  vec3 darkMid  = mix(vec3(0.100, 0.130, 0.088), vec3(0.152, 0.168, 0.106), vSeed);
  vec3 darkTip  = mix(vec3(0.300, 0.332, 0.232), vec3(0.475, 0.448, 0.318), vSeed * 0.65 + vWind * 0.35);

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

  vec3 rimTint = mix(vec3(0.21, 0.20, 0.14), vec3(0.28, 0.23, 0.12), uLight);
  col += rimTint * pow(vT, 2.1) * vWind * (0.42 + 0.40 * vDepth);

  vec3 haze = mix(vec3(0.115, 0.134, 0.100), vec3(0.68, 0.63, 0.46), uLight);
  col = mix(haze, col, 0.46 + 0.54 * vDepth);

  vec3 canvasCol = mix(vec3(16.0, 18.0, 16.0) / 255.0, vec3(246.0, 244.0, 239.0) / 255.0, uLight);
  float bottomBlend = smoothstep(0.01, 0.12, vScreenY);
  col = mix(canvasCol, col, bottomBlend);

  float depthAlpha = 0.34 + 0.66 * smoothstep(0.0, 0.50, vDepth);
  float alpha = smoothstep(0.0, 0.18, vT) * edgeSoft * depthAlpha * vVis;
  alpha *= smoothstep(0.0, 0.06, vScreenY);

  fragColor = vec4(col, alpha);
}
`;

/* ============================================================================
   PASS 3: FLOWING AERODYNAMIC WIND RIBBONS
   16 silk-thin luminous wind streamlines gliding gracefully across the open
   grassland, surging organically with running speed & the "安 ↔ 野" wind field.
   ============================================================================ */
const WIND_VERT = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aRibCoord;   // x: along ribbon (0..1), y: thickness side (-1..1)
layout(location = 1) in vec4 aRibInst;    // x: phaseX, y: baseY (-0.55..0.18), z: speed, w: length

uniform float uTime;
uniform float uRunZ;
uniform float uWindEnergy;
uniform vec2 uMouse;

out float vAlong;
out float vSide;
out float vEnergy;

void main() {
  float s = aRibCoord.x;
  float side = aRibCoord.y;

  float phase = aRibInst.x;
  float baseY = aRibInst.y;
  float spd = aRibInst.z;
  float len = aRibInst.w * (0.85 + clamp(uWindEnergy, 0.0, 1.5) * 0.48);

  // Continuous cycle sweeping across the prairie from left-horizon to right-edge
  float travel = fract(phase + uTime * (0.075 + spd * 0.055) + uRunZ * (0.14 + spd * 0.10));
  float headX = travel * 2.9 - 1.45;
  float x = headX - s * len;

  // Flowing S-curve wind contour
  float waveY = sin(x * 2.4 - uTime * 1.15 + phase * 6.283) * 0.048
              + cos(x * 5.2 + phase * 11.0) * 0.016;
  float y = baseY + waveY - uMouse.y * 0.025;

  // Tapered silk ribbon thickness
  float taper = sin(s * 3.14159);
  float thick = (0.0022 + clamp(uWindEnergy, 0.0, 1.2) * 0.0018) * taper;

  vAlong = s;
  vSide = side;
  vEnergy = smoothstep(-1.35, -0.75, headX) * (1.0 - smoothstep(0.80, 1.40, headX));

  gl_Position = vec4(x, y + side * thick, 0.0, 1.0);
}
`;

const WIND_FRAG = `#version 300 es
precision highp float;

in float vAlong;
in float vSide;
in float vEnergy;

uniform float uLight;
uniform float uWindEnergy;
uniform float uVeil;

out vec4 fragColor;

void main() {
  float core = smoothstep(1.0, 0.0, abs(vSide));
  float alongFade = sin(vAlong * 3.14159);
  vec3 darkRibbon = vec3(0.76, 0.86, 0.69);
  vec3 lightRibbon = vec3(0.99, 0.97, 0.88);
  vec3 col = mix(darkRibbon, lightRibbon, uLight);

  float baseVis = 0.055 + clamp(uWindEnergy, 0.0, 1.5) * 0.125;
  float alpha = core * alongFade * vEnergy * baseVis * (1.0 - uVeil * 0.35);
  fragColor = vec4(col, alpha);
}
`;

/* ============================================================================
   PASS 4: 3D-DEPTH LUMINOUS PRAIRIE LIGHT MOTES
   ============================================================================ */
const MOTE_VERT = `#version 300 es
precision highp float;

layout(location = 0) in vec4 aMote; // x: seedX, y: seedY, z: depthSeed, w: size

uniform float uTime;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform float uJourney;
uniform float uRunZ;
uniform float uWindEnergy;

out float vAlpha;

void main() {
  float sx = aMote.x;
  float sy = aMote.y;
  float depthSeed = aMote.z;
  float sz = aMote.w;

  // Forward 3D perspective drift as you run through the grassland
  float z = fract(depthSeed + uRunZ * 0.28 + uTime * 0.015);
  float rawX = fract(sx + uTime * (0.016 + z * 0.022) - uJourney * (0.18 + z * 0.28)) * 2.2 - 1.1;
  float x = rawX * (0.78 + z * 0.42);
  float bob = sin(uTime * (0.7 + depthSeed * 0.9) + sx * 19.0) * 0.042;
  float y = mix(-0.82, 0.08, sy) + bob;

  x -= uMouse.x * (0.025 + z * 0.040);
  y -= uMouse.y * 0.018;

  float twinkle = 0.55 + 0.45 * sin(uTime * (1.2 + depthSeed * 1.4) + sy * 27.0);
  float edgeFade = smoothstep(-1.08, -0.80, x) * (1.0 - smoothstep(0.80, 1.08, x));
  float zFade = smoothstep(0.0, 0.16, z) * smoothstep(1.0, 0.85, z);
  vAlpha = twinkle * edgeFade * zFade * (0.85 + clamp(uWindEnergy, 0.0, 1.2) * 0.35);

  float dpr = clamp(uRes.x / 1280.0, 0.75, 1.5);
  gl_PointSize = sz * (0.65 + z * 0.75) * dpr;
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

  vec3 darkMote = vec3(0.88, 0.88, 0.72);
  vec3 lightMote = vec3(0.99, 0.96, 0.84);
  vec3 col = mix(darkMote, lightMote, uLight);

  float veilDim = 1.0 - uVeil * 0.35;
  fragColor = vec4(col, soft * vAlpha * mix(0.42, 0.52, uLight) * veilDim);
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
    const windProg = linkProgram(gl, WIND_VERT, WIND_FRAG);
    const moteProg = linkProgram(gl, MOTE_VERT, MOTE_FRAG);
    if (!bgProg || !grassProg || !windProg || !moteProg) return;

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
    const BLADE_COUNT = isMobile ? 1750 : 3600;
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
      const depthSeed = i / (BLADE_COUNT - 1);
      const x = rand() * 2.48 - 1.24;
      const tuftCluster = 0.74 + 0.26 * Math.sin(x * 5.2 + 0.9) + 0.16 * Math.sin(x * 12.7 - 0.4);
      const isTallStalk = rand() > 0.85 ? 1.38 : 1.0;

      const jitterY = (rand() - 0.5) * 0.08;
      const heightMul = (0.70 + rand() * 0.52) * tuftCluster * isTallStalk;
      const widthMul = 0.72 + rand() * 0.56;
      const lean = (rand() - 0.28) * 0.38;
      const phase = rand() * Math.PI * 2.0;
      const colorSeed = rand();

      instPos[i * 4 + 0] = x;
      instPos[i * 4 + 1] = jitterY;
      instPos[i * 4 + 2] = depthSeed;
      instPos[i * 4 + 3] = heightMul;

      instStyle[i * 4 + 0] = widthMul;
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

    // Wind Ribbons geometry (16 flowing silk curves across the steppe)
    const RIBBON_COUNT = isMobile ? 10 : 16;
    const RIB_SEGS = 28;
    const ribVerts = new Float32Array((RIB_SEGS + 1) * 2 * 2);
    let rptr = 0;
    for (let i = 0; i <= RIB_SEGS; i++) {
      const s = i / RIB_SEGS;
      ribVerts[rptr++] = s;
      ribVerts[rptr++] = -1.0;
      ribVerts[rptr++] = s;
      ribVerts[rptr++] = 1.0;
    }
    const ribInst = new Float32Array(RIBBON_COUNT * 4);
    for (let i = 0; i < RIBBON_COUNT; i++) {
      ribInst[i * 4 + 0] = rand();                        // phaseX
      ribInst[i * 4 + 1] = -0.62 + rand() * 0.78;         // baseY across grassland & lower sky
      ribInst[i * 4 + 2] = 0.45 + rand() * 0.95;          // speed
      ribInst[i * 4 + 3] = 0.36 + rand() * 0.46;          // length
    }
    const windVao = gl.createVertexArray();
    gl.bindVertexArray(windVao);
    const ribGeomBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, ribGeomBuf);
    gl.bufferData(gl.ARRAY_BUFFER, ribVerts, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const ribInstBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, ribInstBuf);
    gl.bufferData(gl.ARRAY_BUFFER, ribInst, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(1, 1);

    // Prairie Light Motes
    const MOTE_COUNT = isMobile ? 28 : 48;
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
      runZ: gl.getUniformLocation(bgProg, 'uRunZ'),
      scrollProg: gl.getUniformLocation(bgProg, 'uScrollProg'),
      windEnergy: gl.getUniformLocation(bgProg, 'uWindEnergy'),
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
      runZ: gl.getUniformLocation(grassProg, 'uRunZ'),
      scrollVel: gl.getUniformLocation(grassProg, 'uScrollVel'),
      windEnergy: gl.getUniformLocation(grassProg, 'uWindEnergy'),
      grassVis: gl.getUniformLocation(grassProg, 'uGrassVis'),
    };
    const uWind = {
      time: gl.getUniformLocation(windProg, 'uTime'),
      runZ: gl.getUniformLocation(windProg, 'uRunZ'),
      windEnergy: gl.getUniformLocation(windProg, 'uWindEnergy'),
      mouse: gl.getUniformLocation(windProg, 'uMouse'),
      light: gl.getUniformLocation(windProg, 'uLight'),
      veil: gl.getUniformLocation(windProg, 'uVeil'),
    };
    const uMote = {
      time: gl.getUniformLocation(moteProg, 'uTime'),
      res: gl.getUniformLocation(moteProg, 'uRes'),
      mouse: gl.getUniformLocation(moteProg, 'uMouse'),
      journey: gl.getUniformLocation(moteProg, 'uJourney'),
      runZ: gl.getUniformLocation(moteProg, 'uRunZ'),
      windEnergy: gl.getUniformLocation(moteProg, 'uWindEnergy'),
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

    const initCam = PAGE_CAMERA[pageRef.current];
    let curJourney = initCam.panX;
    let curRunZ = 0;
    let curScrollProg = 0;
    let curPitchY = initCam.pitchY;
    let curZoom = initCam.zoom;
    let curVeil = initCam.baseVeil;
    let curGrassVis = initCam.grassVis;
    let curWindEnergy = 0.25;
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

      // Continuous forward-running stride + extra horizontal rush inside the sticky timeline
      const timelineBoost = prairieBus.timelineProgress * 0.85;
      const scrollStride = progress * (page === 'home' ? 1.15 : 0.48) + timelineBoost;
      const targetJourney = cam.panX + scrollStride;
      const targetRunZ =
        (sy / Math.max(420, vh)) * 0.52 +
        cam.panX * 1.4 +
        prairieBus.timelineProgress * 1.65;

      let targetVeil = cam.baseVeil;
      let targetGrassVis = cam.grassVis;
      let targetPitchY = cam.pitchY - progress * 0.028;
      let targetZoom = cam.zoom + Math.sin(progress * Math.PI) * 0.065;

      if (page === 'home') {
        const heroExit = Math.max(0, Math.min(1, (sy - vh * 0.25) / (vh * 0.55)));
        const footerOpen = Math.max(0, Math.min(1, (progress - 0.88) / 0.12));
        // Lighter breathing veil (max 0.42) — and opens wide to 0.20 during the sticky running timeline!
        const baseHomeVeil = heroExit * 0.42 - footerOpen * 0.16;
        targetVeil = baseHomeVeil * (1 - prairieBus.timelineOpen * 0.52);
        targetGrassVis = Math.min(
          1.0,
          1.0 - heroExit * 0.22 + prairieBus.timelineOpen * 0.22 + footerOpen * 0.18
        );
      }

      return { targetJourney, targetRunZ, targetPitchY, targetZoom, targetVeil, targetGrassVis, progress, sy };
    };

    const drawFrame = () => {
      gl.disable(gl.DEPTH_TEST);
      gl.disable(gl.BLEND);

      // Pass 1: Endless Living Horizon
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
      gl.uniform1f(uBg.runZ, curRunZ);
      gl.uniform1f(uBg.scrollProg, curScrollProg);
      gl.uniform1f(uBg.windEnergy, curWindEnergy);
      gl.uniform1f(uBg.pitchY, curPitchY);
      gl.uniform1f(uBg.zoom, curZoom);
      gl.uniform1f(uBg.veil, curVeil);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      // Pass 2: 3D Perspective Forward-Rushing Grass Field
      gl.useProgram(grassProg);
      gl.bindVertexArray(grassVao);
      gl.uniform1f(uGrass.time, time);
      gl.uniform1f(uGrass.light, curLight);
      gl.uniform2f(uGrass.res, width, height);
      gl.uniform2f(uGrass.mouse, curMouseX, curMouseY);
      gl.uniform2f(uGrass.mouseVel, mouseVelX, mouseVelY);
      gl.uniform1f(uGrass.journey, curJourney);
      gl.uniform1f(uGrass.runZ, curRunZ);
      gl.uniform1f(uGrass.scrollVel, curScrollVel);
      gl.uniform1f(uGrass.windEnergy, curWindEnergy);
      gl.uniform1f(uGrass.grassVis, curGrassVis);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEGMENTS + 1) * 2, BLADE_COUNT);

      // Pass 3: Flowing Aerodynamic Wind Ribbons
      gl.useProgram(windProg);
      gl.bindVertexArray(windVao);
      gl.uniform1f(uWind.time, time);
      gl.uniform1f(uWind.runZ, curRunZ);
      gl.uniform1f(uWind.windEnergy, curWindEnergy);
      gl.uniform2f(uWind.mouse, curMouseX, curMouseY);
      gl.uniform1f(uWind.light, curLight);
      gl.uniform1f(uWind.veil, curVeil);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (RIB_SEGS + 1) * 2, RIBBON_COUNT);

      // Pass 4: 3D-Depth Prairie Light Motes
      gl.useProgram(moteProg);
      gl.bindVertexArray(moteVao);
      gl.uniform1f(uMote.time, time);
      gl.uniform2f(uMote.res, width, height);
      gl.uniform2f(uMote.mouse, curMouseX, curMouseY);
      gl.uniform1f(uMote.journey, curJourney);
      gl.uniform1f(uMote.runZ, curRunZ);
      gl.uniform1f(uMote.windEnergy, curWindEnergy);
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

      const {
        targetJourney,
        targetRunZ,
        targetPitchY,
        targetZoom,
        targetVeil,
        targetGrassVis,
        progress,
        sy,
      } = computeTargets();

      const rawScrollVel = (sy - prevScrollY) / Math.max(1, window.innerHeight || 900) / dt;
      prevScrollY = sy;
      curScrollVel = curScrollVel * 0.85 + Math.max(-3.0, Math.min(3.0, rawScrollVel)) * 0.15;

      // Decay transient wind gusts smoothly
      prairieBus.windImpulse *= Math.exp(-dt * 2.2);
      const targetWindEnergy =
        0.12 +
        prairieBus.wildBalance * 0.34 +
        Math.min(1.1, Math.abs(curScrollVel) * 0.65) +
        prairieBus.windImpulse +
        prairieBus.timelineOpen * 0.28;

      const camSmooth = Math.min(1, dt * 4.8);
      curJourney += (targetJourney - curJourney) * camSmooth;
      curRunZ += (targetRunZ - curRunZ) * Math.min(1, dt * 5.5);
      curScrollProg += (progress - curScrollProg) * camSmooth;
      curPitchY += (targetPitchY - curPitchY) * camSmooth;
      curZoom += (targetZoom - curZoom) * camSmooth;
      curVeil += (targetVeil - curVeil) * Math.min(1, dt * 5.0);
      curGrassVis += (targetGrassVis - curGrassVis) * camSmooth;
      curWindEnergy += (targetWindEnergy - curWindEnergy) * Math.min(1, dt * 4.5);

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
      gl.deleteBuffer(ribGeomBuf);
      gl.deleteBuffer(ribInstBuf);
      gl.deleteBuffer(moteBuf);
      gl.deleteVertexArray(bgVao);
      gl.deleteVertexArray(grassVao);
      gl.deleteVertexArray(windVao);
      gl.deleteVertexArray(moteVao);
      gl.deleteTexture(texDark);
      gl.deleteTexture(texLight);
      gl.deleteProgram(bgProg);
      gl.deleteProgram(grassProg);
      gl.deleteProgram(windProg);
      gl.deleteProgram(moteProg);
    };
  }, []);

  const isDark = theme === 'dark';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
    >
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

      <canvas
        ref={canvasRef}
        className={`absolute inset-0 w-full h-full block transition-opacity duration-500 ease-out ${
          webglReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
