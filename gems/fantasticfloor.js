/* The Lounge floor for the Sandytoes gem (Yoeshi, 2026-12-11: "i like her fantastical animals collection and they might look really cool blown
   up in the floor projection"). Fantastical Animals, a collection by Sandytoes and Lucid-Dreamer (objkt, 2022), on the dance floor: one animal at a
   time shown whole and large at the floor's heart, crossfading to the next every few seconds, with a ring of the others turning round the rim.
   The art is never cropped, tinted or recoloured: each picture is drawn whole, square as minted, at its own colours. The floor holds still, its
   top toward the stage, so the big animal reads upright to someone facing the stage as they walk in (a slow turn left it askew in the film's stills). A work's theme changes only the
   ground and the glow round the pictures, never the pictures.

   gem.js imports this through the gem file's paths (the room's code stays in prancer-3d; this file is the gem's own):
     makeFloor({ THREE, images, colors }) -> { texture, update(T, beat), setTheme(colors | null) }
   images: the animals as loaded images (floor.logos in the gem file). Time comes only from update(T), so a film steps it frame by frame. */
export function makeFloor({ THREE, images, colors }) {
  const N = 2048, C = N / 2, TAU = Math.PI * 2, cv = document.createElement("canvas"); cv.width = cv.height = N;
  const g = cv.getContext("2d"), texture = new THREE.CanvasTexture(cv); texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 8; texture.center.set(0.5, 0.5);
  const L = (images || []).filter((im) => im && (im.naturalWidth || im.width));
  const ROOM = ["#0b0618", "#a98bff", "#ffd76a", "#fff6e8"];   /* before any theme: a near-black ground (her deep-sea animals glow on dark) and the Lounge's purple */
  const ok = (c) => Array.isArray(c) && c.length >= 2 && c.every((h) => /^#[0-9a-f]{6}$/i.test(h));
  const lum = (h) => { const n = parseInt(h.slice(1), 16); return 0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255); };
  const pal = (c) => { const s = (ok(c) ? c : ROOM).slice().sort((a, b) => lum(a) - lum(b)), d = parseInt(s[0].slice(1), 16), k = lum(s[0]) > 40 ? 0.18 : 0.7;
    return { bg: `rgb(${Math.round((d >> 16) * k)},${Math.round(((d >> 8) & 255) * k)},${Math.round((d & 255) * k)})`, glow: s[s.length - 1] }; };
  let cur = pal(colors);
  const HOLD = 5, FADE = 1.2, BIG = 0.7 * Math.SQRT1_2 * C, RIM = 0.865, RN = 20, SMALL = 0.085 * C;   /* BIG: half the big square's side (its corners at 0.7 of the radius); the rim ring of RN small squares */
  const square = (im, cx, cy, half, alpha) => { const w = im.naturalWidth || im.width, h = im.naturalHeight || im.height, s = (2 * half) / Math.max(w, h);
    g.globalAlpha = alpha; g.drawImage(im, cx - (w * s) / 2, cy - (h * s) / 2, w * s, h * s); g.globalAlpha = 1; };   /* contained: the whole picture, never cropped */
  const glowBox = (cx, cy, half, alpha) => { g.save(); g.globalAlpha = alpha; g.shadowColor = cur.glow; g.shadowBlur = half * 0.18; g.fillStyle = cur.bg; g.fillRect(cx - half, cy - half, 2 * half, 2 * half); g.restore(); };
  let lastKey = "";
  const draw = (T) => {
    const n = L.length, step = HOLD + FADE, i = n ? Math.floor(T / step) % n : 0, u = n ? (T % step) - HOLD : -1, a = u > 0 ? Math.min(1, u / FADE) : 0;
    const ring = n ? Math.floor(T / (step * 3)) : 0;   /* the rim's pictures move on one place every third animal */
    const key = `${i}|${a.toFixed(3)}|${ring}|${cur.bg}|${cur.glow}`; if (key === lastKey) return; lastKey = key;
    g.globalCompositeOperation = "source-over"; g.fillStyle = cur.bg; g.fillRect(0, 0, N, N);
    /* the dance floor's own faint rings, under everything */
    g.strokeStyle = cur.glow; g.globalAlpha = 0.14; g.lineWidth = 3; for (const r of [0.74, RIM - SMALL * 1.6 / C, RIM + SMALL * 1.6 / C, 0.985]) { g.beginPath(); g.arc(C, C, r * C, 0, TAU); g.stroke(); } g.globalAlpha = 1;
    if (!n) { texture.needsUpdate = true; return; }
    /* the rim: RN of the others, small and whole, evenly round, each one's top toward the middle, so it reads upright to someone walking round the edge */
    for (let k = 0; k < RN; k++) { const im = L[(i + 1 + k + ring) % n], ang = (k / RN) * TAU, x = C + RIM * C * Math.cos(ang), y = C + RIM * C * Math.sin(ang);
      g.save(); g.translate(x, y); g.rotate(ang - Math.PI / 2); glowBox(0, 0, SMALL, 0.9); square(im, 0, 0, SMALL, 0.92); g.restore(); }
    /* the heart: this animal whole and large, the next fading in over it */
    glowBox(C, C, BIG, 1); square(L[i], C, C, BIG, 1); if (a > 0) square(L[(i + 1) % n], C, C, BIG, a);
    texture.needsUpdate = true; };
  draw(0);
  return {
    texture,
    update(T) { draw(T); },
    setTheme(c) { cur = pal(c); lastKey = ""; },
  };
}
