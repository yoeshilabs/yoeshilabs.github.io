/* THE ROOM COMES BACK AS IT WAS (ticket 149, 2026-12-26: at a family gathering Safari refreshed the page several times, and each time the room started over).
   This tab keeps a small note, every few seconds: the channel, how far each film was, the sound, the opened gifts and who was found. It is read once, when the page starts again:
     the browser ended the page (short of memory, or the tab was put away): the note was never closed;
     somebody went Back and comes Forward again, and the browser had let the page go: closed, and the tab came by its history.
   A reload by hand, a link, or half an hour later: a new morning. If the page was ended while it was looked at, it takes the smaller films this time.
   It stays in this browser's tab; nothing is sent. (The Globe does the same in room/show3d/eventkept.js.)
     Kept.was     the note to come back with, or null          Kept.light   the smaller films, please
     Kept.on(f)   from the room, once it stands: f() -> its note */
"use strict";
window.Kept = (() => {
  const KEY = "morning.kept", HALF = 30 * 6e4, get = () => { try { return JSON.parse(sessionStorage.getItem(KEY)); } catch (e) { return null; } }, put = (v) => { try { v ? sessionStorage.setItem(KEY, JSON.stringify(v)) : sessionStorage.removeItem(KEY); } catch (e) {} };
  /* (the page around the room knows how the tab came here; a frame always says "navigate") */
  let how = ""; try { how = (parent.performance.getEntriesByType("navigation")[0] || {}).type; } catch (e) {}
  const CAT = /^[1-8]$/, GIFT = /^(navy|red|green)$/, num = (x) => (Number.isFinite(x) && x > 0 && x < 3600 ? x : 0);
  /* whatever is in the note is checked: a gift that isn't there or a cat in two boxes would stop the room */
  const clean = (m) => { const opened = {}, seen = new Set(); for (const [n, c] of Object.entries(m.opened || {})) if (GIFT.test(n) && CAT.test(c) && !seen.has(c)) { opened[n] = c; seen.add(c); } const found = [...new Set([].concat(m.found || []).filter((c) => CAT.test(c)))]; return { ch: m.ch === 1 ? 1 : 0, at: [num((m.at || [])[0]), num((m.at || [])[1])], quiet: m.quiet === true, on: m.on === true, opened, found }; };
  /* (a tab opened from this one takes a copy of the note along: that is a new visit, so a page that was in sight and "navigates" starts fresh) */
  function why(m, now) { if (!m || !Number.isFinite(m.t) || m.t > now + 5000 || now - m.t > HALF) return ""; if (m.closed) return how === "back_forward" ? "back" : ""; return m.hidden ? "away" : how === "navigate" && !parent.document.wasDiscarded ? "" : "ended"; }
  let m = get(), was = null, light = false, note = null, w = ""; try { w = why(m, Date.now()); if (w) { was = clean(m); light = w === "ended" || m.light === true; if (!was.on && !Object.keys(was.opened).length && !was.found.length) was = null; } } catch (e) { was = null; } put(null);
  const write = (closed) => { if (note) try { put({ ...note(), light, t: Date.now(), hidden: document.hidden, closed: closed === true }); } catch (e) {} };
  return { was, light, why: w, on: (f) => { note = f; write(); setInterval(() => { if (!document.hidden) write(); }, 3000); document.addEventListener("visibilitychange", () => write()); addEventListener("pagehide", () => write(true)); addEventListener("pageshow", (e) => { if (e.persisted) write(); }); } };
})();
