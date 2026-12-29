/* ---------- animations ---------- */
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const anim = (el, frames, opts) =>
  calm.matches || !el ? null : el.animate(frames, opts);
let point = { x: innerWidth / 2, y: innerHeight / 2 },
  shownTotal = 0;
