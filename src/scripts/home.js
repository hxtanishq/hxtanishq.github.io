// Home page interactions. Plain JavaScript and Canvas 2D, no libraries.
// Each loop runs only while its section is on screen, and has a still version for reduced motion.
import { calm, cl, sm, INK, SKY, SUN, FONT, live, fitc } from './kit.js';
import { play } from './scenes.js';

const $ = (i) => document.getElementById(i);
const all = (q, root = document) => [...root.querySelectorAll(q)];
const D = JSON.parse($('home-data').textContent);
const R = Math.random;
const wait = (ms) => new Promise((r) => setTimeout(r, calm ? 0 : ms));

// The background glow leans away from the pointer.
if (!calm) addEventListener('pointermove', (e) => {
  const s = $('glow').style;
  s.setProperty('--gx', (0.5 - e.clientX / innerWidth) * 130 + 'px');
  s.setProperty('--gy', (0.5 - e.clientY / innerHeight) * 110 + 'px');
}, { passive: true });

// Buttons that lean toward the pointer.
all('.mag').forEach((m) => {
  m.addEventListener('pointermove', (e) => {
    if (calm || e.pointerType === 'touch') return;
    const b = m.getBoundingClientRect();
    m.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.25}px,${(e.clientY - b.top - b.height / 2) * 0.4}px)`;
  });
  m.addEventListener('pointerleave', () => {
    m.style.transition = 'transform .5s cubic-bezier(.2,1.8,.4,1),background .25s';
    m.style.transform = '';
    setTimeout(() => (m.style.transition = ''), 500);
  });
});

// Floating menu: the yellow pill follows the section in view, or the link under the pointer.
{
  const links = all('.menu a'), pill = document.querySelector('.menu i');
  let cur = -1;
  const slide = (i) => {
    const a = links[i];
    pill.style.opacity = a ? 1 : 0;
    links.forEach((l, k) => l.classList.toggle('on', k === i));
    if (a) { pill.style.width = a.offsetWidth + 'px'; pill.style.transform = `translateX(${a.offsetLeft}px)`; }
  };
  links.forEach((a, i) => a.addEventListener('pointerenter', () => slide(i)));
  $('menu').addEventListener('pointerleave', () => slide(cur));
  const secs = links.map((a) => document.querySelector(a.hash));
  const io = new IntersectionObserver(() => {
    let k = -1;
    secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.5) k = i; });
    links.forEach((a, i) => (i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    cur = k; slide(k);
  }, { rootMargin: '-50% 0px -49% 0px' });
  secs.concat($('top'), $('team'), $('bots')).forEach((s) => io.observe(s));
  slide(-1);
}

// Opening: loose papers clip onto the threads and ride away.
{
  const hero = $('top'), cv = $('field'), c = cv.getContext('2d'), W = 62, H = 40;
  const words = ['Lead', 'Call', 'Order', 'Chat', 'Form', 'Bill', 'Post', 'Email'];
  const cols = ['#fff', SKY, '#fff', SUN, '#fff', SKY, '#fff', SKY];
  let w = 0, h = 0, dpr = 1, q = {}, LI = [], S = [], spr = [], n = 0, lt = 0;
  const P = { x: -999, y: -999, sx: -999, sy: -999, v: 0, nx: 0, ny: 0, t: -9999 };
  const ink = () => {
    spr = words.map((word, k) => {
      const s = document.createElement('canvas'); s.width = (W + 8) * 2; s.height = (H + 8) * 2;
      const g = s.getContext('2d'); g.scale(2, 2);
      g.fillStyle = 'rgba(5,12,80,.4)'; g.fillRect(5, 5, W, H);
      g.fillStyle = cols[k]; g.beginPath(); g.moveTo(1, 1); g.lineTo(W + 1, 1); g.lineTo(W + 1, H - 7); g.lineTo(W - 7, H + 1); g.lineTo(1, H + 1); g.fill();
      g.fillStyle = 'rgba(10,16,56,.28)'; g.beginPath(); g.moveTo(W + 1, H - 7); g.lineTo(W - 7, H - 7); g.lineTo(W - 7, H + 1); g.fill();
      g.fillStyle = INK; g.font = `700 13.5px ${FONT}`; g.fillText(word, 8, 19);
      g.fillStyle = 'rgba(10,16,56,.28)'; g.fillRect(8, 26, 36, 2); g.fillRect(8, 32, 26, 2);
      return s;
    });
  };
  const inCopy = (x, y) => x < q.r + 20 && y < q.b + 18;
  const base = (l, x) => (q.full ? l.lo : l.lo + (l.hi - l.lo) * sm((x - q.r) / ((w - q.r) * 0.62)));
  const Y = (l, x, t) => {
    const b = base(l, x) + Math.sin(x * 0.0062 + t * 0.0009 + l.i * 1.3) * 9 + Math.sin(x * 0.0023 - t * 0.0006 + l.i) * 8;
    const g = Math.exp(-(((x - P.sx) / 150) ** 2) - ((b - P.sy) / 80) ** 2);
    return b + (b - P.sy) * g * 0.55 + P.v * g * 1.5;
  };
  const home = () => {
    let x, y, k = 0;
    do { x = R() * (w - W - 20) + 10; y = q.top + R() * (h - q.top - 120); } while (inCopy(x - 10, y - 14) && k++ < 40);
    return [x, y];
  };
  const loose = (s, t) => { [s.hx, s.hy] = home(); Object.assign(s, { on: 0, m: 0, a: (R() - 0.5) * 2, p: R() * 7, d: 0.5 + R() * 0.8, k: (R() * 8) | 0, born: t }); };
  const build = () => {
    ink();
    const b = hero.getBoundingClientRect(), z = $('copy').getBoundingClientRect();
    w = b.width; h = b.height; [, , dpr] = fitc(cv, w < 700 ? 2 : 1.5);
    q = { r: z.right - b.left, b: z.bottom - b.top, full: w < 900, top: Math.max(84, z.top - b.top - 8) };
    const N = q.full ? 6 : 10, lo0 = q.b + 34, lo1 = h - 118;
    LI = Array.from({ length: N }, (_, i) => ({
      i, lo: lo0 + ((lo1 - lo0) * (i + 0.5)) / N, hi: q.top + 22 + ((h - q.top - 150) * i) / (N - 1),
      s: Array.from({ length: 4 }, (_, k) => ({ p: R() * 7, f: 0.006 + R() * 0.012, s: 0.5 + R(), o: k })),
    }));
    S = Array.from({ length: Math.round(cl((w * h - q.r * q.b) / 9500, 20, 78)) }, () => { const s = {}; loose(s, -9999); return s; });
  };
  const draw = (t) => {
    const dt = Math.min(0.05, (t - lt) / 1000 || 0); lt = t;
    let px = P.x, py = P.y;
    // With no pointer nearby, an invisible hand keeps sweeping so the page is never still.
    if (t - P.t > 2200 && !calm) {
      px = w * (q.full ? 0.5 : 0.68) + w * (q.full ? 0.42 : 0.28) * Math.sin(t * 0.0006);
      py = (q.full ? (q.b + h) / 2 : h * 0.46) + (q.full ? (h - q.b) * 0.3 : h * 0.36) * Math.sin(t * 0.0013);
    }
    if (P.sx < -900) { P.sx = px; P.sy = py; }
    P.v = cl(P.v * 0.9 + (py - P.sy) * 0.02, -16, 16);
    P.sx += (px - P.sx) * 0.16; P.sy += (py - P.sy) * 0.16;
    P.nx += (px / w - 0.5 - P.nx) * 0.05; P.ny += (py / h - 0.5 - P.ny) * 0.05;
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h); c.lineCap = 'round';
    const m = w < 700 ? 26 : 44;
    for (const l of LI) for (const s of l.s) {
      let ox = 0, oy = 0;
      c.beginPath();
      for (let k = 0; k <= m; k++) {
        const x = (k / m) * (w + 40) - 20, am = s.o ? (1 - sm(x / (w * 0.72))) * 30 + 1.6 * s.o : 0;
        const y = Y(l, x, t) + Math.sin(x * s.f + t * 0.0008 * s.s + s.p) * am * (s.o % 2 ? 1 : -1);
        k ? c.quadraticCurveTo(ox, oy, (ox + x) / 2, (oy + y) / 2) : c.moveTo(x, y);
        ox = x; oy = y;
      }
      c.lineTo(ox, oy);
      c.strokeStyle = s.o === 0 ? '#fff' : s.o === 3 ? SUN : SKY; c.globalAlpha = s.o === 0 ? 0.95 : 0.45; c.lineWidth = s.o === 0 ? 2.4 : 1.2; c.stroke();
    }
    c.globalAlpha = 1;
    const rad = w < 700 ? 80 : 125;
    for (const s of S) {
      const lx = s.hx + Math.sin(t * 0.0011 * s.d + s.p) * 14 - P.nx * 60 * s.d;
      const ly = s.hy + Math.cos(t * 0.0009 * s.d + s.p * 2) * 12 - P.ny * 44 * s.d;
      const la = s.a + Math.sin(t * 0.0013 * s.d + s.p) * 0.2;
      let x = lx, y = ly, a = la;
      if ((!s.on && t - s.born > 500 && Math.hypot(lx + W / 2 - px, ly + H / 2 - py) < rad) || (calm && !s.on && R() < 0.6)) {
        let best = null, bd = 1e9;
        for (const l of LI) {
          const d = Math.abs(Y(l, lx + W / 2, t) - ly) + (S.some((o) => o.on && o.l === l && Math.abs(o.x - lx) < W + 12) ? 500 : 0);
          if (d < bd) { bd = d; best = l; }
        }
        if (bd < 500) { s.on = 1; s.l = best; s.x = lx; s.fx = lx; s.fy = ly; s.fa = la; }
      }
      if (s.on) {
        s.m = calm ? 1 : Math.min(1, s.m + dt * 2.2);
        if (s.m > 0.5) s.x += dt * (q.full ? 46 : 74);
        const e = sm(s.m), cx = s.x + W / 2, ty = Y(s.l, cx, t) + 5, sl = Math.atan2(Y(s.l, cx + 20, t) - Y(s.l, cx - 20, t), 40);
        x = s.fx + (s.x - s.fx) * e; y = s.fy + (ty - s.fy) * e - Math.sin(e * 3.1416) * 26; a = s.fa + (sl * 0.7 + Math.sin(t * 0.0036 + s.p) * 0.07 - s.fa) * e;
        if (s.x > w + 10) { n++; $('n').textContent = n; loose(s, t); continue; }
      }
      const sc = s.on ? 1 : sm((t - s.born) / 420), C = Math.cos(a) * dpr * sc, Q = Math.sin(a) * dpr * sc;
      c.setTransform(C, Q, -Q, C, (x + W / 2) * dpr, (y + H / 2) * dpr);
      c.drawImage(spr[s.k], -W / 2, -H / 2, W + 8, H + 8);
      if (s.on && s.m > 0.6) { c.fillStyle = INK; c.beginPath(); c.roundRect(-4, -H / 2 - 8, 8, 16, 3); c.fill(); }
    }
  };
  for (const e of ['pointermove', 'pointerdown']) hero.addEventListener(e, (v) => {
    const b = hero.getBoundingClientRect(); P.x = v.clientX - b.left; P.y = v.clientY - b.top; P.t = performance.now();
  });
  let bw = 0;
  new ResizeObserver(() => { if (Math.abs(hero.clientWidth - bw) < 1 && S.length) return; bw = hero.clientWidth; build(); if (calm) draw(0); }).observe(hero);
  document.fonts?.load(`700 13px ${FONT}`).then(() => { build(); if (calm) draw(0); });
  build(); live(cv, draw);
}

// Sorting bench: sort by hand, then flip the switch.
{
  const T = D.trays, J = D.messages, trays = all('.tray'), num = T.map(() => 0);
  let j = 0, start = 0, mine = 0, spent = 0, timer = 0, ran = 0, t0 = 0;
  const show = () => { const x = J[j % J.length]; $('who').textContent = x[0]; $('what').textContent = x[1]; };
  const add = (i) => { trays[i].querySelector('span').textContent = ++num[i]; trays[i].classList.add('hit'); setTimeout(() => trays[i].classList.remove('hit'), 260); };
  const fly = (i, col) => {
    const a = $('stack').getBoundingClientRect(), b = trays[i].getBoundingClientRect(), f = document.createElement('div');
    f.className = 'fly'; f.style.background = col; document.body.append(f);
    const x0 = a.left + a.width / 2 - 29, y0 = a.top + a.height / 2 - 20, x1 = b.left + b.width / 2 - 29, y1 = b.top + b.height / 2 - 20;
    f.animate([
      { transform: `translate(${x0}px,${y0}px) rotate(-6deg)` },
      { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 90}px) rotate(14deg)`, offset: 0.5 },
      { transform: `translate(${x1}px,${y1}px) scale(.7)` },
    ], { duration: calm ? 1 : 620, easing: 'cubic-bezier(.4,0,.3,1)' }).onfinish = () => { f.remove(); add(i); };
  };
  const place = (i) => {
    if ($('auto').checked) return;
    const ok = J[j % J.length][2], now = performance.now();
    if (i !== ok) {
      trays[i].classList.add('no'); setTimeout(() => trays[i].classList.remove('no'), 360);
      $('say').textContent = `That one goes to ${T[ok]}. This is exactly how errors happen.`; start = start || now; return;
    }
    if (start) spent += now - start;
    start = now; mine++; fly(i, '#fff'); j++; show();
    $('you').textContent = mine < 2 ? '1 sorted' : `${mine} sorted, ${(spent / (mine - 1) / 1000).toFixed(1)}s each`;
    $('you').style.setProperty('--p', Math.min(100, mine * 2.5) + '%');
    $('say').textContent = mine < 3 ? 'Good. Again.' : mine < 6 ? 'Now imagine 200 a day. Flip the switch.' : 'Still going? The switch is right there.';
  };
  trays.forEach((b, i) => b.addEventListener('click', () => place(i)));
  const tick = () => {
    const unsure = ran % 8 === 7;
    fly(unsure ? 3 : J[ran % J.length][2], unsure ? SUN : ran % 2 ? SKY : '#fff'); ran++;
    $('flow').textContent = ran < 2 ? '1 sorted' : `${ran} sorted, ${((performance.now() - t0) / 1000 / ran).toFixed(1)}s each`;
    $('flow').style.setProperty('--p', Math.min(100, ran * 2.5) + '%');
    j = ran; show();
    if (ran >= 40) { $('auto').checked = false; flip(); $('say').textContent = '40 sorted, and you touched none of them. The unclear ones are waiting for a person.'; }
  };
  const flip = () => {
    clearInterval(timer);
    if ($('auto').checked) { ran = 0; t0 = performance.now(); $('say').textContent = 'Sit back.'; tick(); timer = setInterval(tick, 190); }
    else { start = 0; $('say').textContent = 'Switched off. Back to doing it by hand.'; }
  };
  $('auto').addEventListener('change', flip);
  show();
  const sl = $('slip');
  let g = null;
  const at = (e) => trays.findIndex((b) => { const r = b.getBoundingClientRect(); return e.clientX > r.left - 8 && e.clientX < r.right + 8 && e.clientY > r.top - 8 && e.clientY < r.bottom + 8; });
  sl.addEventListener('pointerdown', (e) => { if ($('auto').checked) return; g = { x: e.clientX, y: e.clientY }; sl.setPointerCapture(e.pointerId); start = start || performance.now(); });
  sl.addEventListener('pointermove', (e) => {
    if (!g) return;
    const x = e.clientX - g.x;
    sl.style.transform = `translate(${x}px,${e.clientY - g.y}px) rotate(${cl(x * 0.05, -12, 12)}deg)`;
    const i = at(e); trays.forEach((b, k) => b.classList.toggle('over', k === i));
  });
  const drop = (e) => {
    if (!g) return;
    g = null;
    const i = e.type === 'pointerup' ? at(e) : -1;
    trays.forEach((b) => b.classList.remove('over'));
    if (!calm && i < 0) sl.animate([{ transform: sl.style.transform }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,1.5,.4,1)' });
    sl.style.transform = '';
    if (i >= 0) place(i);
  };
  sl.addEventListener('pointerup', drop); sl.addEventListener('pointercancel', drop);
}

