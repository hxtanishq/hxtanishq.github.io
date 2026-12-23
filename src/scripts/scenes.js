// Project scenes: small looping drawings on a 560 x 350 canvas.
// Used by the work reel on the home page and at the top of each case study.
import { cl, sm, INK, SKY, SUN, LN, BLUE, FONT, live, fitc } from './kit.js';

const rr = (g, x, y, a, b, r, f) => { g.fillStyle = f; g.beginPath(); g.roundRect(x, y, a, b, r); g.fill(); };
const tx = (g, s, x, y, f = '#fff', z = 18, al = 'center') => { g.fillStyle = f; g.font = `700 ${z}px ${FONT}`; g.textAlign = al; g.fillText(s, x, y); };
const page = (g, x, y, f, k = 'rgba(10,16,56,.5)') => { rr(g, x - 15, y - 19, 30, 38, 4, f); g.fillStyle = k; g.fillRect(x - 9, y - 10, 14, 3); g.fillRect(x - 9, y - 3, 18, 2); g.fillRect(x - 9, y + 3, 16, 2); };
const curve = (g, x0, y0, x1, y1) => { g.strokeStyle = LN; g.lineWidth = 4; g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo((x0 + x1) / 2, y0, (x0 + x1) / 2, y1, x1, y1); g.stroke(); };
const on = (x0, y0, x1, y1, k) => { const a = 1 - k, m = (x0 + x1) / 2; return [a * a * a * x0 + 3 * a * a * k * m + 3 * a * k * k * m + k * k * k * x1, a * a * a * y0 + 3 * a * a * k * y0 + 3 * a * k * k * y1 + k * k * k * y1]; };
const dot = (g, p, f) => { g.fillStyle = f; g.beginPath(); g.arc(p[0], p[1], 9, 0, 7); g.fill(); };
const scenes = {
  docs: (g, t) => {
    const Y = [80, 176, 272], C = ['#fff', SKY, SUN];
    ['Free tools', 'Paid reading', 'A person'].forEach((n, i) => {
      curve(g, 170, 176, 310, Y[i]); g.beginPath(); g.moveTo(310, Y[i]); g.lineTo(570, Y[i]); g.moveTo(-10, 176); g.lineTo(170, 176); g.stroke();
      tx(g, n, 540, Y[i] - 28, C[i], 18, 'right');
    });
    for (let k = 0; k < 11; k++) {
      const u = (t * 0.11 + k / 11) % 1, n = (k * 7) % 11, i = n < 7 ? 0 : n < 10 ? 1 : 2, x = u * 600 - 20;
      page(g, x, x > 170 ? 176 + (Y[i] - 176) * sm((x - 170) / 140) : 176, x > 215 ? C[i] : '#fff');
    }
    rr(g, 176, 140, 56, 72, 12, '#fff'); tx(g, 'Sort', 204, 182, INK);
  },
  print: (g, t) => {
    const p = (t * 0.32) % 1;
    [['Invoice', 90], ['Job ticket', 176], ['Vendor', 262]].forEach(([s, y], i) => {
      curve(g, 166, 176, 352, y);
      const k = cl(p * 2.4 - i * 0.35), ok = k >= 1;
      rr(g, 352, y - 30, 170, 60, 14, ok ? '#fff' : '#2438d8'); tx(g, s, 437, y + 6, ok ? INK : '#fff');
      if (k > 0 && k < 1) dot(g, on(166, 176, 352, y, k), SUN);
    });
    rr(g, 36, 136, 130, 80, 14, SUN); tx(g, 'New order', 101, 182, INK);
  },
  site: (g, t) => {
    // Inquiries arrive from the left. The filter lets people through to the calendar and turns bots back.
    const px = 292;
    for (let k = 0; k < 7; k++) {
      const u = (t * 0.17 + k / 7) % 1, fake = k === 1 || k === 2 || k === 4 || k === 6, y = 70 + ((k * 3) % 5) * 52;
      let x = u * 640 - 40;
      if (fake) { if (x > px - 24) x = px - 24 - (x - (px - 24)) * 0.9; g.globalAlpha = cl(1.5 - Math.max(0, u - 0.5) * 4); }
      page(g, x, y, fake ? INK : '#fff', fake ? '#8fa0ff' : undefined);
    if (fake) { g.strokeStyle = '#8fa0ff'; g.lineWidth = 1.5; g.beginPath(); g.roundRect(x - 15, y - 19, 30, 38, 4); g.stroke(); }
    g.globalAlpha = 1;
    }
    rr(g, px - 7, 34, 14, 282, 7, SUN); rr(g, px - 62, 146, 124, 54, 14, SUN); tx(g, 'Real or bot?', px, 179, INK, 17);
    rr(g, 424, 92, 112, 130, 14, '#fff'); rr(g, 424, 92, 112, 30, 14, SKY); tx(g, 'Bookings', 480, 113, INK, 16);
    const n = ((t * 0.5) | 0) % 9;
    for (let i = 0; i < 9; i++) rr(g, 436 + (i % 3) * 31, 134 + ((i / 3) | 0) * 27, 24, 20, 4, i <= n ? BLUE : SKY);
  },
  chat: (g, t) => {
    const p = (t * 0.7) % 7;
    [['Is the steel one in stock?', 0], ['Yes, two left. Want photos?', 1], ['Please. Can you hold one?', 0], ['Held. Who should I call?', 1]].forEach(([s, me], i) => {
      const k = sm(p * 1.3 - i * 1.15);
      if (!k) return;
      g.globalAlpha = k;
      const W = me ? 266 : 252, x = me ? 560 - W - 34 : 34, y = 36 + i * 72 + (1 - k) * 24;
      rr(g, x, y, W, 54, 18, me ? SUN : '#fff'); tx(g, s, x + 18, y + 33, INK, 18, 'left');
      g.globalAlpha = 1;
    });
  },
  voice: (g, t) => {
    for (let i = 0; i < 41; i++) {
      const a = Math.abs(Math.sin(i * 0.42 + t * 2.6) * Math.sin(i * 0.17 - t * 1.3)) * Math.sin((i / 40) * 3.1416);
      rr(g, 40 + i * 12, 167 - a * 104, 7, 16 + a * 208, 4, i % 5 === 2 ? SUN : i % 2 ? SKY : '#fff');
    }
  },
  inbox: (g, t) => {
    const p = (t * 0.4) % 1;
    ['Comments', 'Messages', 'Mentions', 'Chats'].forEach((n, i) => {
      const y = 62 + i * 76;
      curve(g, 160, y, 330, 175); rr(g, 26, y - 25, 134, 50, 14, i % 2 ? SKY : '#fff'); tx(g, n, 93, y + 6, INK, 17);
      dot(g, on(160, y, 330, 175, (p + i * 0.24) % 1), SUN);
    });
    rr(g, 330, 64, 200, 222, 18, '#fff'); tx(g, 'One inbox', 430, 96, INK);
    const a = ((t * 0.8) | 0) % 4;
    for (let i = 0; i < 4; i++) rr(g, 346, 112 + i * 42, 168, 32, 9, i === a ? SUN : SKY);
  },
};

// Start a scene on a canvas. Returns a handle: set .to above 1 to speed the scene up.
export const play = (cv, name, t0 = 1.4) => {
  const scene = scenes[name], g = cv.getContext('2d'), ctl = { to: 1 };
  if (!scene) return ctl;
  let t = t0, sp = 1, lt = 0;
  live(cv, (n) => {
    sp += (ctl.to - sp) * 0.08; t += Math.min(0.05, (n - lt) / 1000) * sp; lt = n;
    fitc(cv, 2, 0.625);
    const z = cv.width / 560;
    g.setTransform(z, 0, 0, z, 0, 0); g.clearRect(0, 0, 560, 352); scene(g, t);
  });
  return ctl;
};
