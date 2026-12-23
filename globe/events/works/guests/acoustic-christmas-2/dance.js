/* Acoustic Christmas: the hall's dance, as one pure function of the song's second. NOT PUBLIC
   Traits and 3D Polish with Music and Shows, 2026-12-22. His words to Music and Shows: "work with another chat using fable in
   collaboration so the lights and everything really synchronize and dance". His order for the show the same day, through the Manager:
   still and cool, then building, then gold on the hit. The Manager's word for the hall: a sway, not a club; the dome is the star.

     dance(t, song, { calm }) -> { fixtures[14], heads[8], floor, wash, look, blinders, rig }   (colors as light: COLORS)
     gesture(t, song)         -> { chord, from, to, f, opening, reach }   the heads' gesture alone, for the dome to move by the same hand
     node dance-check.mjs     the rules, counted          python3 dance-look.py   a score and plan views (Node and PIL, no page)

   t is the song's own second and song is dist/acoustic-christmas/song.json. Nothing is kept between calls, nothing is counted in frames and
   nothing is listened to: the same t gives the same hall, so whoever walks in late sees the right moment. The Globe's files are only read;
   the numbers below are in the units they already use (the hook that takes them is the Venue Builder's).
   Every color in the answer is light (COLORS, "srgb-linear"): the hall hands three numbers to three.js, which reads them as linear light.
   Hand them over as they are. Turned to light once more they go dark and heavy; read as screen colors they go pale (see `light3` below).

   The song in the hall (every time is read from the file: its marks, and its parts for the choruses):
     still and cool          to the first chorus. His one warm light from the first second, night blue behind him; nothing moves and
                             nothing answers the beat. His voice (11.0) brings two pale pools beside him, the bells (34.2) two more
                             at the stage's foot
     building, still cool    the two choruses, where the low voice sings (45.4, 77.8). The sway begins small and grows, the other two
                             pairs of heads join, the beat starts to breathe in the backlights, and a slow ring crosses the floor with
                             each chord. Blue and white: the only warm light is his
     the stop                104.9 everything lets go with the guitar's ring and the heads come home to him, gone by 108.5; his light
                             stays with his voice and goes with his breath, 109.0 to 109.5, as the dome's one string does; dark and still
     gold on the hit         110.10 the first gold, on him, rising to the landing as the dome's does; 110.55 the guitar lands and the
                             hall opens outward from the stage, low, inner pairs first (the step starts 90 ms before, to arrive with it);
                             the backlights ring out one rank after the other as the dome's rays leave its star, 110.48 to 111.25;
                             112.15 everything is full, the wall's blue last
     after it                a slow warm sway in gold, cream and amber, night blue behind; a ring on the floor with each beat.
                             With the gold's steps in the timing file (song.gold, the dome's own) the hall holds its whole level for
                             the hit's first two bars, settles slowly to six tenths and grows back with the dome, step by step
     the end                 from 164 the hall lets go as the dome does, the heads come home, gone by 169; his light stays to 170.
                             The bells ring on alone after his last word: each strike is one faint star in the backlights, to the last
     calm                    for phones, Low and those who ask for less motion: the heads stand where they rest and never move, nothing
                             answers the beat, the floor is off, colors turn slowly, everything is lower; cool, dark, then gold all the same

   The grammar, so the hall and the dome can be read together:
     his hand moves things   each strum steps the heads a notch along their way (a hard strum a longer step); between strums they glide
     a chord is a gesture    on E the heads open, on B they lift a little, on C#m they gather on the stage, and they arrive as the chord
                             changes; the color turns with it (after the hit E gold, B candle with cream behind, C#m amber; before it frost, snow, moon blue)
     the beat lights         one soft rise and fall on a beat, never more: the heads in turn (inner pairs, outer pairs), a step that runs
                             outward along the backlights, a ring on the floor
     left and right mirror   every number is made per pair and handed to both sides
     the dome is the star    no head points over the seats or at them: every aim stays on the stage or the dance floor, and from the
                             reel's seat no beam rises above 20 degrees (the dome's strings of light begin at 22). Before the hit the
                             heads only stand on the floors, as pools

   dance-check.mjs counts it: no part rises and falls more than 3 times a second, the mirror, the dark, the beams' height, cool before
   the hit and gold after. */