// Voice agent: scripted calls. With sound on, each line plays its recorded AI voice clip.
{
  const C = D.calls, cv = $('wave'), c = cv.getContext('2d'), au = new Audio();
  au.preload = 'auto';
  let run = 0, en = 0, to = 0, who = 0, seen = false, snd = false, last = 0, stop = null;
  const say = (i, k) => new Promise((res) => {
    let t = 0;
    const end = () => { clearTimeout(t); if (stop === end) { stop = null; au.onended = au.onerror = null; } res(); };
    stop = end; t = setTimeout(end, 8000);
    au.onended = au.onerror = end;
    au.src = `/audio/c${i}-${k}.mp3`;
    au.play().catch(end);
  });
  const hush = () => { au.pause(); stop?.(); };
  const call = async (i) => {
    last = i; hush();
    const id = ++run, { lines, done } = C[i];
    all('#pick button').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    $('call').textContent = '';
    const ul = $('done'); ul.textContent = '';
    const li = done.map((x) => { const l = document.createElement('li'); l.textContent = x; ul.append(l); return l; });
    let d = 0;
    await wait(300);
    for (let k = 0; k < lines.length; k++) {
      if (id !== run) return;
      const p = document.createElement('p'); p.textContent = lines[k][1]; if (lines[k][0]) p.className = 'a';
      $('call').append(p); who = lines[k][0]; to = 1;
      await (snd ? say(i, k) : wait(700 + lines[k][1].length * 34));
      if (id !== run) return;
      to = 0;
      const upto = Math.round((done.length * (k + 1)) / lines.length);
      while (d < upto) li[d++].classList.add('ok');
      await wait(300);
    }
  };
  $('pick').addEventListener('click', (e) => { if (e.target.dataset.i) call(+e.target.dataset.i); });
  $('snd').addEventListener('click', () => {
    snd = !snd; $('snd').setAttribute('aria-pressed', snd); $('snd').textContent = snd ? 'Sound on' : 'Sound off';
    if (snd) call(last); else hush();
  });
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !seen) { seen = true; call(0); }
    if (!e.isIntersecting && snd) { run++; hush(); to = 0; }
  }, { threshold: 0.3 }).observe(cv);
  live(cv, (t) => {
    const [w, h, d] = fitc(cv, 2), s = t * 0.001;
    en += (to - en) * 0.09; c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h);
    const beat = 0.45 + 0.55 * Math.abs(Math.sin(s * 7.3) * Math.sin(s * 3.1 + 1));
    for (let i = 0; i < 24; i++) {
      const k = (i - 11.5) / 11.5;
      c.beginPath();
      for (let x = 0; x <= w; x += 7) {
        const u = x / w, e = Math.sin(u * 3.1416) ** 1.6;
        const y = h / 2 + k * (5 + en * 8) + Math.sin(u * (who ? 17 : 11) + s * (who ? 9 : 6) + k * 1.5) * e * en * beat * h * 0.36 * (1 - Math.abs(k) * 0.55) + Math.sin(u * 5 + s * 1.3 + k * 2) * 4;
        x ? c.lineTo(x, y) : c.moveTo(x, y);
      }
      c.strokeStyle = who ? SUN : i % 3 ? SKY : '#fff'; c.globalAlpha = 0.75; c.lineWidth = i % 6 ? 1.3 : 3; c.stroke();
    }
    c.globalAlpha = 1;
  });
}

