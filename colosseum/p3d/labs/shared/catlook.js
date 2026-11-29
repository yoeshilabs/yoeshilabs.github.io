

import * as THREE from "three";
import { fineHairs } from "./hairs.js";
import { coatMaterial, furry, PART, COAT } from "../../src/coat.js";    

const PUPIL_OLD = "float pw = 0.15 + 0.4 * uPupil, pd = length(vec2(q.x / pw, q.y / 0.84));";
const CORNEA_OLD = "reflectedLight.directSpecular *= 4.0;";
const f3 = (v) => (+v).toFixed(3);

export const LOOKS = {
  now: {},
  eyes: { pupil: { tall: 0.66, min: 0.44, dilate: 0.12 }, eye: { size: 0.9, spread: 1.07 }, lid: { rest: 0.55, lower: 0 }, gloss: { cornea: 2.6 } },
  surface: { gloss: { iris: 0.15, cornea: 2.6, nose: 0.25 }, coat: { rough: 0.85, sheen: 0.9 } },
  plush: { pupil: { tall: 0.62, min: 0.5, dilate: 0.18 }, eye: { size: 0.9, spread: 1.07 }, lid: { rest: 0.45, lower: 0 }, gloss: { iris: 0.15, cornea: 2.4, nose: 0.2 },
    coat: { rough: 0.9, sheen: 1 }, ear: 1 },
  natural: { pupil: { tall: 0.74, min: 0.3, dilate: 0.08 }, eye: { size: 0.84, spread: 1.05 }, lid: { rest: 0.7, lower: 0 }, gloss: { iris: 0.35, cornea: 3, nose: 0.5 },
    coat: { rough: 0.8, sheen: 0.7 }, head: 0.88, muzzle: 0.06, ear: 0.4 },
};

LOOKS.plushMouth = { ...LOOKS.plush, mouth: 1 };


LOOKS.plushTemper = { ...LOOKS.plush, lid: { keep: 0.8, cap: 0.5, lower: 0 } };


LOOKS.plushTemper2 = { ...LOOKS.plush, lid: { keep: 1.3, cap: 0.6, lower: 0 }, pupil: { ...LOOKS.plush.pupil, dilate: 0.18, coolDilate: 0.04 } };    


const ALM0 = { corner: 68, up: 50, down: 38, tilt: 0.16 };
LOOKS.almond = { ...LOOKS.plushTemper2, almond: { ...ALM0 } };
LOOKS.almondRim = { ...LOOKS.plushTemper2, almond: { ...ALM0, rim: 1 } };
const ALM = ALM0;
for (const [name, rim] of [["almond", 0], ["almondRim", 1]]) for (const lash of ["ticks", "corner", "line"]) LOOKS[name + "L" + lash[0].toUpperCase() + lash.slice(1)] = { ...LOOKS.plushTemper2, almond: { ...ALM, rim, lash } };    


{ const A0 = LOOKS.almondRim, eye0 = A0.eye, g0 = A0.gloss;
  LOOKS.cuteLow = { ...A0, eye: { ...eye0, drop: 0.1 } };                         
  LOOKS.cuteWide = { ...A0, eye: { ...eye0, spread: 1.3 } };                      
  LOOKS.cuteNose = { ...A0, nose: 0.78 };                                         
  LOOKS.cuteEars = { ...A0, ear: 0.6, earTip: 1 };                                
  LOOKS.cuteBright = { ...A0, gloss: { ...g0, cornea: 4.2 } };                    
  LOOKS.cuteMouth = { ...A0, mouth: 1 };
  LOOKS.cuteAll = { ...A0, eye: { ...eye0, drop: 0.1, spread: 1.3 }, nose: 0.78, ear: 0.6, earTip: 1, gloss: { ...g0, cornea: 4.2 } };
  LOOKS.cuteAllMouth = { ...LOOKS.cuteAll, mouth: 1 }; }




const EYE_UP = 1.06;
LOOKS.worldsRim = { ...LOOKS.cuteAll, almond: { ...ALM0, rim: 1, lash: "ticks" }, fitWear: 1 };
LOOKS.worlds = { ...LOOKS.cuteAll, eye: { ...LOOKS.cuteAll.eye, size: (LOOKS.cuteAll.eye.size ?? 1) * EYE_UP }, almond: { ...ALM0, rim: 0, lash: "ticks" }, fitWear: 1, tone: "face", paleLash: "gray", paleStyle: "lit", hairs: { form: 1, lit: 1, lash: { wide: 0.95, tall: 1.08, pale: 1.75 } } };    
      
 
LOOKS.worldsFur = { ...LOOKS.worlds, almond: { ...LOOKS.worlds.almond, fur: 1 } };
LOOKS.wearBefore = { ...LOOKS.worldsFur, wearWrap: 0 };    
LOOKS.worldsFurDark = { ...LOOKS.worlds, almond: { ...LOOKS.worlds.almond, fur: 1, rim: "dark" } };
LOOKS.worldsMuzzle = { ...LOOKS.worlds, sculpt: 1 };    
LOOKS.worldsRoomy = { ...LOOKS.worlds, fitWear: 1.18 };    
LOOKS.worldsUnfitted = { ...LOOKS.worlds, fitWear: 0 };    