// The palette is written, and blended, as a screen shows it. dance() turns every color to light at the very end, after its blends, by the
// curve three.js uses for a screen color (its SRGBToLinear, to the digit), because the hall takes a color as light. Found by Music and
// Shows in the hall, 2026-12-22: handed over as written, the gold read near white against the dome. As light GOLD is [1, 0.51, 0.11],
// AMBER [1, 0.27, 0.03] and CREAM [1, 0.79, 0.45]: the dome's own in song.glsl ([1, .52, .095], [1, .30, .03], [1, .77, .45])
export const COLORS = "srgb-linear";
const lin = (c) => c < 0.04045 ? c * 0.0773993808 : Math.pow(c * 0.9478672986 + 0.0521327014, 2.4), light3 = (c) => [lin(c[0]), lin(c[1]), lin(c[2])];
// after the hit: gold, candle, a cream for the white (a plain white reads gray against the dome's gold) and amber; night blue stays behind
const GOLD = [1, 0.74, 0.36], AMBER = [1, 0.56, 0.2], CANDLE = [1, 0.85, 0.6], CREAM = [1, 0.9, 0.7], NIGHT = [0.16, 0.26, 0.78];
// before it: the dome's winter. Nothing warm but his own light
const SNOW = [0.92, 0.95, 1], FROST = [0.8, 0.88, 1], MOON = [0.5, 0.64, 1];
// how much night blue stays behind the gold after the hit, in the backlights between beats and in the wall's uplights. 1: night behind
// the gold, as the first brief had it ("gold and white, a little night blue behind"); 0: they turn amber with the rest. To judge in the hall
const NIGHT_AFTER = 1;
// a bell's star at the end, and how bright (of a backlight's full): very small
const STAR = [0.95, 0.93, 0.88], BELL = 0.1;
// with the gold's steps in the timing file: how low the hall settles after the hit's first two bars (of its whole level), and how long a
// step's rise takes. The hit itself always lands whole (Music and Shows: it is the moment the song waits for, and it is in the reel)
const GOLD0 = 0.6, GOLDRISE = 1.6;

/* The hall, as read in the Globe's files on 2026-12-22 (genuary-sphere room/show3d; nothing is imported from there).
   The frame is the hall's own: x to the right as the house sees the stage from the floor's middle line, y up, the stage's middle at
   (0, 15), the house toward -z. Meters. */
export const HALL = {
  centre: [0, 15],
  // the fourteen hung fixtures in the order of sphere.beams and sphere.lights after eventlights.js stageSpots: six on the front truss,
  // left to right, then the two middle backlights, then the other six. x is where each hangs; rank counts outward from the middle
  fixtureX: [-7.07, -4.47, -1.53, 1.53, 4.47, 7.07, -1.49, 1.49, -8.08, -6.59, -4.3, 4.3, 6.59, 8.08],
  fixtureRank: [2, 1, 0, 0, 1, 2, 0, 0, 3, 2, 1, 1, 2, 3],
  fixtureMirror: [5, 4, 3, 2, 1, 0, 7, 6, 13, 12, 11, 10, 9, 8],
  // the eight moving heads in the order of sphere.heads (venue3d.js: a ring of 8.6 m, 7.72 m up, about a point half a meter behind the
  // stage's middle). Heads 0 to 3 hang upstage, 4 to 7 over the stage's front
  headAt: [215, 255, 285, 325, 34, 62, 118, 146].map((a) => [8.6 * Math.cos(a * Math.PI / 180), 7.72, 14.5 - 8.6 * Math.sin(a * Math.PI / 180)]),
  headMirror: [3, 2, 1, 0, 7, 6, 5, 4],
  headPair: [1, 0, 0, 1, 3, 2, 2, 3],     // 0 upstage inner, 1 upstage outer, 2 downstage inner, 3 downstage outer
  headSide: [-1, -1, 1, 1, 1, 1, -1, -1], // the side each hangs on
  stage: { r: 8, top: 1, risers: [[6, 0.25], [4.6, 0.5]] }, eye: { c: [0, 2], r: 4 }, rows: { r0: 18, r1: 26.9 }, dome: { c: [0, -4], r: 30 },
  // the seats wrap the dance floor from one side of the stage to the other (87 degrees each way), so the only free floor is the stage and
  // the dance floor: within 17 m of the stage's middle, before the back wall. The reel's eye, as globe-shows/still.mjs sets it for the clip
  free: 17, seat: [0, 4.05, -11.2]
};

/* Where each pair points at the end of a gesture: [out to its own side, up, z, 1 if it stands on a floor (the pool shows; its height is then
   the floor's own) or 0 if it ends in the air]. A negative first number crosses the middle. Pairs: upstage inner, upstage outer, downstage
   inner, downstage outer. Every one of them is inside the free floor and low: none is over a seat. */
