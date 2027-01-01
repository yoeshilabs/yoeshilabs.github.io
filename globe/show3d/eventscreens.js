import{galleryFrames}from"./eventstudy.js";const R2=Math.PI/180;const MODE={silk:0,drift:1,contour:2,room:3};const VERT=`
attribute vec3 aT;
varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vT;
void main() {
  vUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vT = normalize(mat3(modelMatrix) * aT);
  gl_Position = projectionMatrix * viewMatrix * w;
}`;const FRAG=(oct,layers)=>`
precision highp float;
uniform float uTime, uMode, uH, uLen, uDepth, uTheme, uSeed, uDim, uWave;
uniform vec3 uMe, uCentre;
varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vT;
const vec3 INK = vec3(1.0, 0.97, 0.94);
vec3 GOLD, PINK, VIOLET, NIGHT;   // the theme's colors, set first thing in main (the house's, or leaning Tezos blue)
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < ${oct}; i++) { s += a * n2(p); p = p * 2.03 + 11.7; a *= 0.5; } return s; }
vec3 pal(float t) { t = fract(t); return t < 0.33 ? mix(VIOLET, PINK, t / 0.33) : t < 0.66 ? mix(PINK, GOLD, (t - 0.33) / 0.33) : mix(GOLD, VIOLET, (t - 0.66) / 0.34); }
vec3 silk(vec2 p, float t) {
  vec2 q = vec2(fbm(p * 0.35 + vec2(0.0, t * 0.05)), fbm(p * 0.35 + vec2(5.2, -t * 0.04)));
  float f = fbm(p * 0.45 + 2.2 * q + vec2(t * 0.03, 0.0));
  float band = smoothstep(0.35, 0.0, abs(fract(f * 3.0 + t * 0.02) - 0.5));
  vec3 c = mix(NIGHT, pal(f * 0.9 + q.x * 0.4 + t * 0.01), smoothstep(0.35, 0.85, f));
  return c * (0.4 + 1.15 * band) + INK * pow(band, 10.0) * 0.35;
}
vec3 contour(vec2 p, float t) {
  vec2 q = vec2(fbm(p * 0.18 + vec2(t * 0.015, 0.0)), fbm(p * 0.18 + vec2(3.7, t * 0.012)));
  float h = fbm(p * 0.22 + 1.6 * q);
  float k = h * 14.0 - t * 0.08, line = abs(fract(k) - 0.5), w = fwidth(k);
  float thin = smoothstep(w * 1.2, 0.0, line - 0.02), major = smoothstep(w * 1.6, 0.0, abs(fract(k / 5.0) - 0.5) * 5.0 - 0.03);
  vec3 c = mix(NIGHT, pal(h * 1.3 + 0.55) * 0.42, smoothstep(0.3, 0.8, h));
  return c + GOLD * thin * 0.55 + INK * major * 0.6;
}
// behind the glass, seen along a ray from the visitor's eye (o: the point on the screen, metres from its middle; v: along, up, into)
vec3 drift(vec2 o, vec3 v, float t) {
  vec3 c = NIGHT * 0.5;
  for (int k = 1; k <= ${layers}; k++) {
    float d = float(k) * uDepth / 3.0;
    vec2 q = (o + v.xy / max(0.05, v.z) * d) * (0.9 + float(k) * 0.12) + float(k) * 7.0 + vec2(t * 0.02, 0.0);
    vec2 cell = floor(q), f = fract(q) - 0.5;
    float r = h21(cell), tw = 0.6 + 0.4 * sin(t * (0.6 + r * 2.0) + r * 40.0);
    vec2 off = vec2(h21(cell + 3.1), h21(cell + 7.7)) - 0.5;
    float s = smoothstep(0.06 + 0.06 * r, 0.0, length(f - off * 0.6));
    c += s * pal(r + float(k) * 0.13) * tw * (1.6 / float(k)) * step(0.35, r);
  }
  return c;
}
vec3 room(vec2 o, vec3 v, float t) {
  float vz = max(v.z, 0.02), hz = uH * 0.5 + 1.2;
  float tb = uDepth * 6.0 / vz; vec2 bw = o + v.xy * tb;
  vec3 c = mix(mix(NIGHT, VIOLET * 0.55, smoothstep(-2.0, 0.0, bw.y)), PINK * 0.5, smoothstep(-0.6, 1.6, bw.y) * 0.6);
  float sun = length(vec2(bw.x, bw.y - 0.9)) * 1.4;
  float bands = step(0.5, fract(bw.y * 4.0 - t * 0.25)) + step(0.0, bw.y - 0.7);
  c += mix(PINK, GOLD, smoothstep(0.2, 1.6, bw.y)) * smoothstep(1.7, 1.55, sun) * min(1.0, bands) * 1.1;
  c += GOLD * exp(-abs(bw.y) * 3.5) * 0.35;
  for (int k = 0; k < 2; k++) {
    float sgn = k == 0 ? -1.0 : 1.0, vy = v.y * sgn;
    if (vy <= 0.0) continue;
    float th = (hz - o.y * sgn) / vy;
    if (th >= tb) continue;
    vec2 q = vec2(o.x + v.x * th, vz * th);
    vec2 g = abs(fract(q * 0.9 - vec2(0.0, t * 0.35)) - 0.5);
    float w = fwidth(q.x * 0.9) + fwidth(q.y * 0.9);
    float line = smoothstep(w * 1.5, 0.0, min(g.x, g.y) - 0.01);
    float fade = exp(-q.y * 0.07), pulse = pow(0.5 + 0.5 * sin(q.y * 0.6 - t * 2.2), 16.0);
    vec3 lc = mix(VIOLET, k == 0 ? PINK : GOLD, pulse) * (0.9 + 2.0 * pulse);
    c = mix(c, NIGHT * 0.3, fade * 0.85) + line * lc * fade;
  }
  return c;
}
float ridge(vec2 p) { return 1.0 - abs(n2(p) * 2.0 - 1.0); }
// water with fish: a tank behind the glass, seen along the ray from the visitor's eye, so the schools slide past one another as you walk.
// blue: the water leaning Tezos blue, the fish lit at their edges
vec3 water(vec2 o, vec3 v, float t, float blue) {
  vec3 deep = blue > 0.5 ? vec3(0.004, 0.018, 0.11) : vec3(0.004, 0.04, 0.055);
  vec3 mid = blue > 0.5 ? vec3(0.03, 0.22, 0.92) : vec3(0.04, 0.33, 0.38);
  vec3 top = blue > 0.5 ? vec3(0.55, 0.8, 1.0) : vec3(0.6, 0.92, 0.86);
  float vz = max(v.z, 0.08), yy = (o.y + uH * 0.5) / uH;
  vec2 far = o + v.xy / vz * uDepth * 2.0;
  vec3 c = mix(deep, mid * 0.6, smoothstep(-0.3, 1.25, yy + far.y * 0.04));
  c *= 0.75 + 0.25 * smoothstep(-0.1, 0.5, yy);
  // shafts of light slanting down from the surface
  float shaft = fbm(vec2(far.x * 0.3 + far.y * 0.16 + uSeed * 3.0, t * 0.035));
  c += top * pow(smoothstep(0.45, 0.9, shaft), 2.0) * smoothstep(-0.1, 1.0, yy) * 0.4;
  // schools of fish at depths, far to near: each lane swims one way; the far ones smaller and lost in the water
  for (int k = ${layers}; k >= 1; k--) {
    float d = float(k) * uDepth / ${layers}.0, kk = float(k);
    vec2 q = o + v.xy / vz * d;
    float size = 0.62 * (1.0 + kk * 0.25);
    vec2 sp = q / size + vec2(uSeed * 7.3, kk * 3.1);
    float lane = floor(sp.y), dir = h21(vec2(lane, kk)) < 0.5 ? -1.0 : 1.0, spd = 0.35 + 0.45 * h21(vec2(lane, 9.0 + kk));
    vec2 f = vec2(sp.x - dir * t * spd, sp.y), cell = floor(f), w = fract(f) - 0.5;
    float r = h21(cell + kk * 13.0);
    if (r < 0.5) continue;                                              // about one place in two holds a fish
    vec2 at = vec2(h21(cell + 1.7) - 0.5, h21(cell + 4.3) - 0.5) * vec2(0.12, 0.36);
    at.y += 0.04 * sin(t * 1.1 + r * 30.0);
    vec2 b = (w - at) * vec2(dir, 1.0) / (0.62 + 0.3 * h21(cell + 8.8));  // the fish's own frame, +x ahead; whole inside its place
    float wig = sin(t * 8.0 * (0.8 + r) + r * 20.0);
    b.y += wig * 0.012 * smoothstep(0.05, -0.2, b.x);                 // the swimming flex, strongest toward the tail
    // a body tapering to the tail (thicker toward the head), and a forked tail fin
    float bw = 0.068 * (1.0 - 0.35 * smoothstep(0.05, -0.2, b.x)) * (1.0 - 0.2 * smoothstep(0.08, 0.2, b.x));
    float body = length(vec2(b.x / 0.2, b.y / bw)) - 1.0;
    float u = -b.x - 0.17, fy = abs(b.y + wig * 0.025 * u / 0.12);
    float tail = max(max(-u, u - 0.12), fy - (0.015 + u * 0.7));
    tail = max(tail, -(fy - u * 0.32 + 0.01));                                         // the fork
    float sd = min(body * bw, tail), e = clamp(fwidth(sd) * 1.2, 1e-4, 0.006), m = smoothstep(e, -e, sd);
    if (m <= 0.0) continue;
    float fade = exp(-d * (blue > 0.5 ? 0.32 : 0.42));
    // shading: dark below, lit along the back, a fine bright line down the flank; one in twenty bright (gold, or pale in the blue)
    float back = smoothstep(-0.05, 0.05, b.y / bw * 0.07);
    vec3 fish = mix(deep * 0.35, mid * 0.5 + top * 0.12, back) + top * 0.18 * smoothstep(0.012, 0.0, abs(b.y + 0.004)) * step(-0.15, b.x);
    if (r > 0.95) fish = (blue > 0.5 ? vec3(0.7, 0.9, 1.0) : vec3(1.0, 0.6, 0.25)) * mix(0.55, 1.0, back);
    if (blue > 0.5) fish += vec3(0.2, 0.5, 1.0) * smoothstep(e * 2.5, 0.0, abs(sd)) * 0.6 * fade;   // a cool rim of light
    fish += INK * smoothstep(0.012, 0.0, length(b - vec2(0.13, 0.015))) * 0.5;                   // the eye's glint
    c = mix(c, fish, m * mix(0.15, 1.0, fade));
  }
  // light dancing over the near water, and a few bubbles rising
  vec2 nq = o + v.xy / vz * 0.35;
  float cau = pow(ridge(nq * 1.5 + vec2(t * 0.14, t * 0.05)) * ridge(nq * 2.2 + vec2(-t * 0.11, 4.0)), 6.0);
  c += top * cau * 0.55 * smoothstep(-0.2, 1.0, yy);
  vec2 bq = vec2(o.x * 3.0 + uSeed * 5.0, o.y * 3.0 - t * 0.9);
  vec2 bc = floor(bq), bf = fract(bq) - 0.5;
  float br = h21(bc), bub = step(0.93, br) * smoothstep(0.09, 0.06, length(bf - vec2(sin(t * 2.0 + br * 9.0) * 0.12, 0.0)));
  c += top * bub * 0.5;
  return c;
}
void main() {
  if (uTheme > 0.5 && uTheme < 1.5 || uTheme > 2.5) { NIGHT = vec3(0.004, 0.014, 0.07); VIOLET = vec3(0.05, 0.2, 0.75); PINK = vec3(0.06, 0.38, 1.0); GOLD = vec3(0.6, 0.86, 1.0); }
  else { NIGHT = vec3(0.07, 0.04, 0.11); VIOLET = vec3(0.706, 0.42, 1.0); PINK = vec3(1.0, 0.373, 0.659); GOLD = vec3(1.0, 0.827, 0.431); }
  vec2 p = vec2(vUv.x * uLen, vUv.y * uH);
  vec3 N = normalize(vN), T = normalize(vT), V = normalize(vW - uMe);
  vec3 vt = vec3(dot(V, T), V.y, -dot(V, N));
  float t = uTime;
  // the visitor nearest: a ripple spreading from the point of the screen in front of them
  vec2 near = vec2(dot(uMe - vW, T), uMe.y - vW.y);
  float rip = sin(length(near) * 7.0 - t * 3.0) * exp(-length(near) * 0.9) * smoothstep(4.5, 1.0, length(vW - uMe));
  p += normalize(near + 1e-4) * rip * 0.05;
  vec2 o = p - vec2(uLen, uH) * 0.5;
  vec3 c = uTheme > 1.5 ? water(o, vt, t, uTheme > 2.5 ? 1.0 : 0.0) : uMode < 0.5 ? silk(p, t) : uMode < 1.5 ? drift(o, vt, t) : uMode < 2.5 ? contour(p, t) : room(o, vt, t);
  // the wave that runs round the whole building through every screen
  float wave = pow(0.5 + 0.5 * sin(atan(vW.x - uCentre.x, vW.z - uCentre.z) * 3.0 - t * 0.7), 24.0);
  c += (GOLD * 0.7 + INK * 0.3) * wave * 0.35 * uWave;
  // the pixel mesh, seen close; a fine dark bezel at every edge
  vec2 px = fract(p / 0.012) - 0.5, fw = fwidth(p / 0.012);
  float mesh = 1.0 - 0.35 * smoothstep(0.25, 0.5, max(abs(px.x), abs(px.y))) * (1.0 - smoothstep(0.15, 0.45, max(fw.x, fw.y)));
  float edge = smoothstep(0.0, 0.025, vUv.y * uH) * smoothstep(0.0, 0.025, (1.0 - vUv.y) * uH);
  c = pow(max(c, 0.0), vec3(2.2));   // written in sRGB; the room's output pass takes linear to sRGB
  gl_FragColor = vec4(c * 0.95 * mesh * edge * uDim, 1.0);
}`;function band(THREE,pts,y0,y1,closed,flip=false){const n=pts.length,m=closed?n+1:n,L=[0],s=flip?-1:1;for(let i=1;i<m;i++){const a=pts[i-1],b=pts[i%n];L.push(L[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}const len=L[m-1],pos=[],uv=[],nor=[],tan=[],idx=[];for(let i=0;i<m;i++){const c=pts[i%n],a=closed||i>0?pts[(i-1+n)%n]:c,b=closed||i<n-1?pts[(i+1)%n]:c;let tx=b[0]-a[0],tz=b[1]-a[1];const tl=Math.hypot(tx,tz)||1;tx/=tl;tz/=tl;for(const[y,v]of[[y0,0],[y1,1]]){pos.push(c[0],y,c[1]);uv.push(L[i]/len,v);nor.push(-tz*s,0,tx*s);tan.push(tx,0,tz)}if(i<m-1){const k=i*2;if(flip)idx.push(k,k+1,k+2,k+1,k+3,k+2);else idx.push(k,k+2,k+1,k+1,k+2,k+3)}}const g=new THREE.BufferGeometry;g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));g.setAttribute("normal",new THREE.Float32BufferAttribute(nor,3));g.setAttribute("aT",new THREE.Float32BufferAttribute(tan,3));g.setIndex(idx);g.userData.len=len;return g}const WALLS=[{wall:"outer",from:66.5,to:80.5,art:"room",depth:4,name:"window"},{wall:"outer",from:107.5,to:130,art:"contour"},{wall:"outer",from:134,to:162,art:"drift",depth:2.5},{wall:"inner",from:79,to:96.5,art:"silk"},{wall:"inner",from:100,to:115,art:"drift",depth:2}];const THEMES={house:0,tezos:1,water:2,bluewater:3};const LOOKS={points:4,threads:5,weave:6};const lin=h=>{const n=parseInt(h.slice(1),16);return"vec3("+[n>>16,n>>8&255,n&255].map(v=>((v/255)**2.2).toFixed(5)).join(", ")+")"};const LIGHT=look=>`
precision highp float;
uniform float uTime, uH, uLen, uSeed, uDim, uWave, uScale, uPace;
uniform vec3 uMe;
varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vT;
const vec3 LOW = ${lin("#0a1030")}, HIGH = ${lin("#1c1440")}, BLUE = ${lin("#2f5cf0")}, VIOLET = ${lin("#8f66ff")}, GOLD = ${lin("#ffd36e")};
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
// the swell, 0 to 1: three slow waves crossing, at a place in the building
float swell(vec3 q, float t) {
  float s = uSeed * 2.4;
  return 0.5 + 0.2 * sin(dot(q, vec3(0.62, 0.55, 0.38)) - t * 0.31 + s) + 0.18 * sin(dot(q, vec3(-0.35, -0.85, 0.71)) + t * 0.23 + s * 1.7) + 0.12 * sin(dot(q, vec3(1.30, 1.20, -1.05)) - t * 0.17 + s * 0.6);
}
${look==="weave"?`// how much of the light at x is a gold thread's: the threads round about, each spread softly over two pixels either way
float trace(float x, float key, float w) { float r = max(1.0, 2.0 * w), b = floor(x - 0.5), sum = 0.0, all = 0.0;
  for (int i = -2; i <= 3; i++) { float id = b + float(i), a = max(0.0, 1.0 - abs(x - id - 0.5) / r); all += a; sum += a * step(0.93, h21(vec2(id, key + uSeed))); } return sum / all; }
