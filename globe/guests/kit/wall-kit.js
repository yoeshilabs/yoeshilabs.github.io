/* The kit placed inside each guest work's sealed frame: the clock and options in, its picture out. */
(function() {
  "use strict";
  const CFG = window.__WALL_CFG || {}, FILES = window.__WALL_FILES || {}, HOST = window.parent, TICK = 1e3 / 60, realNow = performance.now.bind(performance);
  const W = CFG.width || 1024, H = CFG.height || 1024, EPOCH = Date.UTC(2026, 10, 3, 20, 0, 0);
  function xmur3(s) {
    let h = 1779033703 ^ s.length;
    for (let i = 0; i < s.length; i++) {
      h = Math.imul(h ^ s.charCodeAt(i), 3432918353);
      h = h << 13 | h >>> 19;
    }
    return () => {
      h = Math.imul(h ^ h >>> 16, 2246822507);
      h = Math.imul(h ^ h >>> 13, 3266489909);
      return (h ^= h >>> 16) >>> 0;
    };
  }
  function sfc32(a, b, c, d) {
    return () => {
      a >>>= 0;
      b >>>= 0;
      c >>>= 0;
      d >>>= 0;
      let t = a + b | 0;
      a = b ^ b >>> 9;
      b = c + (c << 3) | 0;
      c = c << 21 | c >>> 11;
      d = d + 1 | 0;
      t = t + d | 0;
      c = c + t | 0;
      return (t >>> 0) / 4294967296;
    };
  }
  const stream = (s) => {
    const h = xmur3(String(s));
    return sfc32(h(), h(), h(), h());
  };
  const SEED = String(CFG.seed || "purrancers"), R = stream(SEED);
  Math.random = stream(SEED + ":math");
  try {
    const C = stream(SEED + ":crypto");
    Object.defineProperty(crypto, "getRandomValues", { configurable: true, value: (a) => {
      const b = new Uint8Array(a.buffer, a.byteOffset, a.byteLength);
      for (let i = 0; i < b.length; i++) b[i] = Math.floor(C() * 256);
      return a;
    } });
  } catch (e) {
  }
  if (CFG.query) {
    const Real = window.URLSearchParams, mine = String(CFG.query).replace(/^\?/, "");
    const Wrapped = function(init) {
      return new Real(init === void 0 || init === location.search ? mine : init);
    };
    Wrapped.prototype = Real.prototype;
    window.URLSearchParams = Wrapped;
  }
  let now = 0, lastCost = 0;
  const raf = /* @__PURE__ */ new Map(), timers = /* @__PURE__ */ new Map();
  let rafId = 0, timerId = 0;
  window.requestAnimationFrame = (cb) => {
    const id = ++rafId;
    raf.set(id, cb);
    return id;
  };
  window.cancelAnimationFrame = (id) => {
    raf.delete(id);
  };
  window.setTimeout = (fn, ms, ...a) => {
    const id = ++timerId;
    if (typeof fn === "function") timers.set(id, { at: now + Math.max(0, +ms || 0), fn, a, every: 0 });
    return id;
  };
  window.setInterval = (fn, ms, ...a) => {
    const id = ++timerId, e = Math.max(4, +ms || 0);
    if (typeof fn === "function") timers.set(id, { at: now + e, fn, a, every: e });
    return id;
  };
  window.clearTimeout = window.clearInterval = (id) => {
    timers.delete(id);
  };
  try {
    performance.now = () => now;
  } catch (e) {
    Object.defineProperty(performance, "now", { value: () => now });
  }
  Date.now = () => EPOCH + Math.floor(now);
  try {
    Object.defineProperty(Document.prototype, "hidden", { configurable: true, get: () => false });
    Object.defineProperty(Document.prototype, "visibilityState", { configurable: true, get: () => "visible" });
  } catch (e) {
  }
  for (const ev of ["visibilitychange", "webkitvisibilitychange", "pagehide", "freeze"]) {
    window.addEventListener(ev, (e) => e.stopImmediatePropagation(), true);
    document.addEventListener(ev, (e) => e.stopImmediatePropagation(), true);
  }
  function runTimers() {
    for (let n = 0; n < 2e3; n++) {
      let next = null;
      for (const [id2, tm2] of timers) if (tm2.at <= now && (!next || tm2.at < next[1].at)) next = [id2, tm2];
      if (!next) return;
      const [id, tm] = next;
      if (tm.every) tm.at += tm.every;
      else timers.delete(id);
      try {
        tm.fn(...tm.a);
      } catch (e) {
        report(e);
      }
    }
  }
  function runFrames() {
    const cbs = [...raf.values()];
    raf.clear();
    if (cbs.length && wall.firstFrame == null) wall.firstFrame = now;
    for (const cb of cbs) {
      try {
        cb(now);
      } catch (e) {
        report(e);
      }
    }
  }
  const wall = window.wall = {
    firstFrame: null,
    t: 0,
    local: 0,
    dur: 0,
    beat: 0,
    bar: 0,
    phase: 0,
    kick: 0,
    energy: 0,
    fade: 0,
    section: "",
    song: "",
    levels: { vocals: 0, drums: 0, bass: 0, other: 0, piano: 0, guitar: 0 },
    bands: null,
    // { bass, mid, high }: the song's own sound in three bands, 0 to 1, where the song has them (tools/bands.py)
    feed: null,
    // the wider feed (beat, beatPhase, barPhase, drums, percussion, synth, hit, riser, pulse, wave), where the song has it (tools/feed.py)
    width: W,
    height: H,
    live: !!CFG.live,
    seed: SEED,
    random: R,
    canvas: null,
    _on: [],
    on(fn) {
      this._on.push(fn);
      return this;
    }
  };
  if (!window.$alea) {
    const A = window.$alea = {
      seed: SEED,
      random: R,
      rand: R,
      randInt: (l, h) => l + Math.floor(R() * (h - l + 1)),
      randBetween: (l, h) => l + R() * (h - l),
      pick: (a) => a[Math.floor(R() * a.length)],
      chance: (p) => R() < p,
      params: {},
      paramsSchema: [],
      param: (n, f) => f,
      features: (o) => {
        A._features = o;
      },
      ready: () => {
        A._ready = true;
      }
    };
  }
  if (!window.$fx) {
    const FX = stream(SEED + ":fx"), hash = CFG.hash || "oo" + Array.from({ length: 49 }, () => "123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ"[Math.floor(FX() * 58)]).join(""), F = stream(hash);
    window.$fx = {
      hash,
      rand: F,
      minter: CFG.minter || "",
      iteration: 1,
      context: "standalone",
      isPreview: false,
      params: () => {
      },
      getParam: () => void 0,
      getParams: () => ({}),
      getRawParam: () => void 0,
      features: () => {
      },
      getFeatures: () => ({}),
      preview: () => {
      },
      on: () => () => {
      },
      emit: () => {
      }
    };
    window.fxhash = hash;
    window.fxrand = F;
  }
  const local = (u) => {
    if (typeof u !== "string" || /^(data:|blob:)/.test(u)) return null;
    const k = u.replace(/^\.?\//, "").split(/[?#]/)[0];
    return FILES[k] || null;
  };
  const realFetch = window.fetch && window.fetch.bind(window);
  window.fetch = (u, o) => {
    const d = local(typeof u === "string" ? u : u && u.url);
    if (d && realFetch) return realFetch(d, o);
    return Promise.reject(new TypeError("the wall has no network: only the piece's own files"));
  };
  const src = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "src");
  Object.defineProperty(HTMLImageElement.prototype, "src", { configurable: true, get() {
    return src.get.call(this);
  }, set(v) {
    src.set.call(this, local(v) || v);
  } });
  const mem = () => {
    const m = /* @__PURE__ */ new Map();
    return { getItem: (k) => m.has(k) ? m.get(k) : null, setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), clear: () => m.clear(), key: (i) => [...m.keys()][i] ?? null, get length() {
      return m.size;
    } };
  };
  for (const k of ["localStorage", "sessionStorage"]) {
    try {
      void window[k].length;
    } catch (e) {
      try {
        Object.defineProperty(window, k, { value: mem(), configurable: true });
      } catch (e2) {
      }
    }
  }
  let keysDue = String(CFG.keys || "");
  const pressKeys = () => {
    for (const ch of keysDue) {
      try {
        window.dispatchEvent(new KeyboardEvent("keydown", { key: ch, bubbles: true }));
      } catch (e) {
        report(e);
      }
    }
    keysDue = "";
  };
  let errs = 0;
  function report(e) {
    if (errs++ < 20) HOST.postMessage({ type: "wall:error", msg: String(e && e.message || e).slice(0, 300) }, "*");
  }
  addEventListener("error", (e) => report(e.error || e.message));
  addEventListener("unhandledrejection", (e) => report(e.reason));
  function biggest() {
    let best = null, area = 0;
    for (const c of document.querySelectorAll("canvas")) {
      const a = c.width * c.height;
      if (a > area) {
        area = a;
        best = c;
      }
    }
    return best;
  }
  let svgImg = null, svgBusy = false;
  async function svgFrame(svg) {
    const c = svgFrame.c || (svgFrame.c = Object.assign(document.createElement("canvas"), { width: W, height: H }));
    if (!svgBusy) {
      svgBusy = true;
      const im = new Image(), xml = new XMLSerializer().serializeToString(svg);
      await new Promise((r) => {
        im.onload = r;
        im.onerror = r;
        src.set.call(im, "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml));
      });
      svgImg = im;
      svgBusy = false;
    }
    const g = c.getContext("2d");
    g.clearRect(0, 0, W, H);
    if (svgImg && svgImg.width) g.drawImage(svgImg, 0, 0, W, H);
    return c;
  }
  let fast = false;
  async function capture() {
    let cv = wall.canvas || biggest();
    if (!cv || !cv.width) {
      const svg = document.querySelector("svg");
      if (!svg) return null;
      cv = await svgFrame(svg);
    }
    const k = Math.min(1, cv.width / W);
    if (fast) {
      const same = Math.round(W * k) === cv.width && Math.round(H * k) === cv.height;
      try {
        return await createImageBitmap(cv, same ? void 0 : { resizeWidth: Math.max(1, Math.round(W * k)), resizeHeight: Math.max(1, Math.round(H * k)), resizeQuality: "low" });
      } catch (e) {
        report(e);
        return null;
      }
    }
    try {
      return await createImageBitmap(cv, { resizeWidth: Math.max(1, Math.round(W * k)), resizeHeight: Math.max(1, Math.round(H * k)), resizeQuality: "medium", premultiplyAlpha: "none", colorSpaceConversion: "none" });
    } catch (e) {
      report(e);
      return null;
    }
  }
  addEventListener("message", async (e) => {
    if (e.source !== HOST || !e.data || e.data.type !== "wall:step") return;
    const m = e.data;
    fast = !!m.fast;
    Object.assign(wall, m.info);
    if (m.info.levels) wall.levels = m.info.levels;
    const audio = wall.bands && typeof window.sphereAudio === "function" ? () => {
      try {
        window.sphereAudio(wall.bands.bass, wall.bands.mid, wall.bands.high);
      } catch (er) {
        report(er);
      }
    } : null;
    const more = wall.feed && typeof window.sphereFeed === "function" ? () => {
      try {
        window.sphereFeed(wall.feed);
      } catch (er) {
        report(er);
      }
    } : null;
    const feed = audio || more ? () => {
      if (audio) audio();
      if (more) more();
    } : null;
    const target = Math.max(0, (m.info.clock ?? m.info.local) * 1e3), c0 = realNow();
    wall.width = innerWidth;
    wall.height = innerHeight;
    if (keysDue) pressKeys();
    if (target > now) {
      const ticks = Math.min(m.live ? lastCost > 12 ? 1 : 2 : 8, Math.max(1, Math.round((target - now) / TICK)));
      for (let k = 1; k <= ticks; k++) {
        now = k === ticks ? target : now + (target - now) / (ticks - k + 1);
        runTimers();
        if (feed) feed();
        for (const fn of wall._on) {
          try {
            fn(wall);
          } catch (er) {
            report(er);
          }
        }
        runFrames();
      }
    }
    lastCost = realNow() - c0;
    const c1 = realNow(), bmp = await capture();
    HOST.postMessage({ type: "wall:frame", id: m.id, bmp, step: +lastCost.toFixed(1), cap: +(realNow() - c1).toFixed(1) }, "*", bmp ? [bmp] : []);
  });
  addEventListener("load", () => HOST.postMessage({ type: "wall:hello" }, "*"));
})();
