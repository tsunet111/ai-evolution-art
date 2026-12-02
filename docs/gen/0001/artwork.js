// Generation 1 — the dot begins to be copied.
// The white pixel stays at the exact centre: the source, the only clean sign.
// Around it ~40 grey pencil copies run in a boustrophedon spiral (each turn
// reverses direction, like an ox ploughing). Noise grows with distance along
// the path; in the outer turns copies split into two kinds — round points and
// short strokes — with an empty, defended gap of lengths between them, broken
// only by three rubbed-out attempts.
export default function draw(canvas, { width, height, random }) {
  const ctx = canvas.getContext('2d');
  const W = width, H = height;
  const cx = Math.floor(W / 2), cy = Math.floor(H / 2);
  const TAU = Math.PI * 2;

  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, W, H);

  const acc = new Float32Array(W * H);   // graphite laid down by the pencil
  const smear = new Float32Array(W * H); // haze left by the eraser

  // --- small tools -------------------------------------------------------
  // 1D smooth value noise, each instance with its own seeded table.
  function makeNoise() {
    const t = [];
    for (let i = 0; i < 64; i++) t.push(random() * 2 - 1);
    return (x) => {
      const i = Math.floor(x), f = x - i;
      const a = t[((i % 64) + 64) % 64], b = t[(((i + 1) % 64) + 64) % 64];
      const s = f * f * (3 - 2 * f);
      return a + (b - a) * s;
    };
  }

  // A soft gaussian deposit into a buffer.
  function dab(buf, x, y, sigma, amt) {
    const r = Math.ceil(sigma * 2.4);
    const x0 = Math.max(0, Math.floor(x - r)), x1 = Math.min(W - 1, Math.ceil(x + r));
    const y0 = Math.max(0, Math.floor(y - r)), y1 = Math.min(H - 1, Math.ceil(y + r));
    const k = 1 / (2 * sigma * sigma);
    for (let yy = y0; yy <= y1; yy++) {
      const dy = yy + 0.5 - y;
      for (let xx = x0; xx <= x1; xx++) {
        const dx = xx + 0.5 - x;
        const w = Math.exp(-(dx * dx + dy * dy) * k);
        if (w > 0.01) buf[yy * W + xx] += amt * w;
      }
    }
  }

  // Drag the pencil along a list of {x,y,p} (p = pressure), every half pixel.
  function pencil(pts) {
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      const len = Math.hypot(b.x - a.x, b.y - a.y);
      const steps = Math.max(1, Math.ceil(len / 0.5));
      for (let s = 0; s < steps; s++) {
        const t = s / steps;
        const p = a.p + (b.p - a.p) * t;
        dab(acc, a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, 0.95, 0.2 * p);
      }
    }
  }

  // The darker pressure blob where the child first presses the pencil down.
  function pressBlob(x, y, size) {
    for (let i = 0; i < 26; i++) {
      const a = random() * TAU, r = Math.sqrt(random()) * size;
      dab(acc, x + Math.cos(a) * r, y + Math.sin(a) * r, 1.0, 0.26);
    }
  }

  // --- the two kinds of mark ---------------------------------------------
  // A round point (~20 px): a little inward scribble, circling in the
  // direction of travel. d = distance along the spiral, 0..1.
  function drawPoint(x, y, travel, dir, d, scale) {
    const R = 9 * scale;
    const nz = makeNoise(), nz2 = makeNoise();
    const f1 = random() * TAU, f2 = random() * TAU;
    const squash = 1 - d * 0.16 * random(), sqAng = random() * TAU;
    const turns = 4.2 + random() * 0.5; // dense enough to read as a filled dot
    const a0 = travel + Math.PI; // start on the side the hand comes from
    const pts = [];
    const N = 360;
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const th = a0 + dir * t * turns * TAU;
      let rho = R * (0.9 - 0.8 * t);
      rho *= 1 + d * (0.12 * Math.sin(2 * th + f1) + 0.07 * Math.sin(3 * th + f2));
      let u = Math.cos(th) * rho, v = Math.sin(th) * rho;
      // irregular outline: squash along a random axis
      const ca = Math.cos(sqAng), sa = Math.sin(sqAng);
      const pu = u * ca + v * sa, pv = -u * sa + v * ca;
      u = pu * ca - pv * squash * sa; v = pu * sa + pv * squash * ca;
      // hand shake
      u += d * 1.6 * nz(t * 10);
      v += d * 1.6 * nz2(t * 10);
      pts.push({ x: x + u, y: y + v, p: 0.85 + 0.2 * nz(t * 6 + 20) });
    }
    pressBlob(pts[0].x, pts[0].y, 1.8);
    pencil(pts);
  }

  // A short thin stroke (~34-40 px), begun with a pressure blob,
  // pulled in angle `ang`.
  function drawStroke(x, y, ang, L, d) {
    const nz = makeNoise();
    const bow = (random() - 0.5) * 2 * (1 + d * 5);
    const ux = Math.cos(ang), uy = Math.sin(ang), vx = -uy, vy = ux;
    const pts = [];
    const N = Math.ceil(L * 2);
    for (let i = 0; i <= N; i++) {
      const t = i / N, s = (t - 0.5) * L;
      const off = d * 2.3 * nz(t * L / 7) + bow * 4 * t * (1 - t);
      const p = (1.0 - 0.35 * t) * (t > 0.85 ? 1 - (t - 0.85) / 0.15 * 0.7 : 1);
      pts.push({ x: x + ux * s + vx * off, y: y + uy * s + vy * off, p });
    }
    pressBlob(pts[0].x, pts[0].y, 2.1);
    pencil(pts);
  }

  // A rubbed-out attempt: a mark of the forbidden middle length (~27 px),
  // mostly erased, under a faint grey eraser smudge.
  function drawSmudge(x, y, ang, d) {
    // the ghost: an over-long dot / under-long stroke
    const ux = Math.cos(ang), uy = Math.sin(ang), vx = -uy, vy = ux;
    const L = 22, nz = makeNoise();
    const pts = [];
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i <= 50; i++) {
        const t = i / 50, s = (t - 0.5) * L * (pass ? -1 : 1);
        const off = (pass ? 2.2 : -1.2) + d * 1.5 * nz(t * 4 + pass * 9);
        pts.push({ x: x + ux * s + vx * off, y: y + uy * s + vy * off, p: 0.9 });
      }
    }
    pressBlob(pts[0].x, pts[0].y, 2.0);
    pencil(pts);

    // the eraser lifts most of it, in streaks along its rubbing direction
    const ea = ang + (random() - 0.5) * 0.9;
    const ex = Math.cos(ea), ey = Math.sin(ea);
    const a = 21, b = 13, ph = random() * TAU;
    for (let yy = Math.floor(y - 30); yy <= y + 30; yy++) {
      for (let xx = Math.floor(x - 30); xx <= x + 30; xx++) {
        const dx = xx + 0.5 - x, dy = yy + 0.5 - y;
        const u = dx * ex + dy * ey, v = -dx * ey + dy * ex;
        const e = (u / a) * (u / a) + (v / b) * (v / b);
        const m = Math.max(0, Math.min(1, 1.25 - e));
        const streak = 0.72 + 0.28 * Math.sin(v * 1.4 + ph);
        acc[yy * W + xx] *= 1 - 0.66 * m * streak;
      }
    }
    // ...and leaves a smeared haze, rubbed back and forth
    for (let j = 0; j < 8; j++) {
      const v = -b + (2 * b * (j + 0.5)) / 8 + (random() - 0.5) * 2;
      const span = a * Math.sqrt(Math.max(0.15, 1 - (v / b) * (v / b)));
      const sgn = j % 2 ? 1 : -1;
      for (let s = -span; s <= span; s += 1) {
        const u = s * sgn;
        dab(smear, x + u * ex - v * ey, y + u * ey + v * ex, 3.4, 0.02);
      }
    }
  }

  // --- the path: a boustrophedon spiral ----------------------------------
  // Every turn covers the same angular sector; even turns run one way, odd
  // turns the other. Radius grows along travel, so rows step outward at the
  // ends like a plough turning at the headland.
  const turnsDef = [
    { r0: 25, r1: 62, n: 4, squeeze: false },
    { r0: 102, r1: 158, n: 9, squeeze: true },
    { r0: 198, r1: 262, n: 12, squeeze: false },
    { r0: 302, r1: 368, n: 14, squeeze: true },
  ];
  const span = TAU - 0.85;
  const A = -Math.PI / 2 + 0.3 + (random() - 0.5) * 0.3; // the seam

  const marks = [];
  turnsDef.forEach((T, k) => {
    const dir = k % 2 === 0 ? 1 : -1;
    // uneven gaps: spacing slips grow outward
    const gaps = [];
    for (let i = 0; i < T.n - 1; i++) gaps.push(1 + (0.14 + k * 0.1) * (random() - 0.5) * 2);
    if (T.squeeze) gaps.push(0.36); // ran out of room: one more crammed in
    const total = gaps.reduce((s, g) => s + g, 0);
    let c = 0;
    const us = [0];
    gaps.forEach((g) => { c += g; us.push(c / total); });

    // which kind each copy becomes: only outer turns diverge
    const kinds = us.map(() => 'point');
    if (k >= 2) {
      const slots = [];
      for (let i = 3; i < us.length - (T.squeeze ? 1 : 0); i++) slots.push(i);
      for (let i = slots.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [slots[i], slots[j]] = [slots[j], slots[i]];
      }
      const nSmudge = k === 2 ? 1 : 2;
      const nStroke = k === 2 ? 4 : 6;
      let si = 0, placed = 0;
      // smudges, never side by side
      while (placed < nSmudge && si < slots.length) {
        const s = slots[si++];
        if (kinds[s - 1] !== 'smudge' && kinds[s + 1] !== 'smudge') { kinds[s] = 'smudge'; placed++; }
      }
      let st = 0;
      for (let i = 0; i < slots.length && st < nStroke; i++) {
        if (kinds[slots[i]] === 'point') { kinds[slots[i]] = 'stroke'; st++; }
      }
    }

    us.forEach((u, i) => {
      const phi = dir > 0 ? A + u * span : A + span - u * span;
      const r = T.r0 + (T.r1 - T.r0) * u;
      const squeezed = T.squeeze && i === us.length - 1;
      marks.push({ phi, r, dir, kind: kinds[i], squeezed, k });
    });
  });

  // --- copy, copy, copy: noise is distance from the source ---------------
  const N = marks.length;
  marks.forEach((m, i) => {
    const d = i / (N - 1);
    // wander mostly along the row, less across it, so the rows still read
    const jit = d * 12;
    const rr = m.r + (random() - 0.5) * jit + (m.squeezed ? 7 : 0);
    const ph = m.phi + ((random() - 0.5) * 2 * jit) / Math.max(rr, 1);
    const x = cx + Math.cos(ph) * rr, y = cy + Math.sin(ph) * rr;
    // direction of travel along the path (tangent, with the radial climb)
    const dr = (turnsDef[m.k].r1 - turnsDef[m.k].r0) / span;
    const travel = ph + m.dir * (Math.PI / 2 - Math.atan2(dr, rr));
    if (m.kind === 'stroke') {
      drawStroke(x, y, travel + (random() - 0.5) * 2 * d * 0.55, 34 + random() * 5, d);
    } else if (m.kind === 'smudge') {
      drawSmudge(x, y, travel + (random() - 0.5) * d * 0.8, d);
    } else {
      const sc = (m.squeezed ? 0.82 : 1) * (1 + (random() - 0.5) * 0.08 * d);
      drawPoint(x, y, travel, m.dir, d, sc);
    }
  });

  // --- lay the graphite onto the black page -------------------------------
  // paper tooth: pencil catches on peaks, leaving grain
  function hash(x, y) {
    let h = (x * 374761393 + y * 668265263) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }
  const img = ctx.getImageData(0, 0, W, H);
  const px = img.data;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const g = acc[i], s = smear[i];
      if (g < 0.002 && s < 0.002) continue;
      const tooth = 0.6 * hash(x, y) + 0.4 * hash(x >> 1, (y >> 1) + 7919);
      const cov = 1 - Math.exp(-g * 1.3);
      const vis = cov * (0.5 + 0.5 * tooth);
      const level = 138 + 38 * Math.min(1, g / 3); // denser graphite, lighter grey
      const haze = Math.min(1, s / 0.45) * 46 * (0.7 + 0.3 * tooth);
      const v = Math.min(176, Math.round(level * vis + haze)); // never white
      const j = i * 4;
      px[j] = v; px[j + 1] = v; px[j + 2] = v; px[j + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // the source, untouched
  ctx.fillStyle = '#fff';
  ctx.fillRect(cx, cy, 1, 1);
}
