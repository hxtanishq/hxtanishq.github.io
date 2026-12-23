// Small helpers shared by the home page and the case study scenes.
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const sm = (v) => { v = cl(v); return v * v * (3 - 2 * v); };
export const DPR = (m) => Math.min(devicePixelRatio || 1, m);
export const INK = '#0a1038', SKY = '#c9d8ff', SUN = '#ffe15a', LN = '#4a63ff', BLUE = '#1b36f5';
export const FONT = '"Special Gothic Variable", Arial';

// Run fn every frame while el is on screen. With reduced motion, draw one still frame.
export const live = (el, fn) => {
  let on = false, id = 0;
  const frame = (t) => { if (!on) { id = 0; return; } fn(t); id = requestAnimationFrame(frame); };
  new IntersectionObserver(([e]) => {
    on = e.isIntersecting;
    if (calm) { if (on) fn(0); } else if (on && !id) id = requestAnimationFrame(frame);
  }).observe(el);
};
// Size a canvas to its box, capped at m device pixels per CSS pixel.
export const fitc = (cv, m, ratio) => {
  const d = DPR(m), w = cv.clientWidth, h = ratio ? w * ratio : cv.clientHeight, W = Math.round(w * d), H = Math.round(h * d);
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  return [w, h, d];
};