`:""}${look==="points"?`vec3 points(vec2 p, vec3 q, float t, float pitch) {
  vec2 n = max(vec2(1.0), floor(vec2(uLen, uH) / pitch + 0.5)), P = vec2(uLen, uH) / n, g = p / P, f = fract(g) - 0.5, w2 = fwidth(p) / P; float w = max(w2.x, w2.y);
  float k = smoothstep(0.24, 1.0, swell(q - vT * (f.x * P.x) - vec3(0.0, f.y * P.y, 0.0), t)), r = mix(0.21, 0.38, k), h = h21(floor(g) + uSeed);
  vec3 ink = mix(mix(BLUE * 0.85, VIOLET, smoothstep(0.1, 0.75, k)), GOLD, step(h, 0.30) * smoothstep(0.62, 0.92, k));   // (on the crests three points in ten: a dusting)
  return ink * mix(smoothstep(r + w * 0.7, r - w * 0.7, length(f)), 3.1416 * r * r, smoothstep(0.6, 0.9, w)) * (0.62 + 0.54 * k) * (0.8 + 0.4 * h); }`:""}
void main() {
  float t = uTime * uPace;
  vec2 p = vec2(vUv.x * uLen, vUv.y * uH);
  vec3 c = mix(LOW, HIGH, vUv.y), q = vW / uScale, me = vW - uMe;
  float quiet = mix(0.55, 1.0, uWave), close = 1.0 + 0.5 * exp(-dot(me, me) * 0.22);
${look==="points"?`  // (the pitch is fitted to the screen, so a ribbon closes on whole points and no edge cuts one. From further off the points grow, twice as wide a step, one size melting into the next: so they are points from everywhere and never a haze)
  vec2 w2 = fwidth(p); float base = 0.05 / min(1.0, uScale), far = max(0.0, log2(max(w2.x, w2.y) / base / 0.24)), lv = floor(far), mx = smoothstep(0.35, 0.95, far - lv);
  c += (points(p, q, t, base * exp2(lv)) * (1.0 - mx) + (mx > 0.0 ? points(p, q, t, base * exp2(lv + 1.0)) * mx : vec3(0.0))) * quiet * close;`:look==="threads"?`  float s = swell(q, t), k = p.y / 0.11 + (s - 0.5) * 3.4 * uWave, w = max(fwidth(k), 1e-4), id = floor(k), h = h21(vec2(id, 3.0 + uSeed));
  float line = mix(smoothstep(0.05 + w, 0.05 - w * 0.4, abs(k - id - 0.5)), 0.10, smoothstep(0.30, 0.70, w));   // (0.1: how much of the wall the lines cover)
  float n = max(1.0, floor(uLen / 6.5 + 0.5)), run = 0.5 + 0.5 * sin(6.2832 * (n * vUv.x + h) - t * (0.22 + 0.2 * h) * (fract(h * 7.0) < 0.5 ? -1.0 : 1.0)); run *= run; run *= run;   // (whole waves round a ribbon: it closes)
  vec3 ink = fract(h * 13.0) < 0.143 ? GOLD : mix(BLUE, VIOLET, smoothstep(0.25, 0.8, s));
  c += (mix(BLUE, VIOLET, s) * 0.05 * s + ink * line * (0.24 + 0.95 * run)) * quiet * close;`:`  // (a twill: every thread keeps its own color the whole length of the wall and goes over two, under two; the light builds and dissolves from crossing to crossing)
  vec2 M = max(vec2(4.0, 1.0), vec2(4.0 * floor(uLen / 0.26 + 0.5), floor(uH / 0.065 + 0.5))), P = vec2(uLen, uH) / M, g = p / P, w2 = fwidth(g), id = floor(g), f = g - id; float w = max(w2.x, w2.y);
  float m = mod(id.x - id.y, 4.0), up = step(2.0, m), along = up > 0.5 ? (3.0 - m + f.y) * 0.5 : (m + f.x) * 0.5, across = up > 0.5 ? f.x : f.y, aw = up > 0.5 ? w2.x : w2.y;
  // (far: strands thinner than two pixels have melted into the wall's own even color, all of it: their edges, their colors and each crossing's own pace. So nothing is left that could shimmer. That even color is the true average of
  //  the strands in linear light, grooves, ribs and gold counted: 0.5286 is how much light a crossing lets through, 0.536 the ribs' own mean, and each swell is taken at two places for the crossings' pace. A screen is as bright far off as near)
  float far = smoothstep(0.20, 0.48, w), h = h21(up > 0.5 ? vec2(id.x, 5.0 + uSeed) : vec2(id.y, 9.0 + uSeed)), n = h21(id + uSeed), a = swell(q - vT * ((f.x - 0.5) * P.x) - vec3(0.0, (f.y - 0.5) * P.y, 0.0), t);
  float k = mix(smoothstep(0.26, 1.0, a + 0.10 * sin(t * (0.20 + 0.22 * n) + n * 40.0)), 0.5 * (smoothstep(0.26, 1.0, a + 0.0707) + smoothstep(0.26, 1.0, a - 0.0707)), far), y = across * 2.0 - 1.0, z = along * 2.0 - 1.0; z *= z;
  float cover = mix(smoothstep(1.0 + aw, 0.72 - aw, abs(y)) * (1.0 - 0.6 * y * y) * (1.0 - 0.9 * z * z) * (1.0 - 0.22 * mix(0.536, 0.5 + 0.5 * cos(y * 9.42), smoothstep(0.22, 0.08, aw))) / (1.0 - min(aw, 0.5) * (0.06 + 0.17 * min(aw, 0.5))), 0.5286, far);
  vec3 ink = h > 0.93 ? GOLD : up > 0.5 ? mix(VIOLET, BLUE, 0.35 * h) : mix(BLUE, VIOLET, 0.45 * h);
  // (the gold threads stay a little farther out than the single strands, as soft lines never thinner than two pixels and as bright as they were together; then they melt too. Threads up go by how wide a pixel is, threads across by how high)
  if (far > 0.0) { vec2 gold = vec2(0.07), stay = 1.0 - smoothstep(vec2(0.7), vec2(1.2), w2);
    if (stay.x > 0.0) gold.x = mix(0.07, trace(g.x, 5.0, w2.x), stay.x); if (stay.y > 0.0) gold.y = mix(0.07, trace(g.y, 9.0, w2.y), stay.y);
    ink = mix(ink, mix(VIOLET * 0.523 + BLUE * 0.477, GOLD, 0.5 * (gold.x + gold.y)), far); }
  c += ink * cover * (0.06 + 0.64 * k) * quiet * close;`}
  c += (h21(gl_FragCoord.xy * 0.371) - 0.5) * 0.0006;   // (a grain of less than one step, so the dark never bands)
  float edge = smoothstep(0.0, 0.025, vUv.y * uH) * smoothstep(0.0, 0.025, (1.0 - vUv.y) * uH);
  gl_FragColor = vec4(max(c, 0.0) * edge * uDim, 1.0);
}`;const lightMaterial=(THREE,look,{H,len,seed,dim,wave,scale})=>new THREE.ShaderMaterial({name:"the default screen, "+look,vertexShader:VERT,fragmentShader:LIGHT(look),fog:false,toneMapped:false,uniforms:{uTime:{value:0},uH:{value:H/scale},uLen:{value:len/scale},uSeed:{value:seed},uDim:{value:dim},uWave:{value:wave},uScale:{value:scale},uMe:{value:new THREE.Vector3},uPace:{value:typeof matchMedia!=="undefined"&&matchMedia("(prefers-reduced-motion: reduce)").matches?.2:1}}});const DEFAULT=(()=>{const a=typeof location!=="undefined"&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&new URLSearchParams(location.search).get("theme");return a&&(Object.hasOwn(LOOKS,a)||Object.hasOwn(THEMES,a))?a:"weave"})();const FRAGS=new Map;export function screenMaterial(THREE,{theme=DEFAULT,art="drift",H=1,len=1,depth=2,seed=0,dim=1,wave=1,scale=1,phone=false,centre=[0,0,-4]}={}){if(Object.hasOwn(LOOKS,theme))return lightMaterial(THREE,theme,{H,len,seed,dim,wave,scale});const key=phone?1:0;if(!FRAGS.has(key))FRAGS.set(key,FRAG(phone?3:5,phone?4:6));const th=typeof theme==="number"?theme:Object.hasOwn(THEMES,theme)?THEMES[theme]:THEMES.bluewater;return new THREE.ShaderMaterial({vertexShader:VERT,fragmentShader:FRAGS.get(key),fog:false,toneMapped:false,uniforms:{uTime:{value:0},uMode:{value:MODE[art]??1},uH:{value:H/scale},uLen:{value:len/scale},uDepth:{value:depth/scale},uTheme:{value:th},uSeed:{value:seed},uDim:{value:dim},uWave:{value:wave},uMe:{value:new THREE.Vector3},uCentre:{value:new THREE.Vector3(...centre)}}})}export function asScreen(THREE,geometry){if(!geometry.attributes.aT){const n=geometry.attributes.position.count,t=new Float32Array(n*3);for(let i=0;i<n;i++)t[i*3]=1;geometry.setAttribute("aT",new THREE.Float32BufferAttribute(t,3))}return geometry}export const BACKDROPS=["fish","dark","glow","lines"];const BACK=(kind,plain)=>`
precision highp float;
uniform float uTime, uH, uLen, uMid; uniform sampler2D uRow; varying vec2 vUv;
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
void main() {
  vec2 p = vec2(vUv.x * uLen, vUv.y * uH);
  vec3 c = mix(vec3(0.034, 0.032, 0.040), vec3(0.052, 0.049, 0.060), smoothstep(0.0, 1.0, vUv.y));
${plain?"":`  vec4 r = texture2D(uRow, vec2(vUv.x, 0.5)); float y = p.y - uMid;
  c += r.rgb * exp(-y * y / ${kind==="glow"?"5.5":"2.9"}) + vec3(1.0, 0.95, 0.88) * r.a * exp(-y * y / 0.95);`}
${kind==="lines"&&!plain?`  float h = n2(p * 0.30 + vec2(uTime * 0.010, 3.0)) + 0.45 * n2(p * 0.62 + vec2(7.0, -uTime * 0.012)), k = h * 11.0, w = max(fwidth(k), 1e-4);
  float line = smoothstep(w * 1.5, w * 0.3, abs(fract(k) - 0.5)) * smoothstep(0.55, 0.2, w);
  c += vec3(0.80, 0.84, 1.0) * 0.060 * line * (1.0 - 0.6 * min(1.0, (r.a * 4.5 + r.g * 2.5) * exp(-y * y / 1.6)));`:""}
  vec2 q = floor(gl_FragCoord.xy); c += (h21(q * 0.317) + h21(q * 0.731 + 5.0) - 1.0) / 255.0;
  float edge = smoothstep(0.0, 0.025, p.y) * smoothstep(0.0, 0.025, uH - p.y);
  gl_FragColor = vec4(pow(max(c, 0.0), vec3(2.2)) * edge, 1.0);
}`;export function wrapBackdrop(THREE,{kind="dark",plain=false,H,len,end}){const N=512,F=new Float32Array(N*4),D=new Uint16Array(N*4),row=new THREE.DataTexture(D,N,1,THREE.RGBAFormat,THREE.HalfFloatType);row.minFilter=row.magFilter=THREE.LinearFilter;row.needsUpdate=true;const material=new THREE.ShaderMaterial({vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:BACK(kind,plain),fog:false,toneMapped:false,uniforms:{uTime:{value:0},uH:{value:H},uLen:{value:len},uMid:{value:1.86},uRow:{value:row}}});const R=len/(2*end),ss=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};return{material,kind,plain,time(t){material.uniforms.uTime.value=t},dispose(){row.dispose();material.dispose()},works(list,two,mid){if(plain)return;F.fill(0);material.uniforms.uMid.value=mid;for(const w of list){const c=w.two||two,at=(end-w.a)*R,big=w.half+1.5,small=w.half+.42,far=kind==="glow"?6.5:0,reach=Math.max(2.6*big,2.2*far),i0=Math.max(0,Math.floor((at-reach)/len*N)),i1=Math.min(N-1,Math.ceil((at+reach)/len*N));for(let i=i0;i<=i1;i++){const d=(i+.5)/N*len-at,g=w.near*Math.min(1,Math.exp(-d*d/(big*big)*1.25)+(far?.4*Math.exp(-d*d/(far*far)):0)),s=(w.end??1)*(1-w.near)*.17*Math.exp(-d*d/(small*small)*1.25),m=ss(d/(2*big)+.5);for(let k=0;k<3;k++)F[i*4+k]+=g*(c[0][k]+(c[1][k]-c[0][k])*m);F[i*4+3]+=s}}for(let i=0;i<F.length;i++)D[i]=THREE.DataUtils.toHalfFloat(F[i]);row.needsUpdate=true}}}export function makeHallScreens(THREE,{scene,G,cam,works=0,phone=false,theme=DEFAULT,wrap}){const LOCAL=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);const[CX,,CZ]=G.centre,Y0=G.floorY,Y1=G.ceilingY,BL=G.hall.blades,RM=(G.hall.rIn+G.rOut)/2;const frames=galleryFrames(works,G).frames;const hung=new Set(frames.filter(f=>f.wall==="hallway, blade").map(f=>f.angle));const P=(r,a)=>[CX+r*Math.sin(a),CZ+r*Math.cos(a)];const group=new THREE.Group;group.name="the hallway's screens";scene.add(group);const mats=[];const screen=(g,H,art,depth,name)=>{const m=screenMaterial(THREE,{theme,art,H,len:g.userData.len,depth,seed:mats.length*1.37,phone,centre:[CX,0,CZ]});mats.push(m);const mesh=new THREE.Mesh(g,m);mesh.name=name;group.add(mesh)};BL.at.forEach((d,i)=>{if(hung.has(d))return;const a=d*R2,[cx,cz]=P(RM,a),tx=Math.cos(a),tz=-Math.sin(a),nx=Math.sin(a),nz=Math.cos(a);const half=BL.len/2,w=BL.thick/2+.02,pts=[],put=(s,o)=>pts.push([cx+tx*s+nx*o,cz+tz*s+nz*o]);for(let k=0;k<=24;k++)put(-half+BL.len*k/24,w);for(let k=1;k<12;k++){const q=Math.PI/2-Math.PI*k/12;put(half+w*Math.cos(q),w*Math.sin(q))}for(let k=0;k<=24;k++)put(half-BL.len*k/24,-w);for(let k=1;k<12;k++){const q=-Math.PI/2-Math.PI*k/12;put(-half+w*Math.cos(q),w*Math.sin(q))}const H=BL.h-.12;screen(band(THREE,pts,Y0+.1,Y0+.1+H,true),H,i%2?"drift":"silk",2,"blade screen")});const reveal=new THREE.MeshBasicMaterial({color:"#0c0810",fog:false});for(const sd of[1,-1])for(const W of WALLS){const outer=W.wall==="outer",r=outer?G.rOut-.035:G.hall.rIn+.035,spare=G.frames.w/2/r/R2+.5;const lo=Math.min(sd*W.from,sd*W.to),hi=Math.max(sd*W.from,sd*W.to),wallName=outer?"outer":"hallway, inner";const wrap2=x=>(x+540)%360-180;if(frames.some(f=>f.wall===wallName&&wrap2(f.angle)>lo-spare&&wrap2(f.angle)<hi+spare))continue;const seg=Math.max(16,Math.round((hi-lo)*2)),pts=[];for(let k=0;k<=seg;k++){const a=(lo+(hi-lo)*k/seg)*R2;pts.push(P(r,a))}const H=2.55,g=band(THREE,pts,Y0+.35,Y0+.35+H,false,outer);screen(g,H,W.art,W.depth,W.name==="window"?"window screen":"wall screen");const rv=new THREE.Mesh(band(THREE,(()=>{const a0=(lo-.25)*R2,a1=(hi+.25)*R2,q=[];for(let k=0;k<=seg;k++)q.push(P(outer?r+.008:r-.008,a0+(a1-a0)*k/seg));return q})(),Y0+.3,Y0+.4+H,false,outer),reveal);rv.name="screen reveal";group.add(rv)}const WRAPS={low:[.35,1.95],frieze:[2.55,-.3],full:[.35,-.3]},wrapAsked=LOCAL&&new URLSearchParams(location.search).get("wrap");const planned=wrap||G.lobby&&G.lobby.grand&&G.lobby.grand.wrap||"none",WR=Object.hasOwn(WRAPS,wrapAsked)?wrapAsked:wrapAsked==="none"?null:Object.hasOwn(WRAPS,planned)?planned:null;if(WR&&G.lobby&&G.lobby.grand){const end=180-G.lobby.grand.half-1.2-.6,r=G.lobby.rIn-.17-.035,[b0,b1]=WRAPS[WR];const y0=Y0+b0,y1=b1<0?Y1+b1:Y0+b1,seg=Math.round(end*4),pts=[],rpts=[];for(let k=0;k<=seg;k++){const a=(end-2*end*k/seg)*R2;pts.push(P(r,a));rpts.push(P(r+.008,a*(end+.25)/end))}screen(band(THREE,pts,y0,y1,false),y1-y0,"drift",3,"wrap screen");Object.assign(group.children[group.children.length-1].userData,{u0:"the colonnade's left end seen from the lobby",u:"clockwise seen from above",bottom:+y0.toFixed(3),top:+y1.toFixed(3),wrap:WR});const rv=new THREE.Mesh(band(THREE,rpts,y0-.05,y1+.05,false),reveal);rv.name="screen reveal";group.add(rv)}const t0=performance.now();let live=mats.length>0,back=null;const tick=()=>{if(!live)return;const p=cam.position,off=Math.hypot(p.x-CX,p.z-CZ)-G.rOut,on=p.y<Y1+.6&&(off<2.5||off<26&&p.z<CZ&&Math.abs(p.x-CX)<9);group.visible=on;if(on){const t=(performance.now()-t0)/1e3;for(const m of mats){m.uniforms.uTime.value=t;m.uniforms.uMe.value.copy(p)}if(back)back.time(t)}requestAnimationFrame(tick)};tick();const backdrop=(kind,plain=false)=>{const mesh=group.children.find(o=>o.name==="wrap screen");if(!mesh||back||!BACKDROPS.includes(kind)||kind==="fish")return back;const old=mesh.material,i=mats.indexOf(old);back=wrapBackdrop(THREE,{kind,plain,H:old.uniforms.uH.value,len:old.uniforms.uLen.value,end:(180-G.lobby.grand.half-1.8)*R2});mesh.material=back.material;if(i>=0)mats.splice(i,1);old.dispose();return back};return{group,backdrop,shown:mats.length,stop(){live=false;scene.remove(group)}}}export const makeBladeScreens=makeHallScreens;