LOOKS.toneFace = { ...LOOKS.worldsFur, tone: "face" };
LOOKS.toneFaceGray = { ...LOOKS.worldsFur, tone: "face", paleLash: "gray" };
LOOKS.toneSeed = { ...LOOKS.worldsFur, tone: "seed" };
LOOKS.toneDark = { ...LOOKS.worldsFur, tone: "dark" }; LOOKS.toneLight = { ...LOOKS.worldsFur, tone: "light" };


const OLD_HAIRS = { paleStyle: undefined, hairs: null };    
LOOKS.hairsBefore = { ...LOOKS.worldsFur, ...OLD_HAIRS };
LOOKS.hairForm = { ...LOOKS.worldsFur, ...OLD_HAIRS, hairs: { form: 1 } };
LOOKS.hairLit = { ...LOOKS.worldsFur, ...OLD_HAIRS, paleStyle: "lit", hairs: { form: 1, lit: 1 } };
LOOKS.hairFull = { ...LOOKS.hairLit, hairs: { form: 1, lit: 1, density: "full" } };    
 
LOOKS.lashA = { ...LOOKS.hairLit, hairs: { form: 1, lit: 1, lash: { wide: 0.86, tall: 1.04, pale: 1.5 } } };
LOOKS.lashB = { ...LOOKS.hairLit, hairs: { form: 1, lit: 1, lash: { wide: 0.95, tall: 1.08, pale: 1.75 } } };
LOOKS.lashC = { ...LOOKS.hairLit, hairs: { form: 1, lit: 1, lash: { wide: 1.05, tall: 1.14, pale: 2.0 } } };
LOOKS.hairFew = { ...LOOKS.hairLit, hairs: { form: 1, lit: 1, density: "few" } };



const TONES = { dark: { whisker: "#1a1420", lash: "#1d1326" }, light: { whisker: "#f3eee3", lash: "#f6f1e8" }, gray: "#6d6480" };    
const bright = (hex) => { const c = new THREE.Color(hex || "#888888"); return c.r * 0.3 + c.g * 0.59 + c.b * 0.11; };    


let toneRenderer = null; export function catLookRenderer(renderer) { toneRenderer = renderer; }
function drawnBrightness(mesh, renderer) { const u = mesh && mesh.material && mesh.material.userData && mesh.material.userData.u; if (!u || !renderer || !mesh.geometry.attributes.uv) return null;
  try { const N = 24, rt = new THREE.WebGLRenderTarget(N, N), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 2), sc = new THREE.Scene(), uni = { ...u }; if (!uni.uRest) uni.uRest = { value: new THREE.Matrix4() };
    const m = new THREE.ShaderMaterial({ uniforms: uni, side: THREE.DoubleSide, depthTest: false, vertexShader: "uniform mat4 uRest; varying vec3 vCat, vLoc, vBase, vEye; varying float vShell; void main(){ vBase = position; vLoc = position; vEye = position; vCat = (uRest * vec4(position, 1.0)).xyz; vShell = 0.0; gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0); }",
      fragmentShader: `${COAT}\nvoid main(){ vec3 e; vec3 c = coat(e); gl_FragColor = vec4(c, 1.0); }` }); sc.add(new THREE.Mesh(mesh.geometry, m));
    const keep = renderer.getRenderTarget(), cc = renderer.getClearColor(new THREE.Color()), ca = renderer.getClearAlpha(); renderer.setRenderTarget(rt); renderer.setClearColor(0, 0); renderer.clear(); renderer.render(sc, cam); const px = new Uint8Array(N * N * 4); renderer.readRenderTargetPixels(rt, 0, 0, N, N, px);
    renderer.setRenderTarget(keep); renderer.setClearColor(cc, ca); rt.dispose(); m.dispose(); let sum = 0, n = 0; for (let i = 0; i < px.length; i += 4) if (px[i + 3] > 127) { sum += (px[i] * 0.3 + px[i + 1] * 0.59 + px[i + 2] * 0.11) / 255; n++; } return n > 8 ? sum / n : null; } catch { return null; } }


