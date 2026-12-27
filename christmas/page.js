/* The room lives in a frame, so its keys only reach it when it is in focus. While the room is in view, the same keys work from the page around it too. */
"use strict";
(() => {
  const room = document.getElementById("room"), fill = document.getElementById("fill"), KEYS = ["1", "2", " ", "r", "p", "m"], inView = () => room.getBoundingClientRect().bottom >= innerHeight * 0.4;
  addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || !KEYS.includes(e.key.toLowerCase())) return;
    const at = document.activeElement; if (e.key === " " && at && /^(A|BUTTON)$/.test(at.tagName)) return;   /* (a button keeps its own space bar) */
    if (!inView()) return;   /* (scrolled down to the words: the page keeps its keys) */
    const w = room.contentWindow; if (!w || !w.TV) return; e.preventDefault(); w.dispatchEvent(new w.KeyboardEvent("keydown", { key: e.key, bubbles: true, cancelable: true })); });
  const box = room.parentElement; if (!document.fullscreenEnabled || !box.requestFullscreen) fill.remove(); else fill.onclick = () => box.requestFullscreen().then(() => room.focus()).catch(() => {});

  /* QUICK HANDS (ticket 149). Safari has three ways out of the room that a finger finds by accident: a drag down reloads the page, two fingers make it bigger, a slide from the edge goes Back.
     The first two are switched off in the styles (index.html here, make.mjs for the room). Back can't be switched off, so on a touch screen the page puts one step of its own into the tab's history
     at a touch in the room: Back once stays and says so, Back again leaves. Down at the words Back is Back.
     The room is in a frame of this same site and never goes anywhere itself, so only the page has steps in the history. */
  const touch = matchMedia("(any-pointer: coarse)").matches && window.top === window; let quiet = 0, played = -1e9;
  const wire = () => { const w = room.contentWindow; if (!w || !w.TV || w.TV.wired) return; w.TV.wired = true;
    w.addEventListener("pointerdown", () => (played = performance.now()), true);
    w.addEventListener("pointerup", () => { played = performance.now(); if (!touch || performance.now() < quiet || (history.state && history.state.morning)) return; try { history.pushState({ morning: 1 }, ""); } catch (e) {} }, true); };
  room.addEventListener("load", wire); wire();
  if (touch) addEventListener("popstate", (e) => { if (e.state && e.state.morning) return; if (!inView()) return history.back(); quiet = performance.now() + 4000; const w = room.contentWindow; if (w && w.TV && w.TV.say) w.TV.say("Go back once more to leave.", 4000); });
  /* the links stand right under the room: one that is hit in the middle of playing was not meant */
  document.querySelector(".strip").addEventListener("click", (e) => { if (touch && e.detail && performance.now() - played < 450) e.preventDefault(); }, true);
  /* a page made bigger down at the words can be moved and made small again from the room too */
  if (window.visualViewport) visualViewport.addEventListener("resize", () => { const w = room.contentWindow; if (w && w.TV) w.document.documentElement.classList.toggle("big", visualViewport.scale > 1.02); });
})();
