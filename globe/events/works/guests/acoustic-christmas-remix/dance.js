/* Acoustic Christmas (Remix), Yoeshi & Autonomous: the hall's lights by the song's second. Yoeshi Labs */
export const COLORS = "srgb-linear", LOW = 20;
const GOLD = [1, .52, .095], AMBER = [1, .30, .03], CREAM = [1, .77, .45], RED = [.90, .045, .02], PINE = [.03, .26, .09], MOON = [.26, .42, 1], SNOW = [.62, .76, 1];
export const HALL = { centre: [0, 15], fixtureRank: [2, 1, 0, 0, 1, 2, 0, 0, 3, 2, 1, 1, 2, 3], fixtureMirror: [5, 4, 3, 2, 1, 0, 7, 6, 13, 12, 11, 10, 9, 8],
  headAt: [215, 255, 285, 325, 34, 62, 118, 146].map((a) => [8.6 * Math.cos(a * Math.PI / 180), 7.72, 14.5 - 8.6 * Math.sin(a * Math.PI / 180)]), headMirror: [3, 2, 1, 0, 7, 6, 5, 4], headPair: [1, 0, 0, 1, 3, 2, 2, 3], headSide: [-1, -1, 1, 1, 1, 1, -1, -1],
  stage: { r: 8, top: 1, risers: [[6, .25], [4.6, .5]] }, free: 17, seat: [0, 4.05, -11.2] };
