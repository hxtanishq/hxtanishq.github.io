// Project scenes: small drawings on a 560 x 350 canvas.
// The home page storyline loops one scene per project. A case study plays its scene in acts, one for each part of the story.
import { calm, cl, sm, INK, SKY, SUN, LN, BLUE, FONT, live, fitc } from './kit.js';

const rr = (g, x, y, a, b, r, f) => { g.fillStyle = f; g.beginPath(); g.roundRect(x, y, a, b, r); g.fill(); };
const tx = (g, s, x, y, f = '#fff', z = 18, al = 'center') => { g.fillStyle = f; g.font = `700 ${z}px ${FONT}`; g.textAlign = al; g.fillText(s, x, y); };
const page = (g, x, y, f, k = 'rgba(10,16,56,.5)') => { rr(g, x - 15, y - 19, 30, 38, 4, f); g.fillStyle = k; g.fillRect(x - 9, y - 10, 14, 3); g.fillRect(x - 9, y - 3, 18, 2); g.fillRect(x - 9, y + 3, 16, 2); };
const curve = (g, x0, y0, x1, y1) => { g.strokeStyle = LN; g.lineWidth = 4; g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo((x0 + x1) / 2, y0, (x0 + x1) / 2, y1, x1, y1); g.stroke(); };
const on = (x0, y0, x1, y1, k) => { const a = 1 - k, m = (x0 + x1) / 2; return [a * a * a * x0 + 3 * a * a * k * m + 3 * a * k * k * m + k * k * k * x1, a * a * a * y0 + 3 * a * a * k * y0 + 3 * a * k * k * y1 + k * k * k * y1]; };
const dot = (g, p, f) => { g.fillStyle = f; g.beginPath(); g.arc(p[0], p[1], 9, 0, 7); g.fill(); };
const line = (g, x0, y0, x1, y1, w = 4, c = LN, dash = []) => { g.strokeStyle = c; g.lineWidth = w; g.setLineDash(dash); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.setLineDash([]); };
const tick = (g, x, y, c = INK, z = 1) => { g.strokeStyle = c; g.lineWidth = 4 * z; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - 8 * z, y); g.lineTo(x - 2 * z, y + 6 * z); g.lineTo(x + 9 * z, y - 7 * z); g.stroke(); g.lineCap = 'butt'; g.lineJoin = 'miter'; };
const runlist = (g, t) => {
  g.save(); g.beginPath(); g.rect(20, 28, 304, 296); g.clip();
  const off = (t * 0.6) % 1;
  for (let i = 0; i < 7; i++) {
    const y = 324 - (i + off) * 54;
    rr(g, 28, y, 284, 44, 12, '#fff');
    g.fillStyle = BLUE; g.beginPath(); g.arc(54, y + 22, 12, 0, 7); g.fill(); tick(g, 54, y + 22, '#fff', 0.6);
    tx(g, 'Success', 78, y + 28, INK, 17, 'left'); g.fillStyle = 'rgba(10,16,56,.3)'; g.fillRect(222, y + 19, 70, 6);
  }
  g.restore();
};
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
  reader: (g, t) => {
    // Loose numbers go in. The reader puts each one back in its place in the table.
    line(g, -10, 176, 214, 176);
    for (let k = 0; k < 6; k++) {
      const x = ((t * 0.14 + k / 6) % 1) * 240 - 20;
      g.globalAlpha = cl((206 - x) / 26); rr(g, x - 17, 162, 34, 28, 6, '#fff'); g.fillStyle = 'rgba(10,16,56,.55)'; g.fillRect(x - 9, 174, 18, 4);
    }
    g.globalAlpha = 1;
    rr(g, 196, 132, 124, 88, 16, SUN); tx(g, 'One reader', 258, 182, INK);
    rr(g, 352, 70, 176, 212, 14, '#fff'); rr(g, 352, 70, 176, 34, [14, 14, 0, 0], SKY); tx(g, 'Table', 440, 93, INK, 16);
    const n = ((t * 1.6) | 0) % 17;
    for (let i = 0; i < 12; i++) rr(g, 364 + (i % 3) * 52, 114 + ((i / 3) | 0) * 40, 46, 32, 5, i < n ? BLUE : '#e6ecff');
  },
  reports: (g, t) => {
    // Loose files go in on the left. One flow turns them into a finished set of reports.
    for (let k = 0; k < 8; k++) {
      const x = ((t * 0.16 + k / 8) % 1) * 250 - 20;
      g.globalAlpha = cl((224 - x) / 28); page(g, x, 100 + ((k * 5) % 7) * 26, k % 3 ? '#fff' : SKY);
    }
    g.globalAlpha = 1;
    rr(g, 208, 126, 132, 100, 16, SUN); tx(g, 'One flow', 274, 182, INK);
    const n = ((t * 0.9) | 0) % 9;
    for (let i = 0; i < 6; i++) {
      const x = 386 + (i % 3) * 54, y = 92 + ((i / 3) | 0) * 80, done = i < n;
      rr(g, x, y, 42, 56, 6, done ? '#fff' : '#2438d8');
      if (done) { g.fillStyle = 'rgba(10,16,56,.5)'; g.fillRect(x + 8, y + 10, 26, 3); g.fillRect(x + 8, y + 18, 20, 3); tick(g, x + 21, y + 39, BLUE, 0.7); }
    }
    tx(g, 'Finished reports', 461, 264, SKY, 17);
  },
  runs: (g, t) => {
    // A run history that is all ticks, next to the count of records those runs made.
    runlist(g, t);
    rr(g, 350, 52, 184, 104, 16, '#2438d8'); tx(g, 'Runs', 442, 88, SKY, 17); tx(g, '1,328', 442, 132, '#fff', 32);
    rr(g, 350, 180, 184, 118, 16, SUN); tx(g, 'Records created', 442, 216, INK, 17); tx(g, '0', 442, 272, INK, 44);
  },
  move: (g, t) => {
    // Workflows cross from the old login to the company's account, one at a time.
    const st = t * 0.8 + 5, moved = Math.min(12, (st | 0) % 15), f = sm(st % 1);
    tx(g, "Former developer's login", 122, 42, SKY, 15); tx(g, "Company's own account", 438, 42, SUN, 15);
    rr(g, 24, 56, 196, 238, 18, '#2438d8'); rr(g, 340, 56, 196, 238, 18, '#2438d8');
    const at = (i, x0) => [x0 + (i % 3) * 56 + 22, 76 + ((i / 3) | 0) * 54 + 20];
    const chip = (c, done) => { rr(g, c[0] - 22, c[1] - 20, 44, 40, 8, '#fff'); if (done) tick(g, c[0], c[1], BLUE, 0.7); else { g.fillStyle = 'rgba(10,16,56,.5)'; g.fillRect(c[0] - 12, c[1] - 6, 24, 4); g.fillRect(c[0] - 12, c[1] + 3, 16, 4); } };
    for (let i = 0; i < 12; i++) {
      const a = at(i, 44), b = at(i, 360);
      if (i < moved) chip(b, true); else if (i > moved) chip(a, false); else chip(on(a[0], a[1], b[0], b[1], f), f > 0.92);
    }
    tx(g, 'One workflow at a time', 280, 328, '#fff', 17);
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

// Parts shared by the acts below.
// A cost meter: a dashed line for the price the client named, and a bar that rises to k of its height.
const meter = (g, k) => {
  const base = 296, h = 212 * k, at = 170;
  if (h > 1) { rr(g, 472, base - h, 62, h, 8, '#fff'); if (base - h < at) rr(g, 472, base - h, 62, at - (base - h), [8, 8, 0, 0], SUN); }
  line(g, 372, at, 548, at, 3, '#fff', [8, 7]);
  tx(g, 'Their price', 372, at - 12, '#fff', 17, 'left'); tx(g, 'Cost', 503, 326, SKY, 17);
};
// An empty browser window, x pixels from the left.
const win = (g, x) => {
  rr(g, x, 34, 340, 286, 16, '#fff'); rr(g, x, 34, 340, 34, [16, 16, 0, 0], SKY);
  g.fillStyle = INK; [0, 1, 2].forEach((i) => { g.beginPath(); g.arc(x + 20 + i * 16, 51, 4.5, 0, 7); g.fill(); });
};
const slot = (g, x, y, a) => { g.globalAlpha = a; g.strokeStyle = BLUE; g.lineWidth = 3; g.setLineDash([9, 7]); g.beginPath(); g.roundRect(x, y, 304, 60, 12); g.stroke(); g.setLineDash([]); };

// Each case study's scene in acts, in the order of its headings. An act gets the looping clock t
// and the seconds s since it came on, so it can make an entrance. The last act stays for any later heading.
const acts = {
  docs: [
    // The problem: documents keep arriving, and the client has named a price for each one.
    (g, t, s) => {
      for (let k = 0; k < 24; k++) {
        const a = sm(s * 1.6 - k * 0.09);
        if (a) { g.globalAlpha = a; page(g, 58 + (k % 6) * 44 - (1 - a) * 60, 86 + ((k / 6) | 0) * 58, k % 5 === 3 ? SKY : '#fff'); }
      }
      g.globalAlpha = 1;
      const b = Math.sin(t * 2.2) * 3;
      rr(g, 356, 126 + b, 172, 98, 16, SUN); tx(g, 'Their price', 442, 168 + b, INK, 20); tx(g, 'per document', 442, 196 + b, INK, 20);
    },
    // What was wrong: one route for every page, and the bill climbs past the price.
    (g, t, s) => {
      line(g, -10, 216, 318, 216);
      for (let k = 0; k < 6; k++) { const x = ((t * 0.13 + k / 6) % 1) * 366 - 30; g.globalAlpha = cl((336 - x) / 30); page(g, x, 216, x > 182 ? SKY : '#fff'); }
      g.globalAlpha = 1;
      rr(g, 108, 180, 150, 72, 14, SKY); tx(g, 'Paid reading', 183, 223, INK);
      meter(g, sm(s / 1.6));
    },
    // What we did: sort first, then three routes.
    (g, t) => scenes.docs(g, t),
    // The result.
    (g, t, s) => {
      tx(g, 'About', 280, 70, SKY, 20); tx(g, Math.round(500000 * sm(s / 1.8)).toLocaleString('en-US'), 280, 146, '#fff', 76); tx(g, 'documents', 280, 184, SKY, 22);
      rr(g, 130, 208, 300, 56, 28, SUN); tx(g, '$0.015 to $0.15 a page', 280, 244, INK, 22);
      line(g, -10, 314, 570, 314, 3);
      for (let k = 0; k < 9; k++) page(g, ((t * 0.1 + k / 9) % 1) * 620 - 30, 314, k % 4 === 1 ? SKY : k % 4 === 3 ? SUN : '#fff');
    },
  ],
  print: [
    // The problem: after the order arrives, every step is one more thing to do by hand.
    (g, t, s) => {
      rr(g, 30, 136, 130, 80, 14, SUN); tx(g, 'New order', 95, 182, INK); tx(g, 'By hand', 95, 250, SKY, 18);
      const now = ((t * 0.5) | 0) % 6;
      ['Invoice', 'Job ticket', 'Assign a vendor', 'Track shipping', 'Chase the vendor'].forEach((n, i) => {
        const y = 34 + i * 60, hot = i === now;
        g.globalAlpha = sm(s * 2 - i * 0.25);
        rr(g, 214, y, 316, 46, 12, hot ? '#fff' : '#2438d8'); tx(g, n, 270, y + 29, hot ? INK : '#fff', 18, 'left');
        if (i < now) { g.fillStyle = '#fff'; g.beginPath(); g.arc(241, y + 23, 11, 0, 7); g.fill(); tick(g, 241, y + 23, INK, 0.62); }
        else { g.strokeStyle = hot ? INK : '#fff'; g.lineWidth = 3; g.beginPath(); g.arc(241, y + 23, 10, 0, 7); g.stroke(); }
      });
      g.globalAlpha = 1;
    },
    // What we did: one order fans out on its own.
    (g, t) => scenes.print(g, t),
    // The result: the order rides the line, and each station is done as it passes.
    (g, t, s) => {
      const X = [150, 262, 374, 486], x = 56 + cl((s > 90 ? 0.95 : (t * 0.18) % 1) * 1.2) * 452;
      line(g, 40, 190, 530, 190);
      ['Invoice', 'Job ticket', 'Vendor', 'Shipping'].forEach((n, i) => {
        const ok = x >= X[i];
        g.fillStyle = ok ? '#fff' : '#2438d8'; g.beginPath(); g.arc(X[i], 190, 22, 0, 7); g.fill();
        if (ok) tick(g, X[i], 190);
        tx(g, n, X[i], 248, ok ? '#fff' : SKY, 17);
      });
      line(g, x, 142, x, 166, 3, SUN); rr(g, x - 44, 96, 88, 46, 12, SUN); tx(g, 'Order', x, 126, INK, 18);
    },
  ],
  site: [
    // The problem: an empty site and the three things it has to do.
    (g, t, s) => {
      win(g, 110);
      ['Explain the practice', 'Take inquiries', 'Book a consultation'].forEach((n, i) => {
        const y = 84 + i * 76, a = sm(s * 2 - i * 0.3) * (0.6 + 0.4 * Math.abs(Math.sin(t * 1.4 - i * 0.9)));
        slot(g, 128, y, a); tx(g, n, 280, y + 37, INK, 18);
      });
      g.globalAlpha = 1;
    },
    // What I did: the three parts get built, then hosting, DNS and email around them.
    (g, t, s) => {
      win(g, 28);
      ['Three practice areas', '12-field intake form', 'Setmore booking'].forEach((n, i) => {
        const y = 84 + i * 76, k = sm(s * 1.5 - i * 0.6);
        slot(g, 46, y, 1 - k); g.globalAlpha = k; rr(g, 46, y, 304, 60, 12, BLUE); tx(g, n, 64, y + 37, '#fff', 18, 'left'); tick(g, 322, y + 30, '#fff', 0.8);
        g.globalAlpha = 1 - k; tx(g, n, 64, y + 37, INK, 18, 'left'); g.globalAlpha = 1;
      });
      ['Hosting', 'DNS', 'Email'].forEach((n, i) => {
        const y = 104 + i * 64, ok = s > 2 + i * 0.5;
        rr(g, 400, y, 132, 46, 23, ok ? SUN : '#2438d8'); tx(g, n, 446, y + 29, ok ? INK : '#fff', 17, 'left');
        if (ok) tick(g, 424, y + 23, INK, 0.7); else { g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.arc(424, y + 23, 9, 0, 7); g.stroke(); }
      });
    },
    // When the fake inquiries came: people get through, bots are turned back.
    (g, t) => scenes.site(g, t),
    // The result: inquiries arrive and consultations get booked.
    (g, t, s) => {
      const head = (x, n) => { rr(g, x, 34, 230, 214, 16, '#fff'); rr(g, x, 34, 230, 36, [16, 16, 0, 0], SKY); tx(g, n, x + 115, 59, INK, 17); };
      head(36, 'Inquiries');
      const n = s > 90 ? 4 : ((t * 0.7) | 0) % 6;
      for (let i = 0; i < 4; i++) {
        const y = 84 + i * 38, on = i < n;
        rr(g, 50, y, 202, 28, 8, on ? SKY : '#eef2ff');
        if (on) { g.fillStyle = BLUE; g.beginPath(); g.arc(66, y + 14, 6, 0, 7); g.fill(); g.fillStyle = 'rgba(10,16,56,.55)'; g.fillRect(82, y + 9, 96, 3); g.fillRect(82, y + 16, 140, 3); }
      }
      head(294, 'Bookings');
      const m = s > 90 ? 9 : ((t * 0.55) | 0) % 14;
      for (let i = 0; i < 12; i++) rr(g, 312 + (i % 4) * 50, 86 + ((i / 4) | 0) * 50, 40, 38, 6, i < m ? BLUE : SKY);
      rr(g, 140, 272, 280, 50, 25, SUN); tx(g, 'Live since October 2026', 280, 304, INK, 20);
    },
  ],
  reader: [
    // The problem: the answer was wrong, and it looked like the model's fault.
    (g, t, s) => {
      rr(g, 34, 96, 112, 156, 10, '#fff'); g.fillStyle = 'rgba(10,16,56,.5)';
      for (let m = 0; m < 6; m++) g.fillRect(48, 114 + m * 22, 56 + ((m * 13) % 30), 5);
      line(g, 146, 174, 208, 174); rr(g, 208, 134, 124, 80, 16, SKY); tx(g, 'AI model', 270, 181, INK); line(g, 332, 174, 390, 174);
      const a = sm(s * 1.4 - 0.5), b = s < 3 ? Math.sin(t * 9) * 3 * a : 0;
      g.globalAlpha = a; rr(g, 390 + b, 122, 142, 104, 18, '#fff'); tx(g, 'Answer', 461 + b, 160, INK, 19);
      rr(g, 441 + b, 174, 40, 36, 18, SUN); g.strokeStyle = INK; g.lineWidth = 4; g.lineCap = 'round';
      g.beginPath(); g.moveTo(453 + b, 184); g.lineTo(469 + b, 200); g.moveTo(469 + b, 184); g.lineTo(453 + b, 200); g.stroke(); g.lineCap = 'butt';
      tx(g, 'Wrong figure', 461, 262, SUN, 18); g.globalAlpha = 1;
    },
    // What was wrong: the table reached the model as one flat run of numbers.
    (g, t, s) => {
      rr(g, 40, 44, 176, 152, 14, '#fff'); rr(g, 40, 44, 176, 34, [14, 14, 0, 0], SKY); tx(g, 'Table', 128, 67, INK, 16);
      tx(g, 'Which rate goes', 392, 106, '#fff', 20); tx(g, 'with which threshold?', 392, 136, '#fff', 20);
      tx(g, 'What the model got', 40, 250, SUN, 18, 'left');
      for (let i = 0; i < 9; i++) {
        const gx = 52 + (i % 3) * 52, gy = 88 + ((i / 3) | 0) * 34, k = sm(s * 0.9 - 0.5 - i * 0.1);
        rr(g, gx, gy, 46, 26, 5, '#e6ecff'); rr(g, gx + (40 + i * 54 - gx) * k, gy + (268 - gy) * k, 46, 26, 5, BLUE);
      }
    },
    // What I did: one reader rebuilds the table, and most pages skip paid reading.
    (g, t) => { scenes.reader(g, t); rr(g, 22, 292, 300, 40, 20, '#fff'); tx(g, '9 in 10 pages skip paid reading', 172, 318, INK, 17); },
    // The result: the same document, read again.
    (g, t, s) => {
      const k = sm(s / 1.6);
      tx(g, 'Text read from the same document', 280, 66, SKY, 19);
      tx(g, 'Before', 56, 126, '#fff', 18, 'left'); rr(g, 146, 104, 190, 32, 8, '#fff');
      tx(g, 'After', 56, 186, '#fff', 18, 'left'); rr(g, 146, 164, 190 + 152 * k, 32, 8, SUN);
      rr(g, 140, 234, 280, 58, 29, '#fff'); tx(g, 'About 80% more text', 280, 271, INK, 22);
    },
  ],
  reports: [
    // The problem: a pile of files after every analysis, and reports built from them by hand.
    (g, t, s) => {
      for (let k = 0; k < 36; k++) {
        const a = sm(s * 1.8 - k * 0.05);
        if (!a) continue;
        g.save(); g.globalAlpha = a; g.translate(44 + ((k * 73) % 300), 60 + ((k * 131) % 230)); g.rotate((((k * 37) % 9) - 4) * 0.07 + Math.sin(t * 1.2 + k) * 0.03);
        page(g, 0, 0, k % 4 === 1 ? SKY : k % 7 === 3 ? SUN : '#fff'); g.restore();
      }
      rr(g, 372, 100, 164, 62, 14, '#fff'); tx(g, 'About 150 files', 454, 138, INK, 19);
      rr(g, 372, 180, 164, 62, 14, SUN); tx(g, 'Hours by hand', 454, 218, INK, 19);
    },
    // What was wrong: many layouts, with duplicates and broken files among them.
    (g, t, s) => {
      for (let i = 0; i < 9; i++) {
        const x = 64 + (i % 3) * 96, y = 62 + ((i / 3) | 0) * 92, a = sm(s * 2 - i * 0.12);
        g.globalAlpha = a;
        if (i === 2 || i === 6) rr(g, x + 9, y - 9, 64, 72, 8, SKY);
        rr(g, x, y, 64, 72, 8, '#fff'); g.fillStyle = 'rgba(10,16,56,.55)';
        for (let m = 0; m < 4; m++) {
          const w = 14 + ((i * 7 + m * 11) % 30), yy = y + 12 + m * 14, kind = (i + m) % 3;
          if (kind === 0) g.fillRect(x + 10, yy, w, 4); else if (kind === 1) { g.fillRect(x + 10, yy, 18, 4); g.fillRect(x + 34, yy, 18, 4); } else g.fillRect(x + 10 + m * 4, yy, w, 4);
        }
        if (i === 4) { g.globalAlpha = a * (0.65 + 0.35 * Math.abs(Math.sin(t * 3))); rr(g, x + 42, y - 14, 34, 34, 17, SUN); tx(g, '!', x + 59, y + 12, INK, 24); }
      }
      g.globalAlpha = 1;
      tx(g, 'Many layouts', 452, 140, '#fff', 26); tx(g, 'duplicates', 452, 180, SKY, 19); tx(g, 'broken files', 452, 210, SUN, 19);
    },
    // What I built: one flow from loose files to finished reports.
    (g, t) => scenes.reports(g, t),
    // The result: the full set, in about three minutes.
    (g, t, s) => {
      for (let i = 0; i < 6; i++) {
        const x = 62 + i * 76, k = sm(s * 2.2 - i * 0.28), y = 62 + (1 - k) * 30;
        g.globalAlpha = k; rr(g, x, y, 58, 78, 8, i ? '#fff' : SUN);
        g.fillStyle = 'rgba(10,16,56,.5)'; g.fillRect(x + 10, y + 14, 38, 4); g.fillRect(x + 10, y + 26, 28, 4); g.fillRect(x + 10, y + 38, 34, 4);
        tick(g, x + 29, y + 60, BLUE, 0.8);
      }
      g.globalAlpha = 1;
      tx(g, 'The full set of reports', 280, 188, SKY, 21);
      rr(g, 150, 216, 260, 60, 30, SUN); tx(g, 'About 3 minutes', 280, 254, INK, 24);
    },
  ],
  runs: [
    // The problem: every run reports success, and the records never appear.
    (g, t, s) => {
      runlist(g, t);
      rr(g, 350, 52, 184, 104, 16, '#2438d8'); tx(g, 'Runs', 442, 88, SKY, 17); tx(g, Math.round(1328 * sm(s / 2.2)).toLocaleString('en-US'), 442, 132, '#fff', 32);
      rr(g, 350, 180, 184, 118, 16, SUN); tx(g, 'Records created', 442, 216, INK, 17); tx(g, '0', 442, 272, INK, 44);
    },
    // What was wrong: a filter that can never be true. Runs stop there and still report success.
    (g, t, s) => {
      rr(g, 22, 118, 130, 70, 14, SUN); tx(g, 'New', 87, 148, INK, 17); tx(g, 'agreement', 87, 170, INK, 17);
      line(g, 152, 153, 216, 153); rr(g, 216, 108, 124, 90, 14, '#fff'); tx(g, 'Filter', 278, 146, INK, 19); tx(g, 'never true', 278, 172, BLUE, 15);
      line(g, 340, 153, 398, 153, 3, LN, [6, 7]);
      g.strokeStyle = SKY; g.lineWidth = 2.5; g.setLineDash([7, 6]);
      [72, 164].forEach((y) => { g.beginPath(); g.roundRect(398, y, 138, 62, 12); g.stroke(); });
      g.setLineDash([]); tx(g, 'Property', 467, 109, SKY, 17); tx(g, 'Owner', 467, 201, SKY, 17); tx(g, 'Never ran', 467, 258, SUN, 17);
      for (let k = 0; k < 3; k++) { const u = (t * 0.4 + k / 3) % 1; g.globalAlpha = cl(u * 6) * cl((1 - u) * 5); dot(g, [152 + u * 60, 153], INK); }
      g.globalAlpha = sm(s * 1.2 - 0.6); line(g, 278, 198, 278, 250);
      rr(g, 180, 250, 196, 50, 25, '#fff'); g.fillStyle = BLUE; g.beginPath(); g.arc(210, 275, 13, 0, 7); g.fill(); tick(g, 210, 275, '#fff', 0.62);
      tx(g, 'Reports success', 232, 281, INK, 16, 'left'); g.globalAlpha = 1;
    },
    // What I did: property first, then owner, IDs saved, and a named error if a step cannot finish.
    (g, t, s) => {
      const p = s > 90 ? 4 : ((t * 0.2) % 1) * 5.2, X = [22, 157, 292, 427];
      ['Agreement', '1 Property', '2 Owner', 'IDs saved'].forEach((n, i) => {
        const lit = i === 0 || p >= i;
        if (i) line(g, X[i] - 23, 126, X[i], 126);
        rr(g, X[i], 92, 112, 68, 14, i === 0 ? SUN : lit ? '#fff' : '#2438d8'); tx(g, n, X[i] + 56, 132, i === 0 || lit ? INK : '#fff', 16);
        if (i && p > i - 1 && p < i) dot(g, [X[i] - 23 + (p - i + 1) * 23, 126], SUN);
      });
      line(g, 213, 160, 213, 222, 3, LN, [6, 7]);
      rr(g, 58, 222, 310, 54, 27, '#2438d8'); tx(g, 'Nothing created? It says so.', 213, 255, '#fff', 17);
    },
    // The result: both paths tested, and live.
    (g, t, s) => {
      tx(g, 'Both test paths passed', 280, 62, SKY, 20);
      ['New owner', 'Existing owner'].forEach((n, i) => {
        const y = 86 + i * 66; g.globalAlpha = sm(s * 1.6 - i * 0.6);
        rr(g, 110, y, 340, 52, 14, '#fff'); g.fillStyle = BLUE; g.beginPath(); g.arc(142, y + 26, 14, 0, 7); g.fill(); tick(g, 142, y + 26, '#fff', 0.7);
        tx(g, n, 172, y + 33, INK, 18, 'left');
      });
      g.globalAlpha = sm(s * 1.6 - 1.4); rr(g, 130, 240, 300, 58, 29, SUN); tx(g, 'Live since November 2026', 280, 276, INK, 19); g.globalAlpha = 1;
    },
  ],
  move: [
    // The problem: the allowance is used up, the platform is paused, and the business waits.
    (g, t, s) => {
      const k = sm(s / 1.6), off = sm(s * 1.2 - 2);
      rr(g, 50, 56, 460, 104, 18, '#fff'); tx(g, 'Monthly allowance', 76, 92, INK, 17, 'left');
      rr(g, 76, 110, 300, 20, 10, '#e6ecff'); rr(g, 76, 110, Math.max(20, 300 * k), 20, 10, BLUE);
      g.globalAlpha = off; rr(g, 398, 98, 92, 44, 22, SUN); tx(g, 'Paused', 444, 126, INK, 17);
      ['Leasing', 'Renewals', 'Move-ins', 'Move-outs'].forEach((n, i) => { g.globalAlpha = 1 - off * 0.55; rr(g, 50 + i * 117, 192, 109, 54, 12, '#2438d8'); tx(g, n, 104 + i * 117, 225, '#fff', 16); });
      g.globalAlpha = off; tx(g, 'All of it waiting', 280, 296, SUN, 19); g.globalAlpha = 1;
    },
    // What was wrong: one workflow burning operations, and every workflow hanging on one personal login.
    (g, t, s) => {
      const a = t * 2.4;
      g.fillStyle = '#fff'; g.beginPath(); g.arc(124, 142, 52, 0, 7); g.fill();
      line(g, 124, 142, 124 + Math.sin(a) * 36, 142 - Math.cos(a) * 36, 5, INK); line(g, 124, 142, 124 + Math.sin(a / 12) * 24, 142 - Math.cos(a / 12) * 24, 5, BLUE);
      tx(g, 'Checks every 15 minutes', 124, 228, '#fff', 15); tx(g, '670 operations a day', 124, 254, SUN, 17);
      rr(g, 322, 44, 212, 54, 14, SUN); tx(g, 'One personal login', 428, 77, INK, 17);
      for (let i = 0; i < 8; i++) {
        const x = 330 + (i % 4) * 52, y = 150 + ((i / 4) | 0) * 56; g.globalAlpha = sm(s * 2 - i * 0.14);
        line(g, 428, 98, x + 21, y, 2, LN); rr(g, x, y, 42, 40, 8, '#fff'); g.fillStyle = 'rgba(10,16,56,.5)'; g.fillRect(x + 9, y + 13, 24, 4); g.fillRect(x + 9, y + 22, 16, 4);
      }
      g.globalAlpha = 1; tx(g, 'Every workflow hangs on it', 428, 296, SKY, 16);
    },
    // What I did: move them across one at a time.
    (g, t) => scenes.move(g, t),
    // The result: on the company's own account, checked.
    (g, t, s) => {
      [['40', 'workflows on the', 'company account'], ['37 of 37', 'new triggers', 'verified'], ['670 to 1', 'operations a day', 'on one workflow']].forEach(([n, a, b], i) => {
        const x = 22 + i * 176; g.globalAlpha = sm(s * 1.8 - i * 0.5);
        rr(g, x, 70, 164, 148, 16, i ? '#fff' : SUN); tx(g, n, x + 82, 128, INK, 28); tx(g, a, x + 82, 164, INK, 14); tx(g, b, x + 82, 184, INK, 14);
      });
      g.globalAlpha = sm(s * 1.8 - 1.6); tx(g, 'Each one moved after a real run', 280, 276, SKY, 18); g.globalAlpha = 1;
    },
  ],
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

// Play a scene in acts on a canvas. Returns a handle: go(i) moves to act i with a short fade.
export const stage = (cv, name) => {
  const list = acts[name] || (scenes[name] ? [scenes[name]] : []), g = cv.getContext('2d');
  let cur = 0, want = 0, t = 1.4, lt = 0, t0 = performance.now(), timer = 0;
  const draw = (n) => {
    t += Math.min(0.05, (n - lt) / 1000); lt = n;
    fitc(cv, 2, 0.625);
    const z = cv.width / 560;
    g.setTransform(z, 0, 0, z, 0, 0); g.clearRect(0, 0, 560, 352);
    list[cur](g, t, calm ? 99 : (performance.now() - t0) / 1000);
  };
  if (list.length) live(cv, draw);
  return {
    count: list.length,
    go(i) {
      i = Math.max(0, Math.min(i, list.length - 1));
      if (i === want) return;
      want = i;
      if (calm) { cur = i; draw(0); return; }
      cv.style.opacity = 0; clearTimeout(timer);
      timer = setTimeout(() => { cur = want; t0 = performance.now(); cv.style.opacity = 1; }, 170);
    },
  };
};