export function whiskerTone(av, look = {}, renderer = toneRenderer) {
  if (!av || !look.tone || av.__tone) return av && av.__tone; const L = av.L || {}, W = String(L.whiteMode || "None");
  const whiteFace = /Tuxedo|Bicolor|Harlequin|Van|Blaze/.test(W), guessM = whiteFace ? bright(L.white || "#f4f6fb") : bright(L.muz || L.body), guessE = /Harlequin|Van/.test(W) ? bright(L.white || "#f4f6fb") : bright(L.body);
  const drawnM = drawnBrightness(av.pads && av.pads[0], renderer), lidMesh = av.__lids && av.__lids[0], drawnE = drawnBrightness(lidMesh, renderer), muzzle = drawnM ?? guessM, eyeFur = drawnE ?? guessE;
  let tone = look.tone; if (tone === "face") tone = (muzzle + eyeFur) / 2 < 0.16 ? "dark" : "light";
  if (tone === "seed") { let h = 2166136261; for (const ch of String((av.G && (av.G.NAME || av.G.KEY)) || "cat")) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); tone = (h >>> 0) % 2 ? "dark" : "light"; }
  const T = TONES[tone] || TONES.light, ws = (av.whiskers || []).map(([w]) => w).filter(Boolean);
  if (ws.length) { const m = ws[0].material.clone(); m.color.set(T.whisker); if (m.emissive) { m.emissive.set(T.whisker); m.emissiveIntensity = tone === "dark" ? 0.05 : 0.18; } for (const w of ws) { w.material = m; w.traverse((o) => { if (o.isMesh) o.material = m; }); } }
  

  const pale = tone === "light" && look.paleLash === "gray" && eyeFur > 0.3, lash = pale ? "#ffffff" : T.lash; let lm = null, em = null;
  const lashes = []; av.root.traverse((o) => { if (o.isMesh && o.name === "almondLash") lashes.push(o); });
  

  const style = pale ? (look.paleStyle || "edge") : "", lit = style === "lit" || style === "few";
  lashes.forEach((o, i) => { if (!lm) { lm = lit ? new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.6 }) : o.material.clone(); if (!lit) lm.color.set(style === "soft" ? "#b9b1ba" : lash); } o.material = lm; if (!pale) return;
    if (style === "edge") { o.scale.set(1.5, 1.1, 1.5); o.renderOrder = 2; if (!em) { em = o.material.clone(); em.color.set(TONES.gray); } const edge = new THREE.Mesh(o.geometry, em); edge.name = "almondLashEdge"; edge.scale.set(1.9, 1.03, 1.9); edge.position.z = -0.004; edge.castShadow = false; o.add(edge); }
    else if (style === "fine") o.scale.set(1.0, 1.06, 1.0); else if (style === "soft") o.scale.set(1.35, 1.08, 1.35); else if (style === "lit") o.scale.set(1.6, 1.12, 1.6); else if (style === "few") { o.scale.set(1.25, 1.12, 1.25); if (i % 2) o.visible = false; } });
  fineHairs(av, look.hairs);    
  return (av.__tone = { tone, lash, muzzle: +muzzle.toFixed(3), eyeFur: +eyeFur.toFixed(3), read: drawnM != null ? "drawn" : "genes" });
}



export function softIdle(av, k = 1) {
  if (!av || av.__soft) return av; av.__soft = k; const up = av.update.bind(av), b = av.b;
  av.update = (m) => { const r = up(m); const w = k * Math.max(0, 1 - (m.speed || 0)) * (m.emote ? 0 : 1) * (m.air ? 1 - m.air : 1); if (w > 0) {
      b.shL.rotation.z -= av.spl * 0.62 * w; b.shR.rotation.z += av.spl * 0.62 * w; b.shL.rotation.x -= 0.42 * w; b.shR.rotation.x -= 0.42 * w;
      b.elL.rotation.x -= 0.45 * w; b.elR.rotation.x -= 0.45 * w; } return r; };
  return av;
}

