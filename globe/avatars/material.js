const KEY="plain-avatar-v1";const VERT_HEAD=`
attribute vec4 pbr;
varying vec4 vPbr;
varying vec3 vObj;
varying float vVoice;
`;const FRAG_HEAD=`
varying vec4 vPbr;
varying vec3 vObj;
varying float vVoice;
float h31(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vnoise(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm3(vec3 p) { return vnoise(p) * 0.65 + vnoise(p * 2.03 + 7.1) * 0.35; }
// the surface's height for its kind, in metres: only its slope is used. Kept to sizes a pixel can hold, faded out where it would shimmer
float surfH(vec3 p, float kind) {
  if (kind < 0.5) return vnoise(p * 40.0) * 0.0004;
  if (kind < 1.5) return vnoise(p * 14.0) * 0.0035 + vnoise(p * 120.0) * 0.00035;
  if (kind < 2.5) return vnoise(p * 9.0) * 0.0012;
  if (kind < 3.5) return vnoise(p * 16.0) * 0.0018;
  return vnoise(vec3(p.x * 40.0, p.y * 420.0, p.z * 40.0)) * 0.00025 + vnoise(p * 30.0) * 0.0004;
}
vec3 perturb(vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float fd) {
  vec3 sx = dFdx(surf_pos), sy = dFdy(surf_pos), n = surf_norm;
  vec3 r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1) * fd;
  vec3 grad = sign(det) * (dHdxy.x * r1 + dHdxy.y * r2);
  return normalize(abs(det) * surf_norm - grad);
}
`;export function makeMaterial(THREE,opts={}){const lite=!!opts.lite;const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:1,envMapIntensity:opts.envMapIntensity??1});m.customProgramCacheKey=()=>KEY+(lite?"-lite":"");if(lite)m.defines={AVATAR_LITE:1};m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\n"+VERT_HEAD).replace("#include <begin_vertex>","#include <begin_vertex>\n  vPbr = pbr; vObj = position;\n#ifdef USE_SKINNING\n  vVoice = clamp(length(getBoneMatrix(6.0)[0].xyz) - 1.0, 0.0, 1.0);\n#else\n  vVoice = 0.0;\n#endif");s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\n"+FRAG_HEAD).replace("#include <color_fragment>",`#include <color_fragment>
  float kind = vPbr.w;
  // the glaze's mottle and the cloth's dye: a few percent of tone, never a new color
#ifdef AVATAR_LITE
  float mott = 0.5;
#else
  float mott = vnoise(vObj * 26.0);
#endif
  float grain = 0.5;
#ifndef AVATAR_LITE
  if (kind > 1.5 && kind < 2.5) {
    // the grain: growth rings stretched along the length (the rest pose stands upright), wavered by a slow noise
    vec3 g = vObj * vec3(1.0, 0.06, 1.0);
    float w = fbm3(g * 9.0 + vec3(0.0, vObj.y * 1.7, 0.0));
    float rings = fract((length(vObj.xz - vec2(0.31, -0.17)) + w * 0.07) * 42.0);
    grain = smoothstep(0.0, 0.55, rings) * smoothstep(1.0, 0.7, rings);
    float pores = vnoise(vec3(vObj.x * 260.0, vObj.y * 18.0, vObj.z * 260.0));
    diffuseColor.rgb *= mix(0.72, 1.06, grain) * (0.93 + 0.09 * pores) * (0.94 + 0.1 * w);
  } else diffuseColor.rgb *= 0.95 + 0.08 * mott;
#endif
  if (kind > 2.5 && kind < 3.5) diffuseColor.rgb = mix(diffuseColor.rgb * 0.1, vec3(0.012, 0.008, 0.02), 0.5);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  roughnessFactor = clamp(vPbr.x * (0.88 + 0.24 * mott) * (kind > 1.5 && kind < 2.5 ? 0.8 + 0.4 * (1.0 - grain) : 1.0), 0.04, 1.0);`).replace("#include <metalnessmap_fragment>","#include <metalnessmap_fragment>\n  metalnessFactor = vPbr.y;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
#ifndef AVATAR_LITE
  {
    float hh = surfH(vObj, kind);
    vec2 dh = vec2(dFdx(hh), dFdy(hh));
    // where the detail is finer than a pixel it would only sparkle: let it go
    float fade = 1.0 - smoothstep(0.004, 0.02, length(fwidth(vObj)));
    normal = perturb(-vViewPosition, normal, dh * fade, faceDirection);
  }
#endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  {
    float nv = clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
    float fres = pow(1.0 - nv, 2.2);
    // a glow trim, the face's light (brighter while they speak) and, for lumen, the rim
    // cloth: a soft sheen at grazing angles, lit by the ambient, as velvet and wool catch the room
    if (kind > 0.5 && kind < 1.5) totalEmissiveRadiance += diffuseColor.rgb * pow(1.0 - nv, 3.0) * 0.35 * (0.6 + 0.4 * mott);
    float glow = vPbr.z;
    float face = step(1.5, glow);   // a glow over 1.5 marks the face's light: it follows the voice
    glow = mix(glow, (glow - 1.5) * (0.55 + 1.6 * vVoice), face);
    totalEmissiveRadiance += vColor.rgb * glow;
    if (kind > 2.5 && kind < 3.5) totalEmissiveRadiance += vColor.rgb * (0.05 + 1.25 * fres);
  }`)};return m}