const POSE = {
  closed: [[.35, 1.5, 13.2, 1], [.9, 1.5, 13, 1], [.35, 1.5, 12.6, 1], [.9, 1.5, 12.4, 1]],
  rest: [[1.2, 1.5, 14, 1], [3.4, 1.25, 11.4, 1], [3.2, 0, 5.6, 1], [7.5, 0, 6.4, 1]],
  home: [[9, 2.5, 9.5, 0], [13.5, 3, 12, 0], [6.5, 0, 2.5, 1], [11, 0, 5, 1]],
  lift: [[11.5, 4.4, 11.5, 0], [12.5, 4.2, 13, 0], [9.5, 3, 4, 0], [13, 3.3, 7.5, 0]],
  gather: [[1.2, 1.5, 14, 1], [4.4, 1.25, 12.4, 1], [1.6, 0, 6.5, 1], [4.8, 0, 6.6, 1]],
  wide: [[10.5, 3.5, 8, 0], [13.5, 3.6, 10.5, 0], [8.5, 1.5, 2.2, 0], [13.5, 2.5, 5, 0]]
};
const TURN = ["home", "lift", "wide", "gather"], RIPPLE = [[0, .72], [.14, .86], [.07, .79], [.21, .93]];
const cl = (x) => x < 0 ? 0 : x > 1 ? 1 : x, sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k, mix3 = (a, b, k) => a.map((v, i) => mix(v, b[i], k)), mod = (a, n) => ((a % n) + n) % n;
const last = (arr, t) => { let lo = -1, hi = arr.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (arr[m] <= t) lo = m; else hi = m - 1; } return lo; };
const floorY = (x, z) => { const S = HALL.stage, r = Math.hypot(x, z - HALL.centre[1]); let y = S.top * (1 - sm((r - S.r + .4) / .8)), was = 0; for (const [rr, h] of S.risers) { y += (h - was) * (1 - sm((r - rr + .2) / .4)); was = h; } return y; };
const whole = (x, z) => { const d = (Math.hypot(x, z - HALL.centre[1]) - HALL.stage.r) / .45; return 1 - .85 * Math.exp(-d * d); };
export const HUSH = 111.62, BACK = 122.14, FULL = 127.68, CH3 = 144.32, END = 166.53, DARK = 184.9;
const up = (t, a, len) => sm((t - a) / len);
export const opening = (t) => (.17 * up(t, 121.62, .88) + .17 * up(t, 122.44, .55) + .17 * up(t, 124.11, .55) + .16 * up(t, 125.25, .55) + .14 * up(t, 127.01, .55) + .19 * up(t, 127.68, 1.22)) * (1 - up(t, 138.9, 4.5));
const level = (t) => (.30 * up(t, 3, 8) + .10 * up(t, 21.8, 4) + .35 * up(t, 43.2, 2.2) - .33 * up(t, 65.6, 3) + .43 * up(t, 88.8, 2.2)) * (1 - up(t, HUSH - .8, 2.2)) + (t < 120 ? 0 : (.46 * up(t, FULL - .1, .9) - .16 * up(t, 141, 2.4) + .70 * up(t, CH3 - .09, .42)) * (1 - .72 * up(t, 170.5, 5)) * (1 - up(t, 178.4, 6)));
const swing = (t) => .55 * up(t, 43.2, 2) * (1 - up(t, 65.4, 1.6)) + .75 * up(t, 88.8, 2) * (1 - up(t, 110, 1.6)) + .40 * up(t, FULL, 1) * (1 - up(t, 141, 2)) + up(t, CH3, .6) * (1 - up(t, 168, 5));
export function dance(t, song, { calm = false } = {}) {
  const bt = song.beats, bars = song.bars, nb = bt.length, gap = .692, bT = (k) => k < 0 ? bt[0] + k * gap : k >= nb ? bt[nb - 1] + (k - nb + 1) * gap : bt[k], bI = (x) => x < bt[0] ? Math.floor((x - bt[0]) / gap) : x >= bt[nb - 1] ? nb - 1 + Math.floor((x - bt[nb - 1]) / gap) : last(bt, x);
  const A = level(t), W = calm ? 0 : swing(t), op = opening(t), q = calm ? .6 : 1, still = W * (1 - up(t, 151.2, .25) * (1 - up(t, 151.85, .3)));
  const barOf = (k) => { const b = last(bars, bT(k) + .05); return b < 0 ? mod(k, 4) : Math.round((bT(k) - bars[b]) / gap); };
  const bump = (x, on) => { const k = bI(x), u = x - bT(k), d = bT(k + 1) - x; return Math.max(on(barOf(k)) * (u < .03 ? sm((u + .09) / .12) : 1 - sm((u - .03) / .5)), d < .09 ? on(barOf(k + 1)) * sm((.09 - d) / .12) : 0); };
  const b = Math.max(0, last(bars, t)), t0 = bars[b] ?? 0, t1 = bars[b + 1] ?? t0 + 2.77, f = cl((t - t0) / (t1 - t0)), from = TURN[mod(b + 2, 4)], to = TURN[mod(b + 3, 4)], home = up(t, 167, 6);
  const warm = t < 116 ? 1 : 1 - (1 - up(t, FULL - .1, 1.4)) , big = up(t, CH3 - .09, .5);
  const heads = HALL.headPair.map((p, i) => {
    const [a, z_] = RIPPLE[p], fp = sm((f - a) / (z_ - a)), P = POSE[from][p], Q = POSE[to][p], R = POSE.rest[p], C = POSE.closed[p], k = calm ? 0 : Math.min(1, W * 1.35);
    let x = mix(R[0], mix(P[0], Q[0], fp), k), y = mix(R[1], mix(P[1], Q[1], fp), k), z = mix(R[2], mix(P[2], Q[2], fp), k); x = mix(x, C[0], home); y = mix(y, C[1], home); z = mix(z, C[2], home);
    const airy = P[3] && Q[3] ? 0 : P[3] || Q[3] ? (P[3] ? sm(fp / .3) : 1 - sm((fp - .7) / .3)) : 1, on = 1 - airy * sm(k / .25) * (1 - sm((home - .85) / .15));
    y = mix(y, floorY(x, z), on);
    const inner = p % 2 === 0, late = inner ? 1 : t < 120 ? up(t, 43.2, 3) : up(t, CH3 + .25, .5) + .55 * (1 - up(t, CH3 + .25, .5));
    const moon = calm ? .30 * op : .34 * op * (inner ? 1 : .6), lv = q * (Math.max(.74 * A * late, 0) * (1 + .20 * still * bump(t, inner ? (j) => j === 0 ? 1 : j === 2 ? .7 : 0 : (j) => j === 0 ? 1 : j % 2 ? .7 : 0)) + moon * (1 - .75 * warm));
    const own = inner ? GOLD : mix3(CREAM, AMBER, .5 * big), col = t < 116 ? own : mix3(MOON, own, warm);
    return { aim: [HALL.headSide[i] * x, y, z], col, level: lv, pool: on * whole(x, z) };
  });
  const fixtures = HALL.fixtureRank.map((r, i) => {
    let light, col;
    if (i < 6) { light = (.42 - .09 * r) * A + .10 * op; col = mix3(mix3(CREAM, GOLD, .5), SNOW, cl(.10 * op / (light + 1e-6))); }
    else { const bb = calm ? 0 : still * bump(t - .07 * r, (j) => j === 0 ? 1 : .75), red = r % 2 === 1; light = A * (.42 + .50 * bb) + .30 * op * (1 - .5 * warm); col = mix3(mix3(red ? RED : AMBER, GOLD, .15 + .55 * bb), MOON, cl(.30 * op * (1 - .5 * warm) / (light + 1e-6))); }
    light *= q; return { light, beam: .42 * light, pool: .1 * light, col };
  });
  const amount = calm ? 0 : .62 * still * Math.min(1, A * 1.2), k = bI(t), phase = (t - bT(k)) / (bT(k + 1) - bT(k));
  const floor = { mode: amount > 0 ? "pulse" : "off", amount, beat: phase, open: 0, t, cols: [GOLD, CREAM, mix3(AMBER, RED, .5)] };
  const wash = { level: q * (.42 * A + .16 * op), col: mix3(PINE, MOON, cl(.16 * op / (.42 * A + .16 * op + 1e-6))) };
  const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
  return { t, calm: !!calm, fixtures, heads, floor, wash, look: { front: mean(fixtures.slice(0, 6).map((v) => v.light)), back: mean(fixtures.slice(6).map((v) => v.light)), beams: mean(fixtures.map((v) => v.beam)), heads: mean(heads.map((v) => v.level)), pools: mean(fixtures.map((v) => v.pool)) }, blinders: 0, rig: 0 };
}
export const lastLight = () => 187;