// Agent team: a job is passed along the threads, one mistake is caught, and the visitor approves.
{
  const J = D.jobs, seat = all('.seat'), p = seat.map((s) => s.querySelector('p')), last = seat.length - 1;
  const btn = seat[last].querySelector('.go'), cv = $('rope'), c = cv.getContext('2d');
  let run = 0, job = 0, go = null, cur = -1, seen = false;
  const at = (i) => { seat.forEach((s, k) => s.classList.toggle('on', k === i)); cur = i; };
  const pass = async (i, s, id) => {
    if (cur >= 0 && cur !== i) { go = { a: cur, b: i, t: performance.now() }; at(-1); cur = i; await wait(620); go = null; if (id !== run) return; }
    at(i); p[i].textContent = s; await wait(900 + s.length * 26);
  };
  const start = async (i) => {
    job = i;
    const id = ++run; go = null; cur = -1;
    all('#jobs button').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    p.forEach((x) => (x.textContent = '')); btn.hidden = true; $('redo').hidden = false;
    for (const [a, s] of J[i].steps) { await pass(a, s, id); if (id !== run) return; }
    await pass(last, 'Approve this, or ask for a shorter one?', id);
    if (id === run) btn.hidden = false;
  };
  $('jobs').addEventListener('click', (e) => { if (e.target.dataset.i) start(+e.target.dataset.i); });
  $('yes').addEventListener('click', () => { btn.hidden = true; p[last].textContent = J[job].sent + ' You decided, they did the rest.'; });
  $('redo').addEventListener('click', async () => {
    const id = ++run; btn.hidden = true;
    await pass(1, J[job].shorter, id); if (id !== run) return;
    await pass(last, 'Shorter version is ready. Approve it?', id);
    if (id === run) { btn.hidden = false; $('redo').hidden = true; }
  });
  new IntersectionObserver(([e]) => { if (e.isIntersecting && !seen) { seen = true; start(0); } }, { threshold: 0.35 }).observe($('seats'));
  live(cv, (t) => {
    const [w, h, d] = fitc(cv, 2), B = cv.getBoundingClientRect();
    const pt = (i) => { const r = seat[i].getBoundingClientRect(); return [r.left - B.left + r.width / 2, r.top - B.top + 6]; };
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h);
    const curve = (a, b, k, o) => {
      const [x0, y0] = a, [x1, y1] = b, u = 1 - k, cy = Math.min(y0, y1) - 92 + Math.sin(t * 0.0014 + o) * 12 + o * 9;
      return [u * u * x0 + 2 * u * k * ((x0 + x1) / 2) + k * k * x1, u * u * y0 + 2 * u * k * cy + k * k * y1];
    };
    for (let i = 0; i < last; i++) for (let o = 0; o < 4; o++) {
      c.beginPath();
      for (let k = 0; k <= 20; k++) { const z = curve(pt(i), pt(i + 1), k / 20, o); k ? c.lineTo(...z) : c.moveTo(...z); }
      c.strokeStyle = o === 3 ? SUN : o ? SKY : '#fff'; c.globalAlpha = o ? 0.5 : 0.95; c.lineWidth = o ? 1.2 : 2.4; c.stroke();
    }
    c.globalAlpha = 1;
    if (go) {
      const k = sm((performance.now() - go.t) / 620), [x, y] = curve(pt(go.a), pt(go.b), k, 0);
      c.save(); c.translate(x, y); c.rotate(Math.sin(k * 6) * 0.2);
      c.fillStyle = SUN; c.fillRect(-21, -4, 42, 28);
      c.fillStyle = INK; c.beginPath(); c.roundRect(-4, -10, 8, 14, 3); c.fill(); c.fillRect(-13, 8, 26, 2.4); c.fillRect(-13, 14, 18, 2.4);
      c.restore();
    }
  });
}