const CLOSED = [[0.35, 1.5, 13.2, 1], [0.9, 1.5, 13.0, 1], [0.35, 1.5, 12.6, 1], [0.9, 1.5, 12.4, 1]];   // all eight on him, one pool
// after the hit: the beams open low over the dance floor and out to the stage's shoulders
const WARM = {
  closed: CLOSED,
  home: [[9, 2.5, 9.5, 0], [13.5, 3, 12, 0], [6.5, 0, 2.5, 1], [11, 0, 5, 1]],                // open arms: a low fan from behind him, four pools on the dance floor beside the glass eye
  lift: [[11.5, 4.4, 11.5, 0], [12.5, 4.2, 13, 0], [9.5, 3, 4, 0], [13, 3.3, 7.5, 0]],        // the fan lifts a little: the pools leave the floor
  gather: [[1.2, 1.5, 14, 1], [4.4, 1.25, 12.4, 1], [1.6, 0, 6.5, 1], [4.8, 0, 6.6, 1]],      // low and close: the upstage pairs on the risers beside him, the downstage pairs' pools at the stage's foot
  wide: [[10.5, 3.5, 8, 0], [13.5, 3.6, 10.5, 0], [8.5, 1.5, 2.2, 0], [13.5, 2.5, 5, 0]]      // out again, low, toward the sides of the dance floor
};
// (the rows wrap the stage, so a beam that ends in the air ends in front of somebody's seat: every far end here is low enough that the front
//  row's nearest seat sees it under LOW degrees too. The nearer a far end comes to the rows, the lower it is. dance-check.mjs measures it)
// before it: the heads only stand on the floors, as pools that drift a little about where they rest (home), by the same gestures
const COOL = {
  closed: CLOSED,
  home: [[1.2, 1.5, 14, 1], [3.4, 1.25, 11.4, 1], [3.2, 0, 5.6, 1], [7.5, 0, 6.4, 1]],        // beside him on the hall's marks, and at the stage's foot
  lift: [[2.6, 1.5, 13.4, 1], [5.2, 1, 11.0, 1], [5.5, 0, 4.2, 1], [10.5, 0, 5.6, 1]],        // a little outward
  gather: [[0.6, 1.5, 13.6, 1], [2.0, 1.5, 12.2, 1], [1.6, 0, 6.5, 1], [4.8, 0, 6.6, 1]],     // drawn in toward him
  wide: [[2.0, 1.5, 12.6, 1], [4.4, 1.25, 12.4, 1], [4.6, 0, 3.6, 1], [9.0, 0, 4.4, 1]]       // outward and down the floor
};
// a pair starts and ends its way inside the gesture a little after the pair before it, so a gesture ripples outward (the opening after the stop more so)
const RIPPLE = [[0, 0.8], [0.13, 0.93], [0.07, 0.87], [0.2, 1]], OPENING = [[0, 0.6], [0.3, 0.9], [0.1, 0.7], [0.4, 1]];
// what each chord wears: the four pairs' colors, the color the backlights step in, and how much night blue comes up behind
const TONE = {
  E: { heads: [GOLD, CANDLE, GOLD, CANDLE], back: GOLD, minor: 0 },
  B: { heads: [CANDLE, GOLD, CANDLE, GOLD], back: CREAM, minor: 0 },   // (the heads wore CREAM on B to 2026-12-22: in the hall the beams that wore it still read a little pale beside the dome's gold, Music and Shows. One step warmer, and the front lights lean with it; the backlights and the floor keep the cream, which is the dome's own)
  "C#m": { heads: [AMBER, GOLD, AMBER, GOLD], back: AMBER, minor: 1 },
  "G#m": { heads: [AMBER, GOLD, AMBER, GOLD], back: AMBER, minor: 1 },
  A: { heads: [CANDLE, AMBER, CANDLE, AMBER], back: CANDLE, minor: 0.6 }
};
// the same chords before the hit, in winter
const COLD = {
  E: { heads: [FROST, MOON, FROST, MOON], back: FROST, minor: 0 },
  B: { heads: [SNOW, FROST, SNOW, FROST], back: SNOW, minor: 0 },
  "C#m": { heads: [MOON, NIGHT, MOON, NIGHT], back: MOON, minor: 1 },
  "G#m": { heads: [MOON, NIGHT, MOON, NIGHT], back: MOON, minor: 1 },
  A: { heads: [FROST, NIGHT, FROST, MOON], back: MOON, minor: 0.6 }
};
// a strum's step starts 90 ms before the strum and ends a quarter second after, so the beam leaves with his hand and settles like a sway
export const LEAD = 0.09, STEP = 0.34;
// his light goes with his breath over half a second, as the dome's one string does; no lit beam rises above LOW degrees from the reel's seat
// (Music and Shows: the dome's strings of light begin at 22 degrees, so everything of the hall's stays under 20)
export const BREATH = 0.5, LOW = 20;
// how much of a gesture is stepped by his strums (the rest glides): little before the hit, more after; and how far a beat lifts a head
const STEPPED = [0.35, 0.4], HEADBEAT = 0.22;   // a strum's step starts 90 ms before the strum and ends 130 ms after, so the beam arrives with his hand