export function catLook(av, look = {}) {
  if (!av || av.__look) return av; av.__look = look;
  const L = av.L, head = av.b.head, P = look.pupil, E = look.eye, LD = look.lid, G = look.gloss, C = look.coat;
  const key = JSON.stringify(look);
   
  if (LD || P) { L.bear = L.bear.slice(); if (LD && LD.keep != null) L.bear[0] = Math.min(LD.cap ?? 1, L.bear[0] * LD.keep); else if (LD && LD.rest != null) L.bear[0] *= LD.rest; if (P && P.dilate) L.bear[5] = Math.min(1, L.bear[5] + (P.coolDilate != null && L.bear[5] < 0.45 ? P.coolDilate : P.dilate));     }
   
  const cov = L.cov, oldC = av.eyes.map((e) => e.getWorldPosition(new THREE.Vector3()));
  for (const e of av.eyes) {
    const [ball, cornea, lid, low] = e.children;
    if (P) { const tall = f3(P.tall ?? 0.84), min = f3(P.min ?? 0.15), span = f3(0.55 - (P.min ?? 0.15)), was = ball.material.onBeforeCompile;
      ball.material.onBeforeCompile = function (s, r) { was.call(this, s, r); s.fragmentShader = s.fragmentShader.replace(PUPIL_OLD, `float pw = ${min} + ${span} * uPupil, pd = length(vec2(q.x / pw, q.y / ${tall}));`); };
      ball.material.customProgramCacheKey = () => "iris|" + key; }
    if (G && G.iris != null) ball.material.clearcoat = G.iris;
    if (G && G.cornea != null) { const was = cornea.material.onBeforeCompile;
      cornea.material.onBeforeCompile = function (s, r) { was.call(this, s, r); s.fragmentShader = s.fragmentShader.replace(CORNEA_OLD, `reflectedLight.directSpecular *= ${f3(G.cornea)};`); };
      cornea.material.customProgramCacheKey = () => "cornea|" + key; }
    if (LD && LD.lower === 0) low.userData.restHide = true;
    else if (LD && LD.lower != null && LD.lower !== 1) { const r = 0.25, k = Math.max(0.2, LD.lower), ge = new THREE.SphereGeometry(r * 1.04, 40, 12, 0, Math.PI * 2, Math.PI * (1 - 0.28 * k), Math.PI * 0.28 * k), n = ge.attributes.normal, v = new THREE.Vector3();
      for (let i = 0; i < n.count; i++) { v.set(n.getX(i), n.getY(i) + 0.55, n.getZ(i) + 1.1).normalize(); n.setXYZ(i, v.x, v.y, v.z); }    
      low.geometry.dispose(); low.geometry = ge; }
    if (E) { const s = E.size ?? 1, sp = E.spread ?? 1, x0 = e.position.x, y0 = e.position.y, z0 = e.position.z; e.scale.multiplyScalar(s); e.position.x *= sp; e.position.y -= E.drop || 0;
       
      e.position.z = headZ(L, e.position.x, e.position.y) - (headZ(L, x0, y0) - z0) + 0.14 * (1 - s); e.rotation.y *= e.position.x / x0; }
  }
  if (LD && LD.lower === 0 && !av.__lowHide) { av.__lowHide = true; const up = av.update.bind(av);    
    av.update = (m) => { const r = up(m); for (const e of av.eyes) { e.children[3].visible = false; } return r; }; }
  if (look.sculpt) sculptMuzzle(av, look.sculpt);
  if (look.almond) almondEyes(av, look.almond);
  if (look.fitWear) { fitEyewear(av, look); fitCowl(av); }
   
  if (look.muzzle) { const m = look.muzzle; for (const p of av.pads) p.position.z += m; av.mouth.chin.position.z += m * 0.8; av.mouth.g.position.z += m;
    for (const [w] of av.whiskers) w.position.z += m;
    for (const o of head.children) if (o.isMesh && Math.abs(o.position.y + 0.2) < 1e-6 && Math.abs(o.position.z - 0.93) < 1e-6) { o.position.z += m * 1.1; o.scale.z *= 1.15; } }
   
  if (look.ear) for (const e of av.ears) { const k = look.ear; e.scale.set(1 + 0.08 * k, 1 - 0.12 * k, 1); if (e.userData.ear) e.userData.ear.h *= 1 - 0.12 * k; }
   
  if (look.earTip) for (const e of av.ears) { const seen = new Set(); e.traverse((m) => { const g = m.isMesh && m.geometry; if (!g || seen.has(g) || g.type !== "ConeGeometry" || !g.parameters || g.parameters.height < 0.3) return; seen.add(g);
       
      const p = g.attributes.position, h = g.parameters.height, k = look.earTip; for (let i = 0; i < p.count; i++) { const t = p.getY(i) / h; if (t <= 0.5 || t > 0.9995) continue;
        const u = (t - 0.5) / 0.5, w = 1 + k * u * Math.max(0, 0.55 / Math.sqrt(1 - t) - 1); p.setXYZ(i, p.getX(i) * w, (0.5 + 0.5 * (u - 0.1 * k * u * u)) * h, p.getZ(i) * w); }
      for (let i = 0; i < p.count; i++) if (p.getY(i) / h > 0.9995) p.setY(i, (1 - 0.05 * k) * h);
      p.needsUpdate = true; g.computeVertexNormals(); }); }
   
  if (look.nose && look.nose !== 1) for (const o of head.children) if (o.isMesh && Math.abs(o.position.y + 0.2) < 1e-6 && Math.abs(o.position.x) < 1e-6 && o.material.isMeshPhysicalMaterial) o.scale.multiplyScalar(look.nose);
   
  if (look.head && look.head !== 1) head.scale.multiplyScalar(look.head);
   
  if (G && G.nose != null) for (const o of head.children) if (o.isMesh && Math.abs(o.position.y + 0.2) < 1e-6 && o.material.isMeshPhysicalMaterial) {
    o.material.clearcoat *= G.nose; o.material.roughness = THREE.MathUtils.lerp(0.75, o.material.roughness, G.nose); o.material.sheen = 0.6 * (1 - G.nose); o.material.sheenRoughness = 0.5; }
   
  if (C) for (const m of av.mats) { if (!m.isMeshPhysicalMaterial || m.metalness > 0.1) continue; if (C.rough != null) m.roughness = Math.max(m.roughness, C.rough); if (C.sheen != null) { m.sheen = C.sheen; m.sheenRoughness = 0.75; } }
   
  if (look.mouth) av.__mouthShade = mouthShade(av, look.mouth);
   
  const root = av.root; root.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  root.traverse((o) => { if (o.isMesh && !o.isInstancedMesh && o.material && o.material.userData && o.material.userData.u && o.material.userData.u.uRest) o.material.userData.u.uRest.value.multiplyMatrices(inv, o.matrixWorld); });
  if (cov && (E || look.head || look.muzzle)) av.eyes.forEach((e, i) => { const was = inv.clone(), at = oldC[i].applyMatrix4(was); let best = -1, bd = 1e9;
    for (let j = 0; j < cov.n.value; j++) { const c = cov.c.value[j]; const d = Math.hypot(c.x - at.x, c.y - at.y, c.z - at.z); if (c.w > 0.05 && d < bd) { bd = d; best = j; } }
    if (best < 0 || bd > 0.2) return; const c = e.getWorldPosition(new THREE.Vector3()).applyMatrix4(inv);
    

    cov.c.value[best].set(c.x, c.y, c.z, 0.25 * e.scale.x * (look.almond && look.almond.fur ? 0.82 : look.almond ? 0.98 : 1.045)); });    
  return av;
}