// Spot the bot: swipe or tap, then see what gave each entry away.
{
  const E = D.bots, en = $('entry');
  let i = 0, ok = 0, busy = false;
  const rows = (list) => {
    $('card').textContent = '';
    for (const [k, v] of list) {
      const d = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = k; dd.textContent = v; d.append(dt, dd); $('card').append(d);
    }
  };
  const show = () => rows([['Name', E[i][0]], ['Email', E[i][1]], ['Message', E[i][2]]]);
  const line = (tag, text, bot) => {
    const li = document.createElement('li'), b = document.createElement('b'), s = document.createElement('span');
    b.textContent = tag; s.textContent = text; if (bot) li.className = 'bot'; li.append(b, s); return li;
  };
  const fresh = () => {
    i = ok = 0; busy = false;
    $('found').textContent = ''; $('found').append(line('?', 'Make your first guess and this fills in.'));
    $('score').textContent = 'What the filter sees'; $('isreal').textContent = "It's a person"; $('isbot').hidden = false;
    show();
  };
  const guess = async (bot, x = 0) => {
    if (busy) return;
    if (i >= E.length) return fresh();
    busy = true;
    const e = E[i], hit = !!e[3] === bot;
    if (hit) ok++;
    if (!i) $('found').textContent = '';
    $('found').prepend(line(e[3] ? 'Bot' : 'Real', (hit ? '' : 'You missed this one. ') + e[4], e[3]));
    if (!calm) await en.animate([{ transform: `translateX(${x}px)` }, { transform: `translateX(${bot ? -130 : 130}%) rotate(${bot ? -16 : 16}deg)` }], { duration: 320, easing: 'ease-in' }).finished;
    en.style.transform = ''; i++;
    $('score').textContent = `${ok} right out of ${i}`;
    if (i < E.length) {
      show();
      if (!calm) en.animate([{ transform: 'translateY(40px) scale(.94)' }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.2,1.5,.4,1)' });
    } else {
      rows([
        ['Finished', ok === E.length ? 'Six out of six. You should run a filter.' : ok > 3 ? 'Not bad. The polite ones are the hard ones.' : 'Bots are good at this now.'],
        ['Why a filter helps', "It sees things you can't: hidden boxes, typing speed, and the same words from many senders."],
      ]);
      $('isbot').hidden = true; $('isreal').textContent = 'Play again';
    }
    busy = false;
  };
  $('isbot').addEventListener('click', () => guess(true));
  $('isreal').addEventListener('click', () => guess(false));
  let g = null;
  en.addEventListener('pointerdown', (e) => { if (i < E.length && !busy) { g = e.clientX; en.setPointerCapture(e.pointerId); } });
  en.addEventListener('pointermove', (e) => { if (g != null) { const x = e.clientX - g; en.style.transform = `translateX(${x}px) rotate(${x * 0.04}deg)`; } });
  const up = (e) => { if (g == null) return; const x = e.clientX - g; g = null; if (e.type === 'pointerup' && Math.abs(x) > 80) guess(x < 0, x); else en.style.transform = ''; };
  en.addEventListener('pointerup', up); en.addEventListener('pointercancel', up);
  fresh();
}

// The story: each scene plays while it is on screen, the line fills as the page scrolls, and chapters rise in.
{
  const story = $('story'), chaps = all('.chap', story);
  all('[data-scene]', story).forEach((el, i) => {
    const ctl = play(el.querySelector('canvas'), el.dataset.scene, i + 1.4);
    el.addEventListener('pointerenter', () => (ctl.to = 2.4));
    el.addEventListener('pointerleave', () => (ctl.to = 1));
  });
  if (calm) chaps.forEach((c) => c.classList.add('on'));
  else {
    story.classList.add('live');
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('seen')), { rootMargin: '0px 0px -10% 0px' });
    all('.chap, .minis', story).forEach((c) => io.observe(c));
    let tick = 0;
    const fill = () => {
      tick = 0;
      const r = story.getBoundingClientRect(), line = innerHeight * 0.62;
      story.style.setProperty('--p', cl((line - r.top) / r.height).toFixed(4));
      chaps.forEach((c) => c.classList.toggle('on', c.querySelector('.dot').getBoundingClientRect().top < line));
    };
    addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(fill); }, { passive: true });
    addEventListener('resize', fill);
    fill();
  }
}