const cl = (x) => x < 0 ? 0 : x > 1 ? 1 : x, sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
const mix3 = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)], mod = (a, n) => ((a % n) + n) % n;
// the floor's height under a point of the free floor: the dance floor, the stage's top and its two risers (eased over their edges, so an
// aim that crosses one does not snap), and how whole a pool is there (it breaks over the stage's front edge)
const floorY = (x, z) => { const S = HALL.stage, r = Math.hypot(x - HALL.centre[0], z - HALL.centre[1]); let y = S.top * (1 - sm((r - S.r + 0.4) / 0.8)), was = 0; for (const [rr, h] of S.risers) { y += (h - was) * (1 - sm((r - rr + 0.2) / 0.4)); was = h; } return y; };
const whole = (x, z) => { const d = (Math.hypot(x - HALL.centre[0], z - HALL.centre[1]) - HALL.stage.r) / 0.45; return 1 - 0.85 * Math.exp(-d * d); };
// the last entry at or before t (-1: none)
const last = (arr, t) => { let lo = -1, hi = arr.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (arr[m] <= t) lo = m; else hi = m - 1; } return lo; };

/* What is read from the song once (kept by the song object itself, so the function stays pure). */
const KEEP = new WeakMap();
function prep(song) {
  let P = KEEP.get(song); if (P) return P;
  const M = song.marks, fps = song.fps || 30, E = song.env, n = E.vocals.length;
  const gtr = (i) => i < 0 || i >= n ? 0 : Math.max(E.drums[i], E.bass[i], E.other[i], E.piano[i], E.guitar[i]) / 255;
  // how loud the guitar is over the three seconds round t (a slow curve: it shades the levels, it never flashes)
  const acc = new Float64Array(n + 1); for (let i = 0; i < n; i++) acc[i + 1] = acc[i] + gtr(i);
  const accAt = (x) => { x = Math.max(0, Math.min(n, x)); const i = Math.min(n - 1, Math.floor(x)); return acc[i] + (x - i) * (acc[i + 1] - acc[i]); };
  const loud = (t) => (accAt((t + 1.6) * fps) - accAt((t - 1.6) * fps)) / (3.2 * fps);
  // his hand: the strums as a walk that only goes forward, each strum a step as long as it is hard
  const S = song.strums.filter((q) => q[1] > 0.04 && q[0] < M.end), st = S.map((q) => q[0]), sw = S.map((q) => q[1]), pre = [0];
  for (const w of sw) pre.push(pre[pre.length - 1] + w);
  const walk = (t) => { const a = last(st, t - STEP + LEAD) + 1, b = last(st, t + LEAD) + 1; let s = pre[a]; for (let i = a; i < b; i++) s += sw[i] * sm((t - st[i] + LEAD) / STEP); return s; };
  const first = (st.length ? st[0] : 0) - LEAD;
  // the chords that are held: one found where nothing plays is no chord (two sit in the stop, three after the end), and one that passes in
  // under 0.6 s belongs to the chord it leads to
  const raw = song.chords.filter(([c]) => { if (c >= M.end) return false; let m = 0; for (let i = Math.floor(c * fps); i <= Math.ceil((c + 0.3) * fps); i++) m = Math.max(m, gtr(i)); return m > 0.04; });
  const held = []; let from = null;
  raw.forEach(([c, name], i) => { const next = i + 1 < raw.length ? raw[i + 1][0] : Infinity, at = from ?? c; if (next - at < 0.6) { from = at; return; } from = null; if (held.length && held[held.length - 1].name === name) return; held.push({ t: at, name }); });
  let prev = "closed";
  for (const h of held) { h.to = h.name === "E" ? "home" : h.name === "B" ? (prev === "home" ? "lift" : "wide") : (prev === "gather" ? "wide" : "gather"); prev = h.to; const cold = h.t < M.silence, set = cold ? COLD : TONE; h.tone = set[h.name] || set.E; h.turn = h.t; h.stepped = STEPPED[cold ? 0 : 1]; }
  // the chord the guitar lands on after the stop: its gesture starts from the stage's middle, at the landing, and its color is ready in the dark
  const rest = held.findIndex((h) => h.t >= M.silence);
  if (rest >= 0) { const h = held[rest]; h.rest = true; h.from = M["guitar lands"] - LEAD; h.t = Math.min(h.t, h.from); h.turn = M.silence + BREATH; }
  const heldT = held.map((h) => h.t), endT = M["last word"] + 3;
  held.forEach((h, i) => { h.end = i + 1 < held.length ? held[i + 1].t : endT; h.w0 = walk(h.from ?? h.t); h.w1 = walk(h.end); });
  // where the heads are when a chord's gesture begins and where it takes them: winter's poses before the stop, the open ones after. A
  // chord that passes in under a second only goes part of the way (a sway never snaps), and the next gesture starts from wherever that
  // left them
  const part = (A, B, k) => A.map((a, p) => { const b = B[p]; return [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k), a[3] && b[3] ? 1 : k > 0.999 ? b[3] : 0]; });
  let at = CLOSED;
  // (flat: the pair stays on one floor all the way, the stage or the dance floor. Between the two it leaves one and lands on the other)
  const onStage = (q) => Math.hypot(q[0] - HALL.centre[0], q[2] - HALL.centre[1]) < HALL.stage.r;
  held.forEach((h, i) => { if (h.rest) at = CLOSED; h.reach = h.rest || i === 0 ? 1 : cl((h.end - h.t - 0.35) / 0.65); h.A = at; h.B = part(at, (h.t < M.silence ? COOL : WARM)[h.to], h.reach); h.flat = h.A.map((a, p) => a[3] && h.B[p][3] && onStage(a) === onStage(h.B[p])); at = h.B; });
  // the beat: the floor's own list, carried on evenly before its first and past its last
  const bt = song.beats, nb = bt.length, gap = (bt[nb - 1] - bt[0]) / (nb - 1);
  const bT = (k) => k < 0 ? bt[0] + k * gap : k >= nb ? bt[nb - 1] + (k - nb + 1) * gap : bt[k];
  const bI = (t) => t < bt[0] ? Math.floor((t - bt[0]) / gap) : t >= bt[nb - 1] ? nb - 1 + Math.floor((t - bt[nb - 1]) / gap) : last(bt, t);
  const k0 = bI(M["the hit"] - 0.02) + 1;   // the first beat after the stop (110.19): beats are counted in fours from it, both ways
  // one soft rise and fall on a beat: up from 90 ms before it to 30 ms after, then down over half a second. on(j) says how much beat j counts
  const UP0 = 0.09, UP1 = 0.03, DOWN = 0.5;
  const bump = (t, on) => { const k = bI(t), u = t - bT(k), d = bT(k + 1) - t; return Math.max(on(k - k0) * (u < UP1 ? sm((u + UP0) / (UP0 + UP1)) : 1 - sm((u - UP1) / DOWN)), d < UP0 ? on(k + 1 - k0) * sm((UP0 - d) / (UP0 + UP1)) : 0); };
  // the song's parts before the stop, from the file: the low voice sings the two choruses and the bells come in before the first (a file
  // without parts: the same places as shares of the song). The build starts PRE before a chorus, on the bar that leads in: nothing to the
  // first chorus, 0.45 by its end, held through the second verse, all of it four seconds before the second chorus ends
  const go = M["guitar lets go"], runs = (name) => ((song.parts || {})[name] || []).filter((q) => q[0] < go), low = runs("low voice"), bells = runs("bells"), PRE = 1.4;
  const c1 = low[0] || [0.433 * go, 0.534 * go], c2 = low[1] || [0.742 * go, 0.943 * go], bellsIn = bells.length ? bells[0][0] : 0.326 * go;
  const build = (t) => 0.45 * sm((t - c1[0] + PRE) / (c1[1] - c1[0] + PRE)) + 0.55 * sm((t - c2[0] + PRE) / Math.max(4, c2[1] - c2[0] + PRE - 4));
  // when each pair of heads comes in: his voice, the first chorus, the bells, the second chorus
  const pairIn = [M["voice in"], c1[0] - PRE, bellsIn, c2[0] - PRE];
  let k1 = bI(c1[0] - PRE) + 1; if (mod(k1 - k0, 2)) k1++;   // the floor's first ring before the stop: on the first or third beat of a bar
  // the bells that ring on alone after his last word (song.bells: [second, level] on each eighth where they ring). Each strike is handed
  // on to the next rank of backlights, so no light answers more than one strike in four (they ring 0.34 s apart); a strike rises in a
  // tenth of a second and rings out over nine tenths. Everything is dark 1.2 s after the last one
  const tail = (song.bells || []).filter((q) => q[0] >= M["last word"] - 0.1 && q[1] >= 0.1), tailT = tail.map((q) => q[0]), dark = tail.length ? Math.max(M.end, tailT[tailT.length - 1] + 1.2) : M.end;
  const glint = (t, r) => { let i = last(tailT, t + 0.06); for (let n = 0; n < 4 && i >= 0; n++, i--) if (i % 4 === r) { const u = t - tailT[i]; return u > 1 ? 0 : tail[i][1] * (u < 0.04 ? sm((u + 0.06) / 0.1) : 1 - sm((u - 0.04) / 0.9)); } return 0; };
  // the gold's steps after the hit (song.gold: [[second, level from 0 to 1], ...], the dome's own steps, from Music and Shows). With them
  // the hall lands whole, holds for two bars, settles to GOLD0 over three bars, slowly enough that nobody sees a drop, and grows back with
  // the dome: each step a soft rise, whole again on the last one. Steps closer than a rise add up, so nothing jumps. Without them: one level
  const gs = (Array.isArray(song.gold) ? song.gold : []).filter((q) => Array.isArray(q) && q[0] > M["the hit"] && q[1] > 0).map((q) => [q[0], cl(q[1])]).sort((a, b) => a[0] - b[0]);
  for (let i = 1; i < gs.length; i++) gs[i][1] = Math.max(gs[i][1], gs[i - 1][1]);   // (it only grows)
  const gT = gs.map((q) => q[0]), gTop = gs.length ? gs[gs.length - 1][1] : 1, hold = bT(k0 + 8), settle = bT(k0 + 20) - hold;
  const gold = !gs.length ? () => 1 : (t) => { if (t <= hold) return 1; let lv = 0;
    for (let i = last(gT, t); i >= 0; i--) { const u = (t - gs[i][0]) / GOLDRISE; if (u >= 1) { lv += gs[i][1]; break; } lv += (gs[i][1] - (i > 0 ? gs[i - 1][1] : 0)) * sm(u); }
    return 1 - (1 - GOLD0) * sm((t - hold) / settle) * (1 - cl(lv / gTop)); };
  P = { M, first, held, heldT, rest, walk, loud, bT, bI, k0, k1, bump, build, pairIn, glint, dark, gold, gs, hold, settle };
  KEEP.set(song, P); return P;
}