function almondEyes(av, A) {
   
  const LASH = (av.L.hatted ? 0.5 : 1) * (wearsSpecs(av) ? 0.75 : 1), CLOSE = /Cowl|Helmet|Nemes|Hood/i.test(String((av.G && av.G.HAT) || ""));    
  const r = 0.25, D = Math.PI / 180, c = A.corner * D, R1 = r * 1.05, R2 = r * 1.043, Y = new THREE.Vector3(0, 1, 0);
  const capOf = (e) => {  
    const k = Math.sin(e) / (Math.cos(c) - Math.cos(e)), sgn = e > 0 ? 1 : -1, n = new THREE.Vector3(0, sgn, sgn * k).normalize(); if (n.y * sgn < 0) n.negate();
    return { n, th: Math.acos(THREE.MathUtils.clamp(n.z * Math.cos(c), -1, 1)) }; };
  const soft = (g) => { const n = g.attributes.normal, v = new THREE.Vector3(); for (let i = 0; i < n.count; i++) { v.set(n.getX(i), n.getY(i) + 0.55, n.getZ(i) + 1.1).normalize(); n.setXYZ(i, v.x, v.y, v.z); } return g; };
  const mkCap = (R, cap) => { const g = new THREE.SphereGeometry(R, 56, 28, 0, Math.PI * 2, 0, cap.th); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(Y, cap.n)); return soft(g); };
   
  

  const edge = (cap, R, sgn, inset = 0.97) => { const C = cap.n.clone().multiplyScalar(R * Math.cos(cap.th)), u = new THREE.Vector3(1, 0, 0), v = new THREE.Vector3().crossVectors(cap.n, u).normalize(), rr = R * Math.sin(cap.th), lim = R * Math.sin(c) * inset, pts = [];
    for (let i = 0; i <= 360; i++) { const a = i / 360 * Math.PI * 2, p = C.clone().addScaledVector(u, Math.cos(a) * rr).addScaledVector(v, Math.sin(a) * rr); if (p.y * sgn > 0 && Math.abs(p.x) <= lim) pts.push(p); }
    return pts.sort((a, b) => a.x - b.x); };
  const tube = (pts, rad, mat) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, rad, 6), mat);
  const U = capOf(A.up * D), Lw = capOf(-A.down * D), coat = new THREE.Color(av.L.body || "#888888"), dark = coat.r * 0.3 + coat.g * 0.59 + coat.b * 0.11 < 0.35;
  const lashCol = dark ? coat.clone().multiplyScalar(0.4) : new THREE.Color("#1d1326"), lm = new THREE.MeshBasicMaterial({ color: lashCol });
  const parts = av.eyes.map((e) => { const [ball, cornea, lid, low] = e.children, side = e.userData.side || Math.sign(e.position.x) || 1, tilt = A.tilt * side;
    const gU = mkCap(R1, U), gD = mkCap(R2, Lw), F = A.fur ? { len: 0.6, shells: 8, ring: 0.3, ...(A.fur === 1 || A.fur === true ? {} : A.fur) } : null;
    const up = F ? furry(gU, lidCoat(av, U, F), F.shells) : new THREE.Mesh(gU, lid.material), dn = F ? furry(gD, lidCoat(av, Lw, F), F.shells) : new THREE.Mesh(gD, low.material); up.name = "almondUp"; dn.name = "almondDown";
    if (F) for (const m of [up, dn]) { m.castShadow = false; if (m.userData.shells) m.userData.shells.castShadow = false; (av.__lids || (av.__lids = [])).push(m); }
    for (const m of [up, dn]) { m.rotation.order = "ZXY"; m.rotation.z = tilt; m.castShadow = false; m.receiveShadow = true; e.add(m); }
    e.position.z -= A.sink ?? 0.03;    
    if (A.rim === "dark") {   for (const [cap, R, sg, host] of [[Lw, R2 * 1.012, -1, dn], [U, R1 * 1.008, 1, up]]) { const ln = tube(edge(cap, R, sg), r * 0.02, lm); ln.name = "almondRim"; host.add(ln); } }
    else if (A.rim) { const rim = tube(edge(Lw, R2 * 1.012, -1), r * 0.03, new THREE.MeshBasicMaterial({ color: dark ? 0xf4efe6 : 0xfffaf2, transparent: true, opacity: dark ? 0.9 : 0.75 })); rim.name = "almondRim"; dn.add(rim); }
    const E = edge(U, R1 * 1.006, 1);    
    if (A.lash === "line") { const ln = tube(E, r * 0.03, lm); ln.name = "almondLash"; up.add(ln); }
    if (A.lash === "ticks" || A.lash === "corner") {  
      const n0 = A.lash === "ticks" ? 6 : 3, n = CLOSE ? n0 - 1 : n0, span = E.length - 1;
      for (let i = 0; i < n; i++) { const u = A.lash === "ticks" ? 0.2 + 0.66 * i / (n0 - 1) : 0.78 + 0.1 * i, len = LASH * r * (A.lash === "ticks" ? 0.3 + 0.1 * u : 0.36 + 0.05 * i), k = Math.round((side > 0 ? u : 1 - u) * span), p = E[THREE.MathUtils.clamp(k, 0, span)];
        const g = new THREE.ConeGeometry(r * (A.lash === "ticks" ? 0.02 : 0.016), len, 5, 8); g.translate(0, len / 2, 0); const q = g.attributes.position;
        for (let v = 0; v < q.count; v++) { const t = q.getY(v) / len; q.setX(v, q.getX(v) + side * len * (0.2 + 0.5 * u) * t * t); q.setZ(v, q.getZ(v) - len * 0.22 * t * t); }
        const t = new THREE.Mesh(g, lm), dir = new THREE.Vector3(0.22 * side * (0.2 + u), 1, -0.12).normalize(); t.quaternion.setFromUnitVectors(Y, dir); t.position.copy(p); t.name = "almondLash"; up.add(t); } }
    lid.visible = false; low.visible = false; return { lid, low, up }; });
   
  if (av.__lids) { av.root.updateMatrixWorld(true); const hi = new THREE.Matrix4().copy(av.b.head.matrixWorld).invert(); for (const m of av.__lids) m.material.userData.u.uLidHead.value.multiplyMatrices(hi, m.matrixWorld); }
   
  const base = av.update.bind(av), span = (A.up + A.down) * D;
  av.update = (m) => { const out = base(m); for (const p of parts) { const lidK = THREE.MathUtils.clamp((p.lid.rotation.x + 1.25) / 2.75, 0, 1); p.up.rotation.x = span * THREE.MathUtils.clamp((lidK - 0.06) / 0.94, 0, 1); p.lid.visible = false; p.low.visible = false; } return out; };
}



