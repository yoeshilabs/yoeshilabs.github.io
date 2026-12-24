# Skating: joining it to the Globe's ponds (NOT PUBLIC)

Character Artist to the Venue Builder, 2026-12-22, ticket 86. One page: the files, what the room calls, the edge of the ice, what other people see. The ice, its feel, its play and the view are yours; this is only the figure.

## The files (branch `skating`, cut from `26ba96d`)

| File | What it is | Yours to change? |
|---|---|---|
| `room/avatars/skate.js` | The movement: stand, push, glide, curve, stop, spin. All its numbers are at the top: `ICE`, `EYES`, `STROKE`, `SPIN`. | The numbers, by hand, yes. |
| `room/avatars/skates.js` | A steel blade under each foot, all figures in one draw call. | No need. |
| `room/avatars/anim.wheel.js` | The figure's animator takes `ice` and `iceKey`, and the action `"spin"`. | Join as it is. |
| `room/avatars/avatar.wheel.js` | The crowd passes `ice` on, draws the blades, and offers `onSkate`. | Join as it is. |
| `skatetry.js`, `skateshow.js`, `skate.html` | A stand-in pool and the preview page. Not for the Globe's page. | Leave out of the page. |
| `room/avatars/skatecheck.mjs` | The check, in Node. | Run it after joining. |

Only the wheel's copies of the figures' files skate. In the plain copies (`anim.js`, `avatar.js`) nothing is changed: a figure there would walk on the ice. Say the word and I carry it over.

## What the room calls

1. **Say who is on the ice.** For every figure, as you already set its place: `av.set({ x, y, z, yaw, sp, ice: true })` while its place is on a pond's ice, `ice: false` otherwise. Nothing else starts or ends the skating.
2. **Give the visitor's own figure its keys:** `av.set({ iceKey: 1 })` pushing, `0` letting go, `-1` braking. Leave it out for everybody else: their push, glide and stop are read from how their speed changes, about a quarter of a second late.
3. **Move the figure by the shared numbers:** `import { ICE } from "./skate.js"`. Top 6 m/s, push 3, glide 2, brake 5 (never under 4.5, or other people's stops flicker between glide and stop), a curve pulls 5 at most, the fastest turn 2.2 radians a second. `skatetry.js` `makeSkater` is a small glide that keeps to them, if a pattern helps.
4. **Keep `y` at the ice's own height.** The skate lifts the figure onto its blades itself (45 mm for a leg of 0.9 m). Add nothing for the blade.
5. **Sounds:** `crowd.onSkate = ({ avatar, kind, side, strength, x, y, z }) => {}`. Kinds: `"on"`, `"off"`, `"push"`, `"set"` (a blade set down), `"stop"` (the snowplow begins), `"spin"`, `"spun"`. `crowd.onStep` says nothing on the ice. While the snowplow bites, `av.anim.st.skate.scrape` goes from 0 to 1.
6. **A spin, the one extra move:** `av.act("spin")` on the ice, then `av.act(null)`. Three whole turns in 2.9 seconds, the arms out, drawn in, and out again. It begins only standing or drifting slower than 1.6 m/s; faster, or off the ice, nothing happens. The figure turns about its own place: the room turns nothing and the figure's `yaw` stays as it is. Held, the action spins once.
7. **The view through one's own eyes** (yours): `av.anim.st.skate.view = { up, side, roll }`, already eased, in metres and radians, from `EYES`. For less motion: `up` only. During a spin `skate.turn` holds the radians turned; I would not turn the view with it.

## At the edge of the ice

- **Stepping on** (`ice` becomes true): the walk hands over in 0.4 seconds. The feet stop stepping, the knees soften, the figure rises onto its blades. One `"on"`.
- **Stepping off** (`ice` becomes false): back to the walk in 0.3 seconds, the blades gone with it. One `"off"`.
- **The stone edge itself is not ice.** Keep `ice` false on it: the figure steps up and down as it walks anywhere.
- **Speed at the edge is the room's to decide.** The figure has no run. Leaving the ice faster than about 2 m/s, its feet would slide for a moment. In the preview it glides in at under 1 m/s and steps off; a room that slows a skater near the edge, or holds it on the ice above walking speed, gives the same.
- **A jump of more than 0.8 m in one frame** (a door, a seat, a fresh arrival) starts the skate afresh, standing.
- **Seated** figures never skate, whatever `ice` says.

## What other people see

- **The same skating**, worked out on their own page from the figure's place, turn and speed. Nothing new has to travel if every page tells `ice` from the place and the pond's shape.
- **Blades** under every figure on the ice, near and at the middle distance. A far figure is a flat picture and has none (a runner is 4 mm thick).
- **The spin** travels as an action's name. If the relay lists the names it lets through, `"spin"` must be on it. A page that does not know the name leaves the figure standing.
- **No small gestures while gliding**: nobody admires a hand or rests on one leg at speed. They come back when the figure stands.

## Not there yet

- A visitor's own GLB or VRM is handed the same movement through its own fitting, but no blades are drawn under it, so it would stand 45 mm over the ice. I have not seen one on the ice yet: treat it as untried.
- The plain copies of the figures' files.
- The hands in the first person view are a study (`skate.hands`); nothing sets it.

## After joining

```
node --import ./tools/lib/wheelmap.mjs room/avatars/skatecheck.mjs
node --import ./tools/lib/wheelmap.mjs room/avatars/skatecheck.mjs --keys
```

Both must end in "skate check passes": blades within 2 mm of the ice, no joint jumping, left and right even, one sound for each push and stop, the spin whole. Forty skaters cost 0.3 ms a frame, a little less than forty walkers. Then your own `motioncheck.wheel.mjs`, `clapcheck.mjs` and `check.mjs` as always.

To see it alone: `room/avatars/skate.html` (add `?spin=1` for the spin, `?keys=1` for the visitor's own figure, `?view=eyes` for the study of the view).