/* The gesture the heads are in at t: the chord, the pose it leaves and the pose it is headed for, and how far along it is (0 to 1, stepping
   on his strums and gliding between them). Once the guitar lets go the gesture stops where it was, and the heads only come home; a chord
   with few strums in it glides more and steps less, so one lone strum never throws a whole gesture. */
const STILL = { chord: "", from: "closed", to: "closed", f: 0, opening: false, reach: 1 };
function where(P, t) {
  const { M, held, heldT, rest, walk } = P, go = M["guitar lets go"], endGo = M["last word"] - 2.5, restT = rest >= 0 ? held[rest].t : M.silence;
  const tg = t < restT ? Math.min(t, go) : Math.min(t, endGo + 0.5), si = last(heldT, tg);
  if (si < 0) return null;
  const h = held[si], t0 = h.from ?? h.t, u = cl((tg - t0) / (h.end - t0)), W = h.w1 - h.w0, share = h.stepped * cl(W / 2.5);
  let f = tg <= t0 ? 0 : W > 0.05 ? share * cl((walk(tg) - h.w0) / W) + (1 - share) * sm(u) : sm(u);
  if (h.rest) f = 0.26 * sm((tg - t0) / 0.34) + 0.74 * f;   // the landing itself is the first and longest step
  return { h, si, f };
}
/* The same, for the dome: if its opening and its turns read this, the dome and the heads move by one hand.
     gesture(t, song) -> { chord, from, to, f, opening, reach }     from and to are closed, home, lift, gather or wide; reach is how much
     of the way this chord goes (under 1 for a chord that passes quickly) */