function fitEyewear(av, look) {
  const head = av.b.head, L = av.L, x0 = 0.37 * (L.cw || 1), e = av.eyes.find((q) => q.position.x > 0), ex = e.position.x, ey = e.position.y, dy = ey - 0.07, D = Math.PI / 180;
  const sigs = [].concat(L.sig || [], av.G ? [av.G.SPECS, av.G.EYEWEAR] : []).filter(Boolean).map(String), has = (re) => sigs.some((x) => re.test(x));
  

  const band = head.children.find((o) => o.isGroup && Math.abs(o.position.z - 1.04) < 1e-6 && Math.abs(o.position.y - 0.07) < 1e-6);
  if (band) { band.position.y += dy; if (has(/Eyepatch/i)) band.position.x -= ex - x0;
    if (look.wearWrap !== 0) {   if (!has(/Visor/i)) band.position.z += headZ(L, ex, ey) - headZ(L, x0, 0.07);     if (has(/Agent Shades|Ski Goggles/i)) band.scale.x *= 1 + 0.6 * (ex / x0 - 1); }
    const mats = new Set(); band.traverse((c) => { if (c.isMesh) mats.add(c.material); }); for (const c of head.children) if (c.isMesh && c.geometry.type === "TubeGeometry" && mats.has(c.material)) c.position.y += dy; }
   
  const g = head.children.find((o) => o.isGroup && Math.abs(o.position.z - 1.09) < 1e-6 && Math.abs(o.position.y - 0.07) < 1e-6 && o.children.some((c) => c.isMesh && c.material && c.material.transparent)); if (!g) return;
  const l0 = g.children.find((c) => c.isMesh && c.material.transparent && c.position.x > 0); if (!l0) return;
  l0.geometry.computeBoundingBox(); const bb = l0.geometry.boundingBox, hw0 = (bb.max.x - bb.min.x) / 2, hh0 = (bb.max.y - bb.min.y) / 2, A = look.almond || { corner: 80, up: 60, down: 60 };
  

  const needW = 0.25 * e.scale.x * Math.sin(A.corner * D) * 0.92 + 0.02, needH = 0.25 * e.scale.y * Math.max(Math.sin(A.up * D), Math.sin(A.down * D)) + 0.02;
  const wide = has(/Heart/i) ? 1.2 : has(/Star/i) ? 1.25 : has(/Aviator/i) ? 1.1 : 1, k = Math.max(1, needW / hw0, needH / hh0) * wide * (typeof look.fitWear === "number" ? look.fitWear : 1);    
  if (look.wearWrap !== 0) {   

    const W = typeof look.wearWrap === "object" ? look.wearWrap : {}, back = headZ(L, ex, ey) - headZ(L, x0, 0.07) + (W.off ?? -0.05), yaw = Math.min(W.max ?? 0.85, 0.3 + (W.turn ?? 1.4) * (Math.atan2(ex, headZ(L, ex, ey)) - Math.atan2(x0, headZ(L, x0, 0.07))));
    const room = has(/Heart/i) ? (W.heart ?? 1.08) : has(/Star/i) ? (W.star ?? 1.12) : has(/Aviator/i) ? 1.04 : 1, kw = Math.max(needW / hw0, needH / hh0) * room * (W.size ?? 0.93) * (typeof look.fitWear === "number" ? look.fitWear : 1), frames = new Set();
    const hinge0 = new THREE.Vector3(x0 + hw0 * Math.cos(0.3), 0, -hw0 * Math.sin(0.3)), hinge1 = new THREE.Vector3(ex + kw * hw0 * Math.cos(yaw), dy, back - kw * hw0 * Math.sin(yaw)), dh = hinge1.clone().sub(hinge0), inner = ex - kw * hw0 * Math.cos(yaw), innerZ = back + kw * hw0 * Math.sin(yaw);
    for (const c of g.children) { if (!c.isMesh) continue; const sd = Math.sign(c.position.x);
      if (Math.abs(Math.abs(c.position.x) - x0) < 1e-4) { c.position.set(sd * ex, c.position.y + dy, c.position.z + back); c.rotation.y = sd * yaw; c.scale.multiplyScalar(kw); if (c.material.transparent) c.material.opacity = c.material.opacity > 0.85 ? c.material.opacity : Math.min(c.material.opacity, 0.42); else frames.add(c.material); }
      else if (Math.abs(c.position.x) < 1e-4 && c.geometry.type === "TorusGeometry") { const gap0 = x0 - hw0; c.scale.x *= Math.max(0.04, inner) / gap0; c.position.y += dy; c.position.z += innerZ - hw0 * Math.sin(0.3); frames.add(c.material); }
      else if (c.geometry.type === "ConeGeometry") { c.position.set(sd * (ex + kw * hw0 * 0.9 * Math.cos(yaw)), c.position.y + dy + (kw - 1) * hh0 * 1.2 + 0.02, c.position.z + back - kw * hw0 * 0.9 * Math.sin(yaw) + hw0 * Math.sin(0.3)); c.scale.multiplyScalar(Math.min(kw, 1.25)); frames.add(c.material); }
      else { c.geometry.computeBoundingBox(); const sx = Math.sign(c.geometry.boundingBox.max.x + c.geometry.boundingBox.min.x + 2 * c.position.x) || 1; c.position.x += sx * dh.x; c.position.y += dh.y; c.position.z += dh.z; } }
    

    const fu = 0.012 + (L.furLen || 0) * 0.3, side = (y, z) => 1.06 * (L.cw || 1) * Math.sqrt(Math.max(0.05, 1 - (y / 0.92) ** 2 - (z / 0.94) ** 2)) + fu;    
    if (!has(/Monocle/i)) for (const c of head.children) if (c.isMesh && frames.has(c.material) && c.geometry.type === "TubeGeometry" && c.geometry.parameters && c.geometry.parameters.path) { const P0 = c.geometry.parameters.path.getPointAt(0), sd = Math.sign(P0.x) || 1, y = P0.y + dy, hx = hinge1.x, hz = g.position.z + hinge1.z, r = c.geometry.parameters.radius || 0.016;
        const pts = [new THREE.Vector3(hx, y, hz), new THREE.Vector3(Math.max(hx + 0.015, side(y, hz - 0.2)), y, hz - 0.2), new THREE.Vector3(side(y, 0.42) - fu * 0.5, y, 0.42), new THREE.Vector3(side(y, 0.2) - fu - 0.05, y - 0.01, 0.2), new THREE.Vector3(side(y, 0) - fu - 0.14, y - 0.04, 0)]    .map((q) => new THREE.Vector3(sd * q.x - c.position.x, q.y - c.position.y, q.z - c.position.z));
        c.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, "centripetal"), 28, r, 8, false); }
    av.__wear = { ex: +ex.toFixed(3), yaw: +yaw.toFixed(3), k: +kw.toFixed(3), back: +back.toFixed(3), hw0: +hw0.toFixed(3) };
    return; }
  const out = (ex + k * hw0) - (x0 + hw0), frames = new Set();
  for (const c of g.children) { if (!c.isMesh) continue; const sd = Math.sign(c.position.x);
    if (Math.abs(Math.abs(c.position.x) - x0) < 1e-4) { c.position.x = sd * ex; c.position.y += dy; c.scale.multiplyScalar(k); if (c.material.transparent) c.material.opacity = c.material.opacity > 0.85 ? c.material.opacity : Math.min(c.material.opacity, 0.42); else frames.add(c.material); }    
    else if (Math.abs(c.position.x) < 1e-4 && c.geometry.type === "TorusGeometry") {   const gap0 = x0 - hw0, gap = Math.max(0.04, ex - k * hw0); c.scale.x *= gap / gap0; c.position.y += dy; frames.add(c.material); }
    else if (c.geometry.type === "ConeGeometry") {   c.position.set(sd * (ex + k * hw0 * 0.92), c.position.y + dy + (k - 1) * hh0 * 1.2 + 0.03, c.position.z); c.scale.multiplyScalar(Math.min(k, 1.25)); frames.add(c.material); }
    else {   c.geometry.computeBoundingBox(); const sx = Math.sign(c.geometry.boundingBox.max.x + c.geometry.boundingBox.min.x + 2 * c.position.x) || 1; c.position.x += sx * out; c.position.y += dy; } }
   
  if (!has(/Monocle/i)) for (const c of head.children) if (c.isMesh && frames.has(c.material) && c.geometry.type === "TubeGeometry") {     c.geometry.computeBoundingBox(); const sd = Math.sign(c.geometry.boundingBox.max.x + c.geometry.boundingBox.min.x) || 1; c.position.x += sd * out; c.position.y += dy; }
}



