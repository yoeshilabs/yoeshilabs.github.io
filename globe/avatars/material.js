const KEY="plain-avatar-v5";const BEND=`  if (uStage.w > 0.0) {
    // on the stage alone: its lamps are many times brighter than a screen can show, and metal under them was one white shape. The light a figure gives back
    // bends over from 0.45 up and never passes 1.05, its color kept, so the form still reads; the face's own light is left as it is
    vec3 aAt = cameraPosition - transpose(mat3(viewMatrix)) * vViewPosition, aLit = max(outgoingLight - totalEmissiveRadiance, vec3(0.0));
    float aTop = max(aLit.r, max(aLit.g, aLit.b)), aOver = max(aTop - 0.45, 0.0) / 0.6, aOn = 1.0 - smoothstep(uStage.w, uStage.w + 1.5, distance(aAt, uStage.xyz));
    if (aOver > 0.0) outgoingLight = totalEmissiveRadiance + aLit * mix(1.0, (0.45 + 0.6 * aOver / (1.0 + aOver)) / aTop, aOn);
  }
`;const VERT_HEAD=`
attribute vec4 pbr;
varying vec4 vPbr;
varying vec3 vObj;
varying float vVoice;
varying float vFace;
varying float vEye;
`;const FRAG_HEAD=`
varying vec4 vPbr;
varying vec3 vObj;
varying float vVoice;
varying float vFace;
varying float vEye;
uniform vec4 uStage;   // where the stage is and how far it reaches (0: nowhere)
uniform vec3 uFillS, uFillG, uRim;   // the audience light (avatar.js roomLight): a soft fill from above and below and a rim, on the figures alone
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
  if (kind < 4.5) return vnoise(vec3(p.x * 40.0, p.y * 420.0, p.z * 40.0)) * 0.00025 + vnoise(p * 30.0) * 0.0004;
  if (kind < 6.5) return vnoise(vec3(p.x * 300.0, p.y * 9.0, p.z * 300.0)) * 0.00016;   // oiled wood: its fibres stand a little
  return vnoise(vec3(p.x * 50.0, p.y * 1100.0, p.z * 50.0)) * 0.00012 + vnoise(p * 24.0) * 0.0003;   // turned brass
}
vec3 perturb(vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float fd) {
  vec3 sx = dFdx(surf_pos), sy = dFdy(surf_pos), n = surf_norm;
  vec3 r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1) * fd;
  vec3 grad = sign(det) * (dHdxy.x * r1 + dHdxy.y * r2);
  return normalize(abs(det) * surf_norm - grad);
}
`;export function makeMaterial(THREE,opts={}){const lite=!!opts.lite;const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:1,envMapIntensity:opts.envMapIntensity??1});m.userData.fill=opts.fill||{sky:{value:new THREE.Color(0,0,0)},ground:{value:new THREE.Color(0,0,0)},rim:{value:new THREE.Color(0,0,0)}};m.customProgramCacheKey=()=>KEY+(lite?"-lite":"")+(opts.veil?"-veil":"");if(lite)m.defines={AVATAR_LITE:1};m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\n"+VERT_HEAD).replace("#include <begin_vertex>",`#include <begin_vertex>
  vPbr = pbr; vObj = position; vFace = step(1.5, pbr.z);
#ifdef USE_SKINNING
  vVoice = clamp(length(getBoneMatrix(6.0)[0].xyz) - 1.0, 0.0, 1.0);
  vEye = clamp((length(getBoneMatrix(6.0)[1].xyz) - 1.0) / 0.4, -1.0, 1.0);
  if (pbr.z < -0.0005) {
    // a lip of the face's light: it slides along the glass, up or down, by the voice
    vec3 way = vec3(0.0, pbr.z < -0.0015 ? -1.0 : 1.0, 0.0);
    float across = clamp(position.x / 0.075, -1.0, 1.0);
    transformed += (way - objectNormal * dot(objectNormal, way)) * vVoice * (1.0 - 0.8 * across * across) * 0.011;
  }