export function gesture(t, song) {
  const P = prep(song), g = where(P, t); if (!g) return { ...STILL };
  return { chord: g.h.name, from: g.h.rest || g.si === 0 ? "closed" : P.held[g.si - 1].to, to: g.h.to, f: g.f, opening: !!g.h.rest, reach: g.h.reach };
}

/* The second from which the hall is all dark: the song's end, or 1.2 s after the last bell if the bells ring on past it. */
export function lastLight(song) { return prep(song).dark; }

/* The growth after the hit as the dance reads it, or null while the timing file has no steps for the gold: the second the hold ends, the
   second the hall has settled, the steps, and the second it is whole again. For dance-check.mjs and for whoever makes the steps. */
export function goldPlan(song) { const P = prep(song), n = P.gs.length; return n ? { hold: P.hold, settled: P.hold + P.settle, low: GOLD0, steps: P.gs, whole: P.gs[n - 1][0] + GOLDRISE } : null; }

// how much a beat counts: every beat for the backlights and the first of four most; the inner pairs of heads take beats 1 and 3, the outer 1, 2 and 4
const ON = { back: (j) => mod(j, 4) === 0 ? 1 : 0.75, inner: (j) => mod(j, 4) === 0 ? 1 : mod(j, 2) === 0 ? 0.7 : 0, outer: (j) => mod(j, 4) === 0 ? 1 : mod(j, 2) === 1 ? 0.7 : 0 };

