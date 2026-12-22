const MODES={off:0,pulse:1,reveal:2};export function skinFloor(THREE,mesh,{centre=[0,15],soft=false}={}){const U={uSkin:{value:0},uMode:{value:0},uT:{value:0},uBeat:{value:0},uOpen:{value:0},uC:{value:new THREE.Vector2(centre[0],centre[1])},uCol:{value:[new THREE.Color(1,.62,.18),new THREE.Color(1,.27,.62),new THREE.Color(.25,.75,1)]},uSoft:{value:soft?1:0}};const taught=new WeakSet,teach=m=>{if(!m||taught.has(m))return;taught.add(m);const prev=m.onBeforeCompile,pk=m.customProgramCacheKey?m.customProgramCacheKey():"";m.onBeforeCompile=(sh,r)=>{if(prev)prev(sh,r);Object.assign(sh.uniforms,U);sh.vertexShader=sh.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vSkinW;").replace("#include <worldpos_vertex>","#include <worldpos_vertex>\nvSkinW = (modelMatrix * vec4(transformed, 1.0)).xyz;");sh.fragmentShader=sh.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSkinW; uniform float uSkin, uMode, uT, uBeat, uOpen, uSoft; uniform vec2 uC; uniform vec3 uCol[3];
float skH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float skN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(skH(i), skH(i + vec2(1, 0)), f.x), mix(skH(i + vec2(0, 1)), skH(i + vec2(1, 1)), f.x), f.y); }
// (no pow() of what may be negative and no smoothstep() from high to low: GLSL leaves both undefined, and some phones draw them black)
vec3 skinLight() {
  vec2 q = vSkinW.xz - uC; float r = length(q), a = atan(q.x, -q.y);
  // the cells: 6 cm squares with a dark seam, as a display under glass (not on a phone)
  vec2 g = abs(fract(vSkinW.xz / .06) - .5); float cell = mix((1. - smoothstep(.36, .5, max(g.x, g.y))) * .85 + .15, 1., uSoft);
  vec3 c = vec3(0.);
  if (uMode < 1.5) {   // pulse: a ring leaves the stage on each beat, 7 m a second, fading as it goes; a faint field between
    for (int k = 0; k < 4; k++) { float age = uBeat + float(k), rr = age * 3.5 + 7.5, w = .28 + age * .07; float d = (r - rr) / w, ring = exp(-d * d) * exp(-age * .9) * .75;
      c += uCol[k - 3 * (k / 3)] * ring; }
  } else {             // reveal: a sweep round from the stage's middle opens the floor onto slow color, its edge a line of light
    float s = (a / 3.14159265 * .5 + .5), edge = uOpen * 1.1 - .05, op = 1. - smoothstep(edge - .06, edge, abs(s - .5) * 2.), el = (abs(s - .5) * 2. - edge) / .008;
    vec2 w = vSkinW.xz * .07 + vec2(uT * .03, -uT * .02); float n = skN(w + 2. * vec2(skN(w * 1.7 + uT * .05), skN(w * 1.3 - uT * .04)));
    float k2 = smoothstep(.45, .8, n); c = mix(mix(uCol[2], uCol[1], smoothstep(.35, .65, n)), uCol[0], smoothstep(.72, .92, n)) * (.03 + .32 * k2 * k2) * op;
    c += vec3(1., .85, .6) * exp(-el * el) * .6 * step(.02, uOpen) * step(uOpen, .98);
  }
  return c * cell * uSkin * mix(1., .5, uSoft);
}`).replace("#include <dithering_fragment>","#include <dithering_fragment>\nif (uSkin > 0.001) gl_FragColor.rgb += skinLight();")};m.customProgramCacheKey=()=>pk+"|floorskin";m.needsUpdate=true};const teachAll=()=>(Array.isArray(mesh.material)?mesh.material:[mesh.material]).forEach(teach);teachAll();let mode="off",bpm=120,t0=performance.now(),amount=0,goal=0,raf=0,hold=null;const tick=()=>{const t=(performance.now()-t0)/1e3;amount+=(goal-amount)*.06;U.uSkin.value=amount;U.uT.value=t;U.uBeat.value=hold&&hold.beat!==void 0?hold.beat:t*bpm/60%1;U.uOpen.value=hold&&hold.open!==void 0?hold.open:Math.min(1,t/6);raf=amount>.001||goal?requestAnimationFrame(tick):0};return{frame({mode:m="off",amount:a=0,beat:bt=0,open:op=0,t=0}={}){if(raf){cancelAnimationFrame(raf);raf=0}teachAll();mode=m;U.uMode.value=MODES[m]||0;U.uSkin.value=MODES[m]?Math.max(0,Math.min(1,a)):0;U.uBeat.value=bt;U.uOpen.value=op;U.uT.value=t;amount=U.uSkin.value},set({mode:m="pulse",amount:a=1,bpm:b=120,beat,open}={}){mode=m;bpm=b;goal=MODES[m]?a:0;U.uMode.value=MODES[m]||0;hold=beat!==void 0||open!==void 0?{beat,open}:null;if(beat!==void 0||open!==void 0){amount=goal}t0=performance.now();if(!raf)raf=requestAnimationFrame(tick)},off(){goal=0;if(!raf)raf=requestAnimationFrame(tick)},info(){return{mode,amount:+amount.toFixed(2),soft:!!U.uSoft.value}},beatFrom:null}}
