/* The room lives in a frame, so its keys only reach it when it is in focus. While the room is in view, the same keys work from the page around it too. */
"use strict";
(() => {
  const room = document.getElementById("room"), fill = document.getElementById("fill"), KEYS = ["1", "2", " ", "r", "p", "m"];
  addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || !KEYS.includes(e.key.toLowerCase())) return;
    const at = document.activeElement; if (e.key === " " && at && /^(A|BUTTON)$/.test(at.tagName)) return;   /* (a button keeps its own space bar) */
    const r = room.getBoundingClientRect(); if (r.bottom < innerHeight * 0.4) return;   /* (scrolled down to the words: the page keeps its keys) */
    const w = room.contentWindow; if (!w || !w.TV) return; e.preventDefault(); w.dispatchEvent(new w.KeyboardEvent("keydown", { key: e.key, bubbles: true, cancelable: true })); });
  const box = room.parentElement; if (!document.fullscreenEnabled || !box.requestFullscreen) fill.remove(); else fill.onclick = () => box.requestFullscreen().then(() => room.focus()).catch(() => {});
})();