export function dance(t, song, { calm = false } = {}) {
  const P = prep(song), { M, first, held, heldT, rest, loud, bT, bI, k0, k1, bump, build, pairIn, glint, dark, gold } = P;
  const go = M["guitar lets go"], sil = M.silence, hit = M["the hit"], land = M["guitar lands"], full = M.full, lastW = M["last word"], end = M.end;
  const after = t >= sil, restT = rest >= 0 ? held[rest].t : sil;
  // the two times it lets go, on the dome's own clock (song.glsl): with the guitar's ring from 104.9, gone by 108.5; and at the end from
  // 2.5 s before his last word, gone a second before the end. His one light outlasts both
  const RING = 3.6, endGo = lastW - 2.5, endLen = end - 1 - endGo;

  // the song's shape: how far it has built, the letting go (both times), his one light, the first gold
  const out = after ? 1 - sm((t - endGo) / endLen) : 1 - sm((t - go) / RING);
  const loudq = mix(0.86, 1, cl((loud(t) - 0.35) / 0.4));
  const grow = after ? 1 : build(t);         // 0 still, 1 the second chorus at its height; after the stop all of it is there
  const pre = sm((t - first) / 6);           // the hall comes up slowly with the first notes, as the dome does
  const slow = calm ? full + 1 - hit : 0;    // (calm: the return is one slow rise from the first gold)
  const D = (delay, len) => (after ? (calm ? sm((t - hit) / slow) : sm((t - land - delay) / len)) : pre * 0.8 * mix(0.5, 1, grow)) * out * loudq;
  const gold1 = sm((t - hit) / (calm ? 1.2 : land - hit));   // (the dome's own curve for his voice: up from the mark to the landing)
  const his = t < hit ? sm(t / 1.0) * (1 - sm((t - sil) / BREATH)) : gold1 * (1 - sm((t - (end - 0.8)) / 0.8));
  // how much the beat is answered: not in calm, not while it is still, more as it builds, not while the guitar rings out, and after the
  // stop only once the guitar has landed
  const K = calm ? 0 : after ? sm((t - land) / 0.6) * (1 - sm((t - endGo) / 2.5)) : 0.7 * grow * (1 - sm((t - go) / 0.7));
  const quiet = calm ? 0.6 : 1;
  const G = after ? gold(t) : 1;             // how much of its whole level the hall has after the hit (1 without the gold's steps)

  // the chord now, and the color turning toward it: winter until his light has gone in the stop, gold from then on (it turns in the dark)
  const ti = (() => { let i = -1; for (let j = Math.max(0, last(heldT, t) - 1); j < held.length && held[j].turn - 0.06 <= t; j++) i = j; return i; })();
  const cold = t < sil + BREATH, tones = cold ? COLD : TONE, behind = cold ? NIGHT : mix3(AMBER, NIGHT, NIGHT_AFTER);
  const bellsOn = sm((t - lastW) / 1.5) * (1 - sm((t - (dark - 1.5)) / 1.5));   // (the bells' stars come as the hall lets go, and fade with the last of them)
  let heads4 = tones.E.heads, backC = tones.E.back, minor = 0;
  if (ti >= 0) {
    const h = held[ti], p = ti > 0 ? held[ti - 1].tone : h.tone, len = Math.min(calm ? 1.2 : 0.32, 0.9 * (h.end - h.turn)), k = sm((t - h.turn + 0.06) / len);
    heads4 = h.tone.heads.map((c, i) => mix3(p.heads[i], c, k)); backC = mix3(p.back, h.tone.back, k); minor = mix(p.minor, h.tone.minor, k);
  }

  // the eight heads: where the gesture has got to, by his hand. Before the stop the same gestures are small, about where each pair rests,
  // and only as large as the song has built; after it they are whole
  const g = calm ? null : where(P, t), f = g ? g.f : 0, fromP = g ? g.h.A : CLOSED, toP = g ? g.h.B : CLOSED, win = g && g.h.rest ? OPENING : RIPPLE;
  const sway = t < restT ? grow : 1;
  const home = t < restT ? sm((t - go) / RING) : sm((t - endGo - 0.5) / 4);   // coming home to him as the guitar lets go
  const heads = HALL.headPair.map((p, i) => {
    const inner = p % 2 === 0, R = COOL.home[p];
    let x = R[0], y = R[1], z = R[2], on = 1;   // (on: how much the beam stands on a floor)
    if (!calm) {
      const [a, b] = win[p], fp = sm((f - a) / (b - a)), A = fromP[p], B = toP[p], C = CLOSED[p];
      x = mix(A[0], B[0], fp); y = mix(A[1], B[1], fp); z = mix(A[2], B[2], fp);
      on = !g || g.h.flat[p] ? 1 : A[3] * (1 - sm(fp / 0.3)) + B[3] * sm((fp - 0.7) / 0.3);   // (a pool is only right on a floor: it fades out as a beam leaves one and in as it lands)
      if (sway < 1) { x = mix(R[0], x, sway); y = mix(R[1], y, sway); z = mix(R[2], z, sway); }
      if (home > 0) { x = mix(x, C[0], home); y = mix(y, C[1], home); z = mix(z, C[2], home); on = mix(on, 1, sm((home - 0.85) / 0.15)); }
    }
    y = mix(y, floorY(x, z), on);
    let up;
    // (after the stop: the inner pairs carry the first gold on him, then all open; 0.76 of full between beats)
    if (after) up = (calm ? mix(0.5 * gold1, 0.76 * loudq, sm((t - hit) / slow)) : inner ? mix(0.5 * gold1, 0.76 * loudq, sm((t - land) / (full - land))) : 0.76 * loudq * sm((t - land - 0.33) / (full - land - 0.33))) * out;
    // (before it: each pair comes in at its own moment, over four seconds, low; they rise as the song builds, and stay under the hit)
    else up = sm((t - pairIn[p]) / 4) * (0.34 + 0.26 * grow) * out * loudq;
    // (a beat lifts a head from its level and never dims it first)
    const level = quiet * up * G * (1 + HEADBEAT * K * bump(t, inner ? ON.inner : ON.outer));
    return { aim: [HALL.headSide[i] * x, y, z], col: light3(heads4[p]), level, pool: on * whole(x, z) };
  });

  // the fourteen hung fixtures. light is in the units of eventlights.js LOOKS front and back (intensity 70 and 14 times it), beam in its
  // beams (the cone's gain 0.8 and 1.2 times it), pool in its pools
  const RANKS = 0.15, RANKUP = 0.32;   // the backlights' four ranks ring out one after the other, 110.48 to 111.25, as the dome's rays leave its star
  const fixtures = HALL.fixtureRank.map((r, i) => {
    let light, col;
    if (i < 6) {   // the front truss: his light in the middle, warm from the first second to the last; the others a low cool fill, gold after the stop
      light = r === 0 ? (t < hit ? 0.34 : 0.41) * his + 0.28 * D(0, full - land) : [0, 0.46, 0.34][r] * D(0.33 * r, 0.5);
      col = t < hit ? (r === 0 ? CANDLE : mix3(SNOW, heads4[0], 0.35)) : mix3(GOLD, mix3(CANDLE, heads4[0], 0.3), sm((t - land) / 1.6));
    } else {       // the backlights: night blue behind, and on each beat a step in the chord's color running outward from the middle
      const b = K * (after ? sm((t - (land - 0.07 + RANKS * r + RANKUP)) / 0.3) : 1) * bump(t - 0.07 * r, ON.back);   // (after the stop a rank answers the beat once it has rung in)
      light = D(RANKS * r - 0.07, RANKUP) * G * (calm ? 0.45 : 0.4 + 0.6 * b) * (1 - 0.25 * minor);
      col = mix3(behind, backC, calm ? 0.35 : 0.15 + 0.6 * b);
      // (after his last word the bells ring on alone: each strike a faint star in one rank of the backlights, handed on outward)
      const star = BELL * bellsOn * glint(t, r); if (star > 0) { col = mix3(col, STAR, star / (light + star)); light += star; }
    }
    light *= quiet;
    return { light, beam: 0.42 * light, pool: 0.1 * light, col: light3(col) };
  });

  // the floor, in eventfloorskin.js frame()'s own words. Before the stop a ring leaves the stage every second beat, with each chord, and
  // travels at half the pace (the beat it is given runs at half speed); after it a ring with every beat. For the first three rings after
  // a start the beat is counted from below zero, so they are born one by one at the stage's edge instead of all four standing there
  const amount = calm ? 0 : after ? 0.7 * G * sm((t - land) / 0.25) * (1 - sm((t - endGo) / 3)) : 0.45 * grow * (1 - sm((t - go) / 2.4));
  const k = bI(t), phase = (t - bT(k)) / (bT(k + 1) - bT(k)), since = after ? k - k0 + phase : (k - k1 + phase) / 2;
  const floor = { mode: amount > 0 ? "pulse" : "off", amount, beat: since < 3 ? Math.max(-3, since - 3) : since - Math.floor(since), open: 0, t, cols: (cold ? [FROST, SNOW, MOON] : [GOLD, CREAM, AMBER]).map(light3) };

  // the sixteen uplights round the wall: the night blue behind everything, low, and last to come after the stop
  const wash = { level: quiet * (after ? 0.35 * G * sm((t - (full - 0.6)) / 0.6) : pre * (0.12 + 0.2 * grow)) * out * (1 + 0.5 * minor), col: light3(behind) };

  const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
  return {
    t, calm: !!calm, fixtures, heads, floor, wash,
    // the five levels eventlights.js holds, for a hall that can take no more than those
    look: { front: mean(fixtures.slice(0, 6).map((q) => q.light)), back: mean(fixtures.slice(6).map((q) => q.light)), beams: mean(fixtures.map((q) => q.beam)), heads: mean(heads.map((q) => q.level)), pools: mean(fixtures.map((q) => q.pool)) },
    blinders: 0,   // never in this song
    rig: 0         // eventrig.js's k: the rig stays hung (flown out, as for a piece on the dome today, there are no heads to dance)
  };
}
