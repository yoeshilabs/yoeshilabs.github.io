export function readIce(v,now=Date.now()){const t=v&&typeof v==="object"&&typeof v.until==="string"?Date.parse(v.until):NaN;return Number.isFinite(t)&&now<t}const must=(s,a,b)=>{if(!s.includes(a))throw new Error("ice: exterior.js changed, cannot find: "+a.slice(0,60));return s.replace(a,()=>b)};const LIGHT="/* light: the lamps, the Sphere's own glow";export const dressOf=()=>({common:s=>s+`
/* the season's own drifts (exteriorseason.js): the frost lies where the snow lay */
float drift(vec2 p) { vec2 a = mat2(0.80, 0.60, -0.60, 0.80) * p, b = mat2(0.28, 0.96, -0.96, 0.28) * p; return 0.5 * vn(vec3(a * 0.33, 31.0)) + 0.3 * vn(vec3(b * 0.87, 33.0)) + 0.2 * vn(vec3((a + b) * 1.35, 35.0)); }
`,plaza:s=>must(s,LIGHT,`/* ice on the pools */
      if (water > 0.0) { float d0 = drift(p), frost = smoothstep(0.46, 0.66, d0) * 0.42; alb = mix(alb, mix(vec3(0.20, 0.33, 0.43) * (0.75 + 0.5 * d0), vec3(0.80, 0.85, 0.93), frost), water); gloss = mix(gloss, 0.42 * (1.0 - 0.9 * frost), water);
        N = normalize(mix(N, vec3(gr.x * 0.10, 1.0, gr.y * 0.10), water)); }
      ${LIGHT}`)});
