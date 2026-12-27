/* The count to the visitor's own midnight, the door that opens by itself, the name for the room, and the fireworks over the dome. Nothing is counted or sent; the name and the
   18+ box stay in this browser, under the Globe's own keys (sphere.name, sphere.ok18), so the hall already knows them.
   The moments, each a class on <html>:  open: the door is open   mine: their own midnight has passed   gone: Yoeshi's hour has passed   over: the last midnight, Pago Pago's, has passed   after: ten minutes later, the thank-you */
"use strict";
(() => {
  const $ = (id) => document.getElementById(id), root = document.documentElement, MINE = new Date(2027, 0, 1).getTime(), DOOR = Date.parse("2026-12-31T09:30:00Z"), SHUT = "false" === "true", FROM = Date.parse("2027-01-01T04:30:00Z"), UNTIL = Date.parse("2027-01-01T05:30:00Z"), LAST = Date.parse("2027-01-01T11:10:00Z"), off = root.classList.contains("off");
  const calm = matchMedia("(prefers-reduced-motion: reduce)"), east = new Date(FROM).getTimezoneOffset() === 300, words = (t, o) => new Intl.DateTimeFormat("en-US", o).format(t).replace(/\s(?=[AP]M$)/, "\u00a0"), clock = (t) => words(t, { hour: "numeric", minute: "2-digit" }), day = (t) => words(t, { weekday: "long" });

  /* Yoeshi's hour in their own time, with the weekday: for much of the world it is Friday by then */
  try { if (!east) { $("opens-at").hidden = false; if (!SHUT) $("opens-at").textContent = `Your time: ${day(DOOR)}, ${clock(DOOR)}`; $("yours").textContent = ` (your time: ${day(FROM)}, ${clock(FROM)})`; $("hall").textContent = ` (your time: ${clock(FROM + 15 * 60e3)})`; } } catch (e) { /* an old browser: Eastern alone stands there */ }

  /* the count and the door: from the clock each time, so a phone that slept is right again at once */
  const box = $("count"), of = {}; for (const p of box.querySelectorAll("[data-u]")) of[p.dataset.u] = { p, b: p.querySelector("b"), s: p.querySelector("span") };
  const WORD = { d: ["day", "days"], h: ["hour", "hours"], m: ["minute", "minutes"], s: ["second", "seconds"] }, locked = $("locked"), walk = $("walk"), first = $("first");
  let timer = 0, was = null;
  function tick() {
    clearTimeout(timer); const now = Date.now(), left = MINE - now, open = now >= DOOR && !SHUT;
    if (open !== was) { const had = document.activeElement === locked; root.classList.toggle("open", open); $("isopen").textContent = open ? "The doors are open" : ""; if (open) first.textContent = ""; if (open && had) walk.focus({ preventScroll: true }); was = open; }
    if (!off) for (const [c, on] of [["mine", left <= 0], ["gone", now >= UNTIL], ["over", now >= LAST - 10 * 60e3], ["after", now >= LAST]]) root.classList.toggle(c, on);
    if (left > 0 && !off) {
      const t = Math.ceil(left / 1000), n = { d: Math.floor(t / 86400), h: Math.floor(t / 3600) % 24, m: Math.floor(t / 60) % 60, s: t % 60 };
      for (const k in of) { of[k].b.textContent = /[ms]/.test(k) ? String(n[k]).padStart(2, "0") : n[k]; of[k].s.textContent = WORD[k][n[k] === 1 ? 0 : 1]; }
      of.d.p.hidden = !n.d; box.hidden = false;
    } else box.hidden = true;
    timer = setTimeout(tick, 1000 - now % 1000);
  }
  tick(); addEventListener("pageshow", tick); document.addEventListener("visibilitychange", () => { if (!document.hidden) tick(); });
  /* a phone turned while the page loads: Safari leaves everything pushed aside by the width of its camera's edge (scrollX -62) until a reload. Nothing here ever scrolls sideways, so back it goes */
  const level = () => { if (scrollX && !(window.visualViewport && visualViewport.scale > 1.01)) scrollTo(0, scrollY); }, soon = () => { for (const t of [0, 120, 400, 900, 1600]) setTimeout(level, t); };
  soon(); for (const e of ["load", "pageshow", "resize", "orientationchange"]) addEventListener(e, soon); setInterval(level, 1000);
  const say = (t) => { first.textContent = ""; requestAnimationFrame(() => { first.textContent = t; }); };   // (emptied first, so a second press is said again)
  locked.addEventListener("click", () => { locked.classList.remove("no"); void locked.offsetWidth; locked.classList.add("no"); say(SHUT ? "Still locked." : `Still locked. ${$("opens").textContent}.`); });

  /* the name and the box, as the Globe's own front door keeps them (center/center.js) */
  const keep = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) {} }, kept = (k) => { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } };
  const name = $("r-name"), note = $("r-name-note"), clean = (n) => String(n || "").replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 20); name.value = kept("sphere.name").slice(0, 20);
  name.addEventListener("input", () => { const n = clean(name.value); if (/^camera$/i.test(n)) { note.textContent = "That name is kept for a camera. Choose another."; return; } note.textContent = ""; keep("sphere.name", n); });
  const ok = $("r-18"), row = $("r-ok"), gate = () => { walk.classList.toggle("wait", !ok.checked); walk.setAttribute("aria-disabled", String(!ok.checked)); if (ok.checked) { row.classList.remove("want"); first.textContent = ""; } };
  ok.checked = kept("sphere.ok18") === "1"; ok.addEventListener("change", () => { keep("sphere.ok18", ok.checked ? "1" : ""); gate(); }); gate();
  walk.addEventListener("click", (e) => { if (ok.checked) return; e.preventDefault(); row.classList.add("want"); say("Tick the 18+ box first."); ok.focus({ preventScroll: true }); row.scrollIntoView({ block: "center", behavior: calm.matches ? "auto" : "smooth" }); });

  /* fireworks in the free sky, never behind words or cards: points of light with a bright head, a trail that fades and a slow fall. One opens every two to four seconds and takes half a second
     to open, so nothing flashes. For less motion two stand still. drag: how soon it slows. fall: how far it sinks. trail: seconds of light behind each head */
  const sky = $("sky"), g = sky.getContext("2d"), KIND = [{ c: [255, 196, 92], n: 84, drag: 1.5, fall: .17, life: 4800, trail: .95, sparks: 3 }, { c: [255, 214, 140], n: 64, drag: 2.1, fall: .09, life: 3900, trail: .6, sparks: 1 }, { c: [255, 104, 150], n: 72, drag: 2.6, fall: .05, life: 3400, trail: .5, sparks: 0 }, { c: [110, 150, 255], n: 60, drag: 1.7, fall: .13, life: 4100, trail: .6, sparks: 1 }], ORDER = [0, 1, 0, 2, 1, 0, 3], LAST3 = [.72, .86, 1];
  let W = 0, H = 0, R = 1, shells = [], next = 0, frame = 0, seenAt = 0, turn = 0, free = [];
  const glow = KIND.map(({ c }) => { const k = document.createElement("canvas"); k.width = k.height = 64; const x = k.getContext("2d"), l = x.createRadialGradient(32, 32, 0, 32, 32, 32), f = (a) => `rgba(${c},${a})`; l.addColorStop(0, "rgba(255,252,244,1)"); l.addColorStop(.12, "rgba(255,246,228,.95)"); l.addColorStop(.26, f(.5)); l.addColorStop(.55, f(.13)); l.addColorStop(1, f(0)); x.fillStyle = l; x.fillRect(0, 0, 64, 64); return k; });
  /* where the sky is free: beside the name on a wide screen; on an upright one the two shoulders of the dome, under the words and over the count */
  function room() {
    const h = Math.max(...[...document.querySelectorAll("h1 span")].map((e) => e.getBoundingClientRect().right)), a = document.querySelector(".ready"), fixed = getComputedStyle(a).position === "fixed", row = document.querySelector(".row").getBoundingClientRect().top + scrollY;
    if (W < 1000 && H > W) {   // (left and right of the dome's top; each begins under the words that stand in its way)
      const u = Math.min(W / 100, 5.2), side = Math.max(60, W / 2 - 27 * u), words = [...document.querySelectorAll("header .when, header .date, header .come, h1 span")].map((e) => { const n = document.createRange(); n.selectNodeContents(e); return n.getBoundingClientRect(); });
      free = [[4, side], [W - side, W - 4]].map(([x0, x1]) => { const y = Math.max(0, ...words.filter((q) => q.width && q.left < x1 && q.right > x0).map((q) => q.bottom + scrollY)) + 4, r = Math.min((x1 - x0) / 2, W * .13, (row - y) * .3); return [x0 + r, x1 - r, y + r, y + r * 1.25, r]; }).filter((f) => f[4] >= 26); }
    else { const x0 = h + 14, x1 = (fixed ? a.getBoundingClientRect().left : W) - 14, r = Math.min((x1 - x0) / 2, H * .2); free = r < 34 ? [] : [[x0, x1, 12, H * .2, r]]; }
  }
  function shell(t, kind, u, v, size) {
    const f = free[turn++ % free.length], k = KIND[kind], r = f[4] * size, two = free.length > 1, x = two ? f[0] + (f[1] - f[0]) * u : f[0] + r + (f[1] - f[0] - 2 * r) * u, y = two ? f[2] + (f[3] - f[2]) * v : f[2] + r + (f[3] - f[2]) * v;
    return { t, kind, k, r, x, y, up: 1200, p: Array.from({ length: k.n }, () => { const z = Math.random() * 2 - 1, a = Math.random() * 6.283, q = Math.sqrt(1 - z * z), s = .8 + Math.random() * .2; return [Math.cos(a) * q * s, Math.sin(a) * q * s, .55 + Math.random() * .75, .5 + Math.random() * .8, Math.random()]; }) };
  }
  const drift = (s, T) => { const e = 1 - Math.exp(-s.k.drag * T); return [e, s.k.fall * s.r * (T - e / s.k.drag)]; };
  function draw(s, now) {
    let T = now - s.t; const c = s.k.c, G = glow[s.kind], w = Math.max(.8, s.r / 105), dot = (x, y, d, a) => { g.globalAlpha = a; g.drawImage(G, x - d / 2, y - d / 2, d, d); };
    if (T < s.up) { const q = 1 - (1 - T / s.up) ** 2, y0 = Math.min(H * .5, s.y + s.r * 2.2), y = y0 + (s.y - y0) * q, a = .55 * (1 - q * .7); for (let i = 5; i >= 0; i--) dot(s.x, y + i * w * 5, w * (7 - i), a * (1 - i / 6)); g.globalAlpha = 1; return true; }
    T -= s.up; if (T >= s.k.life) return false; const rise = Math.min(1, T / 480), L = T / 1000, SEG = 6;
    g.lineCap = "butt"; g.lineJoin = "round"; for (let b = 0; b < 3; b++) { const a = rise * Math.max(0, 1 - T / (s.k.life * LAST3[b])) ** 1.25; if (a < .01) continue;
      for (let i = 0; i < SEG; i++) { g.globalAlpha = a * .8 * (1 - i / SEG) ** 1.7; g.strokeStyle = i ? `rgb(${c})` : "rgb(255,240,214)"; g.lineWidth = w * 1.5 * (1 - i / SEG * .65); g.beginPath();
        for (let n = b; n < s.p.length; n += 3) { const p = s.p[n], d = s.k.trail * p[2] / SEG, A = drift(s, Math.max(0, L - i * d)), B = drift(s, Math.max(0, L - (i + 1) * d)); g.moveTo(s.x + p[0] * s.r * A[0], s.y + p[1] * s.r * A[0] + A[1]); g.lineTo(s.x + p[0] * s.r * B[0], s.y + p[1] * s.r * B[0] + B[1]); } g.stroke(); }
      const E = drift(s, L); for (let n = b; n < s.p.length; n += 3) { const p = s.p[n]; dot(s.x + p[0] * s.r * E[0], s.y + p[1] * s.r * E[0] + E[1], w * 9.5 * p[3], a);
        for (let i = 1; i <= s.k.sparks; i++) { const D = L - .28 * i - p[4] * .3; if (D <= 0) continue; const F = drift(s, D); dot(s.x + p[0] * s.r * F[0] + Math.sin(p[4] * 40 + i * 9) * w * 3, s.y + p[1] * s.r * F[0] + F[1] + s.k.fall * s.r * .16 * i, w * 3.4, a * (.42 + .3 * Math.sin(L * 5 + p[4] * 30 + i))); } } }
    dot(s.x, s.y, s.r * 2.6, .1 * rise * (1 - T / s.k.life) ** 2); g.globalAlpha = 1; return true;
  }
  const clear = () => { g.setTransform(R, 0, 0, R, 0, 0); g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, W, H); g.globalCompositeOperation = "lighter"; };
  function still() { clear(); if (!free.length) return; turn = 0; const two = free.length > 1; draw(shell(-1200 - 1500, 0, two ? .4 : 0, .3, two ? 1 : .8), 0); draw(shell(-1200 - 1100, 2, two ? .6 : 1, .7, .6), 0); }
  function go(now) { frame = 0; if (document.hidden || calm.matches) return; frame = requestAnimationFrame(go); if (now - seenAt < 30) return; seenAt = now;
    if (now >= next) { if (free.length && !(getComputedStyle(document.querySelector(".ready")).position !== "fixed" && scrollY > 40)) { shells.push(shell(now, ORDER[turn % ORDER.length], Math.random(), Math.random(), [1, .7, .85, .55][turn % 4])); } next = now + 2300 + Math.random() * 1500; } clear(); shells = shells.filter((s) => draw(s, now)); }
  const size = () => { W = sky.clientWidth; H = sky.clientHeight; R = Math.min(devicePixelRatio || 1, 2); sky.width = W * R; sky.height = H * R; room(); shells = []; if (calm.matches) still(); };
  const start = () => { if (calm.matches) { shells = []; still(); } else if (!frame && !document.hidden) { shells = []; next = 0; frame = requestAnimationFrame(go); } };
  size(); start(); new ResizeObserver(size).observe(sky); if (document.fonts) document.fonts.ready.then(() => { room(); if (calm.matches) still(); }); document.addEventListener("visibilitychange", start); calm.addEventListener("change", start);

  /* the film, once there is one: a still and one button. Nothing of it is fetched before somebody presses; then the copy that fits how the phone is held at that moment, wide or tall */
  const film = $("film"), play = $("play"), filmBox = $("film-box"); if (!film) return; root.classList.add("js"); play.hidden = false; film.controls = false;
  const begun = () => { filmBox.classList.add("on"); film.controls = true; };
  play.addEventListener("click", () => { film.load(); begun(); const p = film.play(); if (p) p.catch(() => {}); film.focus({ preventScroll: true }); }); film.addEventListener("play", begun);
})();