// Tools: the visitor's picks write the first line of a message to copy.
{
  const pick = [];
  const say = () => {
    const l = pick.length > 1 ? pick.slice(0, -1).join(', ') + ' and ' + pick.at(-1) : pick[0];
    $('msg').textContent = pick.length ? `Hi Tanishq, we use ${l}. Our team still does this by hand:` : 'Tap a few tools to start your message.';
    $('copyb').hidden = !pick.length;
  };
  $('groups').addEventListener('click', (e) => {
    const b = e.target.closest('.tool');
    if (!b) return;
    const n = b.textContent, i = pick.indexOf(n);
    i < 0 ? pick.push(n) : pick.splice(i, 1);
    b.setAttribute('aria-pressed', i < 0); say();
  });
  $('copyb').addEventListener('click', async () => {
    let ok = true;
    try { await navigator.clipboard.writeText($('msg').textContent); }
    catch { ok = false; const r = document.createRange(); r.selectNodeContents($('msg')); getSelection().removeAllRanges(); getSelection().addRange(r); }
    $('copyb').textContent = ok ? 'Copied' : 'Selected. Press copy';
    setTimeout(() => ($('copyb').textContent = 'Copy this message'), 1800);
  });
  say();
}

// Ask: match the question's words against a fixed list of facts. No AI model is called.
{
  const KB = D.kb, chat = $('chat');
  const skip = new Set('the a an is are do does did he his him can could how what with for and of to in on it you your i me my have has'.split(' '));
  const add = (s, me, link) => {
    const p = document.createElement('p');
    if (me) p.className = 'a';
    p.textContent = s;
    if (link) { const a = document.createElement('a'); a.href = D.booking; a.textContent = 'Book a call'; p.append(' ', a); }
    chat.append(p); chat.scrollTop = chat.scrollHeight;
  };
  const ask = async (s) => {
    s = s.trim();
    if (!s) return;
    add(s, 1);
    const raw = s.toLowerCase().match(/[a-z0-9]+/g) || [], ws = raw.filter((x) => !skip.has(x));
    let best = null, bs = 0;
    KB.forEach(([k, a]) => {
      const K = k.split(' ');
      const n = (ws.length ? ws : raw).reduce((m, x) => m + (K.includes(x) ? 2 : x.length > 4 && K.some((y) => y.length > 3 && y.startsWith(x.slice(0, 5))) ? 1 : 0), 0);
      if (n > bs) { bs = n; best = a; }
    });
    await wait(420);
    best ? add(best, 0, /book a call/.test(best)) : add("I don't have a written answer for that one. Ask me directly.", 0, true);
  };
  $('chips').addEventListener('click', (e) => { if (e.target.tagName === 'BUTTON') ask(e.target.textContent); });
  $('form').addEventListener('submit', (e) => { e.preventDefault(); ask($('q').value); $('q').value = ''; });
  add('Hi. Ask me about his work, tools, prices or background.');
}
