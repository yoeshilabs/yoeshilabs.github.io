

import * as THREE from "three";

const SIZE = new THREE.Vector2(), U = { uHairPx: { value: 1000 } };
 
function hairMat(mat, minPx = 0.7) { const m = mat.clone(); m.alphaToCoverage = true; m.customProgramCacheKey = () => "hair" + minPx;
  m.onBeforeCompile = (sh) => { sh.uniforms.uHairPx = U.uHairPx;
    sh.vertexShader = "attribute float aRad; uniform float uHairPx; varying float vHairA;\n" + sh.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
      { vec4 hmv = modelViewMatrix * vec4(position, 1.0); float hs = length(modelViewMatrix[0].xyz), hpx = aRad * hs * projectionMatrix[1][1] * uHairPx * 0.5 / max(-hmv.z, 0.001), hg = max(1.0, ${minPx.toFixed(2)} / max(hpx, 0.0001));
        transformed += normalize(normal) * aRad * (min(hg, 40.0) - 1.0); vHairA = min(1.0, hpx / ${minPx.toFixed(2)}); }`);
    sh.fragmentShader = "varying float vHairA;\n" + sh.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\n diffuseColor.a *= vHairA;"); };
  return m; }
const feed = (mesh) => { mesh.onBeforeRender = (r) => { const rt = r.getRenderTarget(); U.uHairPx.value = rt ? rt.height : r.getDrawingBufferSize(SIZE).y; }; mesh.castShadow = false; };

 
function hairGeo(path, r0, { seg = 22, tip = 0.1, pow = 0.85 } = {}) { const R = 5, F = path.computeFrenetFrames(seg, false), pos = [], nor = [], rad = [], idx = [], c = new THREE.Vector3(), n = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) { const t = i / seg, r = r0 * (tip + (1 - tip) * Math.pow(1 - t, pow)); path.getPointAt(t, c);
    for (let j = 0; j < R; j++) { const a = j / R * Math.PI * 2; n.copy(F.normals[i]).multiplyScalar(Math.cos(a)).addScaledVector(F.binormals[i], Math.sin(a)); pos.push(c.x + n.x * r, c.y + n.y * r, c.z + n.z * r); nor.push(n.x, n.y, n.z); rad.push(r); } }
  for (let i = 0; i < seg; i++) for (let j = 0; j < R; j++) { const a = i * R + j, b = i * R + (j + 1) % R, d = a + R, e = b + R; idx.push(a, d, b, b, d, e); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("aRad", new THREE.Float32BufferAttribute(rad, 1)); g.setIndex(idx); return g; }
 
function turned(path, k, rx, ry, rz) { const p0 = path.getPointAt(0), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), pts = []; for (let i = 0; i <= 6; i++) pts.push(path.getPointAt(i / 6).sub(p0).multiplyScalar(k).applyQuaternion(q).add(p0)); return new THREE.CatmullRomCurve3(pts); }

const FAN = { 0: [[0.84, 0.1, -0.16, 0.12]], full: [[0.86, 0.13, -0.12, 0.1], [0.62, -0.1, 0.16, -0.08]], few: [] };    
export function fineHairs(av, H) {
  if (!av || !H || av.__hairs) return av && av.__hairs; const out = { whiskers: 0, lashes: 0, brows: 0 }, D = H.density || 0;
   
  const ws = (av.whiskers || []).filter(([w]) => w && w.geometry && w.geometry.parameters && w.geometry.parameters.path);
  if (ws.length) { const base = ws[0][0].material, m = hairMat(base), darkTone = base.color.r + base.color.g + base.color.b < 0.6;
    if (H.lit) { if (darkTone) { m.color.set("#352b3a"); m.emissive && m.emissive.set("#000000"); m.roughness = 0.38; } else { m.emissiveIntensity = 0.1; m.roughness = 0.3; } }
    const R0 = 0.0065 * (D === "full" ? 1.0 : D === "few" ? 1.3 : 1.15);    
    for (const [w, s, k] of ws) { const P = w.geometry.parameters.path; for (const ch of [...w.children]) w.remove(ch);    
      w.geometry = hairGeo(P, R0); w.material = m; feed(w); out.whiskers++;
      const fan = D === "few" ? (k === 1 ? [[0.6, 0.1, -0.14, 0.1]] : []) : (FAN[D] || FAN[0]);
      fan.forEach(([len, rx, ry, rz], i) => { const sg = (k + i) % 2 ? 1 : -0.7, h = new THREE.Mesh(hairGeo(turned(P, len, rx * ((k % 3) - 1) + 0.05 * (i ? -1 : 1), ry * s * sg, rz * s), R0 * (0.85 - 0.12 * i)), m); feed(h); w.add(h); out.whiskers++; }); } }
   
  const byLid = new Map(); av.root.traverse((o) => { if (o.isMesh && o.name === "almondLash" && o.geometry.type === "ConeGeometry") { if (!byLid.has(o.parent)) byLid.set(o.parent, []); byLid.get(o.parent).push(o); } });
  let lm = null;
  for (const [lid, list] of byLid) { const n = list.length, kept = [];
    list.forEach((o, i) => { const u = n > 1 ? i / (n - 1) : 1;    
      if (!lm) { const wasLit = !!o.material.isMeshStandardMaterial;     lm = hairMat(H.lit && !o.material.isMeshStandardMaterial ? new THREE.MeshStandardMaterial({ color: o.material.color.clone().lerp(new THREE.Color("#3a2d40"), 0.5), roughness: 0.45 }) : o.material, 0.8); lm.userData.pale = wasLit; }
      const g = o.geometry.clone(), q = g.attributes.position, len = o.geometry.parameters.height, r0 = o.geometry.parameters.radius, rad = new Float32Array(q.count); for (let v = 0; v < q.count; v++) rad[v] = r0 * Math.max(0.04, 1 - q.getY(v) / len); g.setAttribute("aRad", new THREE.BufferAttribute(rad, 1));
      const W = H.lash || {}, paleLit = lm.userData.pale;    
      const wide = (D === "full" ? 0.62 : D === "few" ? 0.86 : (W.wide ?? 0.76)) * (paleLit ? (W.pale ?? 1) : 1), tall = (0.84 + 0.32 * u) * (W.tall ?? 1);
      {   const rings = new Map(); for (let v = 0; v < q.count; v++) { const key = Math.round(q.getY(v) * 1e5); if (!rings.has(key)) rings.set(key, []); rings.get(key).push(v); }
        for (const vs of rings.values()) { let cx = 0, cz = 0; for (const v of vs) { cx += q.getX(v); cz += q.getZ(v); } cx /= vs.length; cz /= vs.length; for (const v of vs) { q.setX(v, cx + (q.getX(v) - cx) * wide); q.setZ(v, cz + (q.getZ(v) - cz) * wide); } }
        for (let v = 0; v < q.count; v++) rad[v] *= wide; g.computeVertexNormals(); }
      o.geometry = g; o.material = lm; for (const ch of [...o.children]) o.remove(ch); o.scale.set(1, tall, 1); feed(o);
      if (D === "few" && (i === 0 || i === 2) ) o.visible = false; else { kept.push(o); out.lashes++; } });
    if (D === "full") for (let i = 0; i + 1 < n; i++) { const a = list[i], b = list[i + 1], h = new THREE.Mesh(a.geometry, lm); h.name = "almondLash"; h.position.copy(a.position).lerp(b.position, 0.5); h.quaternion.copy(a.quaternion).slerp(b.quaternion, 0.5); h.scale.copy(a.scale).lerp(b.scale, 0.5).multiply(new THREE.Vector3(0.9, 0.72, 0.9)); feed(h); lid.add(h); out.lashes++; } }
   
  if (H.brow && ws.length && !av.L.hatted && !(av.G && av.G.EYEWEAR && !/^None$/i.test(String(av.G.EYEWEAR)))) { const m = ws[0][0].material;
    for (const e of av.eyes) { const s = e.userData.side || Math.sign(e.position.x) || 1, p = e.position; for (let i = 0; i < 2; i++) { const x0 = p.x + s * (0.04 + 0.1 * i), y0 = p.y + 0.27 - 0.02 * i, z0 = p.z - 0.04 - 0.05 * i, L = 0.3 - 0.06 * i;
        const c = new THREE.CatmullRomCurve3([new THREE.Vector3(x0, y0, z0), new THREE.Vector3(x0 + s * 0.2 * L, y0 + 0.5 * L, z0 + 0.3 * L), new THREE.Vector3(x0 + s * 0.7 * L, y0 + 0.8 * L, z0 + 0.25 * L)]);
        const h = new THREE.Mesh(hairGeo(c, 0.0045), m); h.name = "browWhisker"; feed(h); e.parent.add(h); out.brows++; } } }
  return (av.__hairs = out); }