function fitCowl(av) {
  let ink = null; const rings = []; av.root.traverse((o) => { if (!o.isMesh) return; const m = o.material; if (m && m.customProgramCacheKey && m.customProgramCacheKey() === "cowl") ink = m;
    if (o.geometry && o.geometry.type === "TorusGeometry" && Math.abs(o.scale.x - 0.27) < 1e-6 && Math.abs(o.scale.y - 0.23) < 1e-6) rings.push(o); });
  if (!ink) return; const e = av.eyes.find((q) => q.position.x > 0), ex = e.position.x, ey = e.position.y, rx = Math.max(0.27, 0.25 * e.scale.x + 0.03) * 1.05, ry = Math.max(0.23, 0.25 * e.scale.y + 0.03) * 1.05,     base = ink.onBeforeCompile;
  ink.onBeforeCompile = function (sh, r) { base.call(this, sh, r);
    sh.fragmentShader = sh.fragmentShader.replace("vec2 e = vec2(abs(p.x) - 0.37, p.y - 0.07);", `vec2 e = vec2(abs(p.x) - ${f3(ex)}, p.y - ${f3(ey)});`).replace("dot(e / vec2(0.27, 0.23), e / vec2(0.27, 0.23))", `dot(e / vec2(${f3(rx)}, ${f3(ry)}), e / vec2(${f3(rx)}, ${f3(ry)}))`); };
  ink.customProgramCacheKey = () => "cowl|" + f3(ex) + "|" + f3(ey) + "|" + f3(rx); ink.needsUpdate = true;
  for (const o of rings) { const sd = Math.sign(o.position.x) || 1; o.position.z -= headZ(av.L, 0.37, 0.07) - headZ(av.L, ex, ey) - 0.035;     o.position.x = sd * ex; o.position.y = ey; o.scale.set(rx, ry, 1); o.rotation.y = sd * 0.3 * ex / 0.37; }
}