#else
  vVoice = 0.0; vEye = 0.0;
#endif`);s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\n"+FRAG_HEAD).replace("#include <color_fragment>",`#include <color_fragment>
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
  if (kind > 2.5 && kind < 3.5) diffuseColor.rgb = mix(diffuseColor.rgb * 0.1, vec3(0.012, 0.008, 0.02), 0.5);
  // ---- the look study's surfaces
  float avLate = 0.3, avBrush = 0.5, avPat = 0.0;
  if (kind > 5.5 && kind < 6.5) {
    float sp = kind - 6.0;   // sp: this piece's own number, -0.4 to 0.4
#ifdef AVATAR_LITE
    diffuseColor.rgb *= 0.88 * (1.0 + 0.13 * sp);
#else
    vec2 pith = vec2(0.85 + sp * 1.1, -0.42 + sp * 0.9);                     // where the tree's heart ran: well to one side, so no face shows a bullseye
    float slow = fbm3(vec3(vObj.x * 5.0, vObj.y * 0.9, vObj.z * 5.0) + sp * 17.0);
    float wav = fbm3(vec3(vObj.x * 11.0, vObj.y * 2.6, vObj.z * 11.0) - sp * 9.0);   // the rings wander, and no two years grew alike
    float rr = (length(vObj.xz - pith) + slow * 0.03 + wav * 0.012 + vObj.y * 0.03 * sp) * 230.0;   // a ring each 4.3 mm or so
    float ring = fract(rr), late = smoothstep(0.5, 0.88, ring) * (1.0 - smoothstep(0.92, 1.0, ring));   // the dark late wood closing each ring
    float band = fract(rr / 6.0), wide = smoothstep(0.0, 0.5, band) * (1.0 - smoothstep(0.6, 1.0, band));   // the figure seen from across a room
    float px = length(fwidth(vObj));                                           // how much of the figure one pixel covers
    float near = 1.0 - smoothstep(0.0008, 0.0035, px), close = 1.0 - smoothstep(0.0004, 0.0018, px);
    late = mix(0.3, late, near);
    float fib = vnoise(vec3(vObj.x * 700.0, vObj.y * 14.0, vObj.z * 700.0)), pore = smoothstep(0.7, 0.95, vnoise(vec3(vObj.x * 420.0, vObj.y * 30.0, vObj.z * 420.0)));
    float tone = (1.0 + 0.2 * (slow - 0.5) + 0.13 * sp) * (0.94 + 0.12 * wide);
    diffuseColor.rgb *= tone * (1.0 - (0.16 + 0.24 * wav) * late) * (1.0 - close * (0.12 * (fib - 0.5) + 0.2 * pore));
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.06, 0.92, 0.8), late * 0.5);   // late wood is redder
    avLate = late;