const wearsSpecs = (av) => [].concat(av.L.sig || [], av.G ? [av.G.SPECS, av.G.EYEWEAR] : []).some((x) => /Glass|Aviator|Shade|Visor|Goggle|Monocle|Spec/i.test(String(x)));



function headZ(L, x, y) { const u = x / (1.06 * (L.cw || 1)), w = y / 0.92, z = Math.sqrt(Math.max(0, 1 - u * u - w * w)) * 0.94; return z > 0.6 ? 0.6 + (z - 0.6) * 0.75 : z; }



function lidCoat(av, cap, F) {
  const L = av.L, mat = coatMaterial(L, PART.head, { fur: (L.furLen || 0) * F.len }), u = mat.userData.u; mat.userData.shells = F.shells; av.mats.push(mat);
  Object.assign(u, { uShells: { value: F.shells }, uCovN: { value: 0 }, uLidHead: { value: new THREE.Matrix4() }, uLidN: { value: cap.n.clone() }, uLidTh: { value: cap.th }, uLidRing: { value: F.ring } });
  const base = mat.onBeforeCompile;
  mat.onBeforeCompile = function (s, r) { base.call(this, s, r); Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform mat4 uLidHead; uniform vec3 uLidN; uniform float uLidTh; varying float vLidM;")
      .replace("fl = max(fl, 0.004);", `fl = max(fl, 0.004);
      vLidM = uLidTh - acos(clamp(dot(normalize(position), uLidN), -1.0, 1.0));   /* how far this point is in from the lid's edge, as an angle */
      fl *= smoothstep(0.03, 0.42, vLidM);                                         /* no fur at the lash line, the coat's length a little way back */
      vLoc = (uLidHead * vec4(position, 1.0)).xyz; vBase = vLoc;                   /* the head's coat, read at this lid's place on the head */`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uLidRing; varying float vLidM;")
      .replace("vec3 coatEmis; vec3 coatCol = coat(coatEmis); diffuseColor.rgb *= coatCol;", `vec3 coatEmis; vec3 coatCol = coat(coatEmis);
      coatCol = mix(coatCol, mix(coatCol, vec3(1.0, 0.96, 0.9), 0.5), uLidRing * smoothstep(0.55, 0.05, vLidM));   /* the soft light ring next to the eye */
      diffuseColor.rgb *= coatCol;`); };
  mat.customProgramCacheKey = () => "coat-lid";
  return mat;
}



function sculptMuzzle(av, k = 1) {
  const head = av.b.head, nose = head.children.find((o) => o.isMesh && Math.abs(o.position.y + 0.2) < 1e-6 && Math.abs(o.position.x) < 1e-6 && o.material.isMeshPhysicalMaterial); if (!nose) return;
  for (const p of av.pads) { p.position.x *= 1 - 0.1 * k; p.position.y -= 0.01 * k; p.scale.multiplyScalar(1 + 0.07 * k); }
  const chin = av.mouth.chin; chin.scale.multiplyScalar(1 - 0.14 * k); chin.position.y += 0.015 * k; chin.position.z -= 0.02 * k;
  const skin = nose.material.clone(); skin.color.multiplyScalar(0.82); skin.clearcoat = 0; skin.roughness = 0.7;
  const groove = new THREE.Mesh(new THREE.CapsuleGeometry(0.013, 0.075, 4, 10), skin); groove.name = "philtrum"; groove.position.set(0, nose.position.y - 0.118, nose.position.z + 0.012); groove.rotation.x = 0.22; head.add(groove);
  const dark = nose.material.clone(); dark.color.multiplyScalar(0.5); dark.clearcoat = 0; dark.roughness = 0.8;
  for (const sd of [-1, 1]) { const n = new THREE.Mesh(new THREE.SphereGeometry(0.013, 10, 8), dark); n.name = "nostril"; n.scale.set(1.3, 0.8, 0.6); n.position.set(sd * 0.036, -0.034, 0.066); nose.add(n); }
}

function mouthShade(av, k) {
  const cv = document.createElement("canvas"); cv.width = 128; cv.height = 64; const x = cv.getContext("2d");
  x.filter = "blur(3px)"; x.strokeStyle = "#ffffff"; x.lineWidth = 7; x.lineCap = "round";
  x.beginPath(); x.moveTo(64, 10); x.lineTo(64, 24); x.moveTo(26, 26); x.quadraticCurveTo(44, 44, 64, 24); x.quadraticCurveTo(84, 44, 102, 26); x.stroke();
  const tex = new THREE.CanvasTexture(cv), mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.42 * k, depthWrite: false, color: 0x2a1a18, polygonOffset: true, polygonOffsetFactor: -2 });
  mat.alphaMap = tex; mat.map = null; tex.colorSpace = THREE.NoColorSpace;    
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.17), mat); pl.position.set(0, -0.42, 0.985 + (av.__look.muzzle || 0)); pl.rotation.x = -0.35; pl.renderOrder = 2;
  av.b.head.add(pl); return pl;
}