#endif
  } else if (kind > 7.5) {
#ifdef AVATAR_LITE
    diffuseColor.rgb *= 0.86;
#else
    avBrush = vnoise(vec3(vObj.x * 50.0, vObj.y * 1100.0, vObj.z * 50.0));
    avPat = kind < 8.5 ? smoothstep(0.5, 0.85, fbm3(vObj * 21.0 + 3.7)) : 0.0;
    diffuseColor.rgb *= (0.9 + 0.2 * avBrush) * mix(vec3(1.0), vec3(0.55, 0.42, 0.3), avPat * 0.7);
#endif
  }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  roughnessFactor = clamp(vPbr.x * (0.88 + 0.24 * mott) * (kind > 1.5 && kind < 2.5 ? 0.8 + 0.4 * (1.0 - grain) : 1.0), 0.04, 1.0);
  if (kind > 5.5 && kind < 6.5) roughnessFactor = clamp(vPbr.x * (0.8 + 0.5 * avLate + 0.16 * mott), 0.04, 1.0);
  else if (kind > 7.5) roughnessFactor = clamp(vPbr.x * (0.7 + 0.6 * avBrush) + 0.3 * avPat, 0.04, 1.0);`).replace("#include <metalnessmap_fragment>","#include <metalnessmap_fragment>\n  metalnessFactor = vPbr.y;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  vec3 avN0 = normal;   // the shape's own normal, for the audience light (which ignores the grain)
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
    // the light leans toward where the figure is about to look (only across the face's own light)
    glow *= 1.0 - 0.55 * vEye * clamp(vObj.x / 0.075, -1.0, 1.0) * step(0.001, vFace);
    totalEmissiveRadiance += vColor.rgb * max(glow, 0.0);
    if (kind > 2.5 && kind < 3.5) totalEmissiveRadiance += vColor.rgb * (0.05 + 1.25 * fres);
  }`).replace("#include <opaque_fragment>",`
  {
    // the audience light: no lamp in the room (so nothing else is lit or recompiled), the same on metal as on wood
    float aUp = 0.5 + 0.5 * dot(avN0, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz)), aNv = clamp(dot(avN0, geometryViewDir), 0.0, 1.0);
    vec3 aTake = material.diffuseColor + material.specularColor * 0.7;
    outgoingLight += aTake * (mix(uFillG, uFillS, aUp) + uRim * pow(1.0 - aNv, 3.0) * (0.35 + 0.65 * aUp));
  }
${BEND}#include <opaque_fragment>`);if(opts.veil){s.uniforms.uVeil=opts.veil;s.uniforms.uOwn=opts.own||{value:new THREE.Color(0,0,0)};s.uniforms.uOwnTo=opts.ownTo||{value:new THREE.Vector4(0,0,0,0)};s.uniforms.uOwnY=opts.ownY||{value:new THREE.Vector2(0,1)};s.fragmentShader=s.fragmentShader.replace("void main() {","uniform float uVeil;\nuniform vec3 uOwn;\nuniform vec4 uOwnTo;\nuniform vec2 uOwnY;\nvoid main() {\n  if (fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715)))) > uVeil) discard;").replace("outgoingLight += aTake * (mix(uFillG",`{ // a rim of its own. On a bright finish, soft and all round. On a dark one (uOwnTo.w) it would read as a glow round every joint, so there it is thin, half as strong,
      // and comes from above and from the stage's side (uOwnTo.xyz, in the world) alone: the head, shoulders and arms catch it, the legs hardly
      float oF = 1.0 - aNv, oSoft = pow(oF, 2.6) * (0.25 + 0.75 * aUp);
      vec3 oUp = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), oTo = (viewMatrix * vec4(uOwnTo.xyz, 0.0)).xyz;
      float oLit = max(clamp(dot(avN0, oUp), 0.0, 1.0), 0.8 * clamp((dot(avN0, oTo) + 0.3) / 1.3, 0.0, 1.0));
      float oHigh = smoothstep(0.40, 0.62, (vObj.y - uOwnY.x) / max(0.001, uOwnY.y - uOwnY.x));
      outgoingLight += uOwn * mix(oSoft, 0.5 * pow(oF, 5.0) * oLit * (0.12 + 0.88 * oHigh), uOwnTo.w); }
    outgoingLight += aTake * (mix(uFillG`)}s.uniforms.uStage=m.userData.fill.stage||{value:new THREE.Vector4(0,0,0,0)};s.uniforms.uFillS=m.userData.fill.sky;s.uniforms.uFillG=m.userData.fill.ground;s.uniforms.uRim=m.userData.fill.rim};return m}export function stageBend(root,stage){if(!(stage.value.w>0))return;root.traverse(o=>{for(const m of o.isMesh?[].concat(o.material):[]){if(!m.isMeshStandardMaterial||m.userData.bent)continue;m.userData.bent=true;m.onBeforeCompile=s=>{s.uniforms.uStage=stage;s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\nuniform vec4 uStage;").replace("#include <opaque_fragment>",BEND+"\n#include <opaque_fragment>")};m.customProgramCacheKey=()=>"own, on a stage";m.needsUpdate=true}})}
