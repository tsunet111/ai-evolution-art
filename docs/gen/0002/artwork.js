// Generation 2 — the eclipse. The hidden white pixel becomes the only light.
// Sixty survivors in six hooked clades rise around it in a lit ring; the old
// copies stay where they fell, dimmed to unlit ash-grey ancestors; lineages
// that turn away dissolve into the dark; three near-white heretics are cut
// out with straight eraser swipes. Fading is nature; straight cuts are judgement.
//
// (Generation 1 lineage, kept below verbatim so the ancestors land exactly
// where they were:)
// Generation 1 — the dot begins to be copied.
// The white pixel stays at the exact centre: the source, the only clean sign.
// Around it ~40 grey pencil copies run in a boustrophedon spiral (each turn
// reverses direction, like an ox ploughing). Noise grows with distance along
// the path; in the outer turns copies split into two kinds — round points and
// short strokes — with an empty, defended gap of lengths between them, broken
// only by three rubbed-out attempts.
export default function draw(canvas, { width, height, random }) {
  const ancestors = []; // {x, y, h}: where each Generation 1 copy fell, and its hook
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
    return bow / (1 + d * 5); // the stroke's hook, -1..1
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
      const h = drawStroke(x, y, travel + (random() - 0.5) * 2 * d * 0.55, 34 + random() * 5, d);
      ancestors.push({ x, y, h });
    } else if (m.kind === 'smudge') {
      drawSmudge(x, y, travel + (random() - 0.5) * d * 0.8, d);
      ancestors.push({ x, y, h: 0 });
    } else {
      const sc = (m.squeezed ? 0.82 : 1) * (1 + (random() - 0.5) * 0.08 * d);
      drawPoint(x, y, travel, m.dir, d, sc);
      ancestors.push({ x, y, h: m.dir * 0.5 }); // a point's hook is its spin
    }
  });

  // =======================================================================
  // Generation 2 — the eclipse
  // =======================================================================
  const lx0 = cx + 0.5, ly0 = cy + 0.5; // the light: the centre of the pixel
  function hash(x, y) {
    let h = (x * 374761393 + y * 668265263) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }
  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

  const N2 = W * H;
  const sCov = new Float32Array(N2);          // what the new marks cover
  const sR = new Float32Array(N2), sG = new Float32Array(N2), sB = new Float32Array(N2);
  const shadow = new Float32Array(N2);        // long radial shadows
  const thread = new Float32Array(N2);        // faint lit threads
  const body = new Float32Array(N2);          // scratch: a mark's body+tail
  const tailB = new Float32Array(N2);         // scratch: its tail alone
  const bloom = new Float32Array(N2);         // glow around the lit faces
  const erase = new Float32Array(N2);         // straight eraser swipes (haze, -1 = none)
  erase.fill(-1);

  // A mark of the new generation: a small blob with a short tail whose end
  // hooks by `hook` radians. Drawn into the scratch buffers.
  function buildMark(x, y, R, tailAng, tailLen, hook) {
    dab(body, x, y, R * 0.55, 2.2);
    for (let i = 0; i < 4; i++) {
      const a = random() * TAU, rr = random() * R * 0.4;
      dab(body, x + Math.cos(a) * rr, y + Math.sin(a) * rr, R * 0.35, 0.8);
    }
    let px = x + Math.cos(tailAng) * R * 0.6, py = y + Math.sin(tailAng) * R * 0.6;
    let ang = tailAng;
    const n = Math.ceil(tailLen / 0.5), bendFrom = 0.55;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      if (t > bendFrom) ang += hook / ((1 - bendFrom) * n);
      px += Math.cos(ang) * 0.5; py += Math.sin(ang) * 0.5;
      const sg = 1.2 - 0.5 * t, am = 0.3 * (1 - 0.35 * t);
      dab(body, px, py, sg, am);
      dab(tailB, px, py, sg, am);
    }
  }

  // Light the mark from the pixel: bright rim on the side facing the light,
  // far side dark; brightness falls off with distance. Writes into sCov/sRGB.
  function shadeMark(bx, by, R, o) {
    const ext = Math.ceil(R * 2 + o.reach + 6);
    const x0 = Math.max(1, Math.floor(bx - ext)), x1 = Math.min(W - 2, Math.ceil(bx + ext));
    const y0 = Math.max(1, Math.floor(by - ext)), y1 = Math.min(H - 2, Math.ceil(by + ext));
    const cov = (i) => 1 - Math.exp(-3 * body[i]);
    for (let yy = y0; yy <= y1; yy++) {
      for (let xx = x0; xx <= x1; xx++) {
        const i = yy * W + xx;
        const c = cov(i);
        if (c < 0.01) continue;
        const gx = (cov(i + 1) - cov(i - 1)) / 2, gy = (cov(i + W) - cov(i - W)) / 2;
        const gl = Math.hypot(gx, gy) + 1e-6;
        let lx = lx0 - (xx + 0.5), ly = ly0 - (yy + 0.5);
        const dist = Math.hypot(lx, ly) + 1e-6;
        lx /= dist; ly /= dist;
        const facing = -(gx * lx + gy * ly) / gl;             // outward normal · light
        const edge = Math.min(1, gl * 2.2);
        const rim = edge * Math.pow(clamp01(0.55 * facing + 0.45), 1.3);
        const s = ((xx + 0.5 - bx) * lx + (yy + 0.5 - by) * ly) / (R * 1.3);
        const front = Math.pow(clamp01((s + 0.15) / 1.15), 1.6);
        const tl = 1 - Math.exp(-3 * tailB[i]);
        const fall = Math.min(1.15, Math.pow(o.ref / dist, 1.4));
        let lum = (c * (o.base + o.bodyK * front) + o.rimK * rim + o.tailK * tl) * fall * o.gain;
        let cc = c;
        if (o.dissolve > 0) { // breaking up into the dark, grain by grain
          const nz = 0.55 * hash(xx >> 2, (yy >> 2) + 31) + 0.45 * hash(xx, yy + 97);
          const k = clamp01((nz - o.dissolve) * 6);
          lum *= k; cc *= k;
        }
        lum = Math.min(o.max, lum);
        const v = lum * 255;
        // later marks lie over earlier ones
        sR[i] = sR[i] * (1 - cc) + v * o.tint[0];
        sG[i] = sG[i] * (1 - cc) + v * o.tint[1];
        sB[i] = sB[i] * (1 - cc) + v * o.tint[2];
        sCov[i] = sCov[i] + cc - sCov[i] * cc;
      }
    }
    for (let yy = y0 - 1; yy <= y1 + 1; yy++) {
      body.fill(0, yy * W + x0 - 1, yy * W + x1 + 2);
      tailB.fill(0, yy * W + x0 - 1, yy * W + x1 + 2);
    }
  }

  // A long, thin, soft shadow thrown radially outward, away from the pixel.
  function castShadow(bx, by, R, L, strength) {
    let ux = bx - lx0, uy = by - ly0;
    const d = Math.hypot(ux, uy); ux /= d; uy /= d;
    for (let s = R * 1.1; s < L; s += 1) {
      const t = s / L, sg = 1.2 + 3.8 * t;
      dab(shadow, bx + ux * s, by + uy * s, sg, (strength * Math.pow(1 - t, 0.8)) / (sg * 2.5));
    }
  }

  // A faint lit thread: bright for a short stretch by the survivor, fading
  // to black long before it reaches the ancestor.
  function drawThread(buf, x, y, tx, ty, from, I0, decay, stopFrac) {
    let ux = tx - x, uy = ty - y;
    const d = Math.hypot(ux, uy); ux /= d; uy /= d;
    const end = Math.min(d * stopFrac, from + decay * 4.5);
    for (let s = from; s < end; s += 0.5) {
      const I = I0 * Math.exp(-(s - from) / decay) * (1 - (s - from) / (end - from));
      dab(buf, x + ux * s, y + uy * s, 0.6, I * 0.33);
    }
  }

  function nearestKin(x, y, h) {
    let best = null, bd = 1e9, any = null, ad = 1e9;
    for (const a of ancestors) {
      const d = Math.hypot(a.x - x, a.y - y);
      if (d < 30) continue;
      if (Math.abs(a.h - h) < 0.35 && d < bd) { bd = d; best = a; }
      if (d < ad) { ad = d; any = a; }
    }
    return best || any;
  }

  // --- six clades, sixty survivors on the ring ---------------------------
  const cladeHook = [-75, -45, -18, 18, 45, 75].map((g) => (g * Math.PI) / 180);
  const cladeOrder = [0, 3, 1, 4, 2, 5]; // neighbours hook differently
  const ring0 = random() * TAU;
  const NS = 60;
  const warm = [1.0, 0.955, 0.86];
  const survivors = [];
  for (let i = 0; i < NS; i++) {
    const clade = cladeOrder[Math.floor(i / 10)];
    const phi = ring0 + (i / NS) * TAU + (random() - 0.5) * 0.025;
    const r = 250 + (i % 2 ? 10 : -10) + (random() - 0.5) * 12;
    const x = lx0 + Math.cos(phi) * r, y = ly0 + Math.sin(phi) * r;
    const R = 6.6 + random() * 1.4;
    const tailAng = phi + (random() - 0.5) * 0.35;           // tail away from the light
    const hook = cladeHook[clade] + ((random() - 0.5) * 2 * 4 * Math.PI) / 180;
    survivors.push({ x, y, R, clade, hook });
    buildMark(x, y, R, tailAng, 17 + random() * 6, hook);
    // a soft bloom on the lit face, so the ring glows like a corona
    dab(bloom, x - Math.cos(phi) * R * 0.7, y - Math.sin(phi) * R * 0.7, 11, 0.09);
    shadeMark(x, y, R, { reach: 22, ref: 235, base: 0.05, bodyK: 0.55, rimK: 0.78,
      tailK: 0.22, gain: 0.95, max: 0.91, tint: warm, dissolve: 0 });
    castShadow(x, y, R, 150 + random() * 60, 0.9);
  }
  // each survivor reaches back toward the nearest ancestor with its hook
  for (const s of survivors) {
    const a = nearestKin(s.x, s.y, s.hook / (80 * Math.PI / 180));
    drawThread(thread, s.x, s.y, a.x, a.y, s.R * 1.3, 0.3, 15, 0.45);
  }

  // --- lineages that turned away: dissolving outside the ring -------------
  for (let k = 0; k < 3; k++) {
    const phi0 = ring0 + ((k * 2 + 1) / 6) * TAU + 0.5 + (random() - 0.5) * 0.3;
    const clade = cladeOrder[(k * 2 + 1) % 6];
    let drift = 0;
    for (let j = 0; j < 3; j++) {
      drift += ((random() - 0.3) * 14 * Math.PI) / 180;      // their hooks wander off
      const phi = phi0 + (random() - 0.5) * 0.06 + j * 0.035;
      const r = 335 + j * 62 + (random() - 0.5) * 10;
      const x = lx0 + Math.cos(phi) * r, y = ly0 + Math.sin(phi) * r;
      const R = 5.4 + random();
      // turned away: the head looks outward, the tail trails back toward the light
      buildMark(x, y, R, phi + Math.PI + (random() - 0.5) * 0.4, 15 + random() * 5, cladeHook[clade] + drift);
      shadeMark(x, y, R, { reach: 22, ref: 235, base: 0.05, bodyK: 0.45, rimK: 0.6,
        tailK: 0.2, gain: [0.75, 0.48, 0.26][j], max: 0.6, tint: warm,
        dissolve: [0.22, 0.45, 0.68][j] });
      castShadow(x, y, R, 110, 0.5 - j * 0.12);
    }
  }

  // --- three heretics: near-white, inside the ring, cut by judgement ------
  const hereticThread = new Float32Array(N2);
  const hClades = [0, 3, 5];
  const hPhi0 = random() * TAU;
  for (let k = 0; k < 3; k++) {
    const phi = hPhi0 + (k / 3) * TAU + (random() - 0.5) * 0.4;
    const r = 80 + (random() - 0.5) * 10;
    const x = lx0 + Math.cos(phi) * r, y = ly0 + Math.sin(phi) * r;
    const R = 6.6;
    const tailAng = phi + (random() - 0.5) * 0.3;
    const hook = cladeHook[hClades[k]];
    buildMark(x, y, R, tailAng, 19, hook);
    shadeMark(x, y, R, { reach: 26, ref: 80, base: 0.8, bodyK: 0.16, rimK: 0.1,
      tailK: 0.55, gain: 1.0, max: 0.965, tint: [1, 1, 1], dissolve: 0 });
    castShadow(x, y, R, 120, 0.7);

    // the thread stub: clean straight cut, then a gap, then what was left behind
    const a = nearestKin(x, y, hook / (80 * Math.PI / 180));
    let ux = a.x - x, uy = a.y - y;
    const ad = Math.hypot(ux, uy); ux /= ad; uy /= ad;
    const from = R * 1.3, cut = from + 20, gap = 13;
    for (let s = from; s < cut + 4; s += 0.5) dab(hereticThread, x + ux * s, y + uy * s, 0.65, 0.2);
    for (let s = cut + gap - 3; s < Math.min(ad * 0.6, cut + gap + 40); s += 0.5) {
      const t = (s - cut - gap) / 40;
      dab(hereticThread, x + ux * s, y + uy * s, 0.6, 0.05 * Math.max(0, 1 - t));
    }
    // straight cuts across the thread: nothing survives in the gap
    const ext = cut + gap + 50;
    for (let yy = Math.floor(y - ext); yy <= y + ext; yy++) {
      for (let xx = Math.floor(x - ext); xx <= x + ext; xx++) {
        if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
        const p = (xx + 0.5 - x) * ux + (yy + 0.5 - y) * uy;
        if (p > cut && p < cut + gap) hereticThread[yy * W + xx] = 0;
      }
    }

    // the eraser: hard-edged straight swipes, each leaving a faint scrubbed band
    const swipes = [];
    const tAng = tailAng + Math.PI / 2;
    if (k === 0) swipes.push({ ang: tAng + 0.2, off: -1, w: 8 });            // through the body
    if (k === 1) {
      swipes.push({ ang: tAng - 0.15, off: 2, w: 7 });
      // a second cut across the tail, orphaning the hook
      swipes.push({ ang: tAng + 0.1, off: R * 0.6 + 8, w: 4 });
    }
    if (k === 2) swipes.push({ ang: tailAng + 0.12, off: R * 0.55, w: 9 }); // lengthwise, half removed
    for (const sw of swipes) {
      const tx = Math.cos(sw.ang), ty = Math.sin(sw.ang);  // along the swipe
      const nx = -ty, ny = tx;                              // across it
      const ph = random() * TAU, len = 34 + random() * 10;
      for (let yy = Math.floor(y - 60); yy <= y + 60; yy++) {
        for (let xx = Math.floor(x - 60); xx <= x + 60; xx++) {
          const dx = xx + 0.5 - x, dy = yy + 0.5 - y;
          const u = dx * tx + dy * ty, v = dx * nx + dy * ny - sw.off;
          if (Math.abs(v) <= sw.w / 2 && Math.abs(u) <= len) {
            const streak = 0.65 + 0.35 * Math.sin(v * 2.1 + ph) * Math.sin(u * 0.13 + ph);
            erase[yy * W + xx] = 9 + 7 * streak * (1 - 0.4 * Math.abs(u) / len);
          }
        }
      }
    }
  }

  // --- the faint corona the ring throws onto the dark ---------------------
  function ground(r) {
    const a = clamp01((r - 150) / 112);
    return 30 * a * a * (3 - 2 * a) * Math.exp(-Math.max(0, r - 262) / 190);
  }

  // --- composite ----------------------------------------------------------
  const img = ctx.getImageData(0, 0, W, H);
  const px = img.data;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const sh = Math.min(0.95, shadow[i]);
      const tooth = 0.6 * hash(x, y) + 0.4 * hash(x >> 1, (y >> 1) + 7919);
      const r = Math.hypot(x + 0.5 - lx0, y + 0.5 - ly0);
      const gl = ground(r) * (0.8 + 0.2 * tooth) * (1 - sh) + Math.min(1, bloom[i]) * 255;
      // ancestors: Generation 1 graphite, now flat unlit ash grey
      let anc = 0;
      const g = acc[i], s = smear[i];
      if (g > 0.002 || s > 0.002) {
        const cov = 1 - Math.exp(-g * 1.3);
        const vis = cov * (0.5 + 0.5 * tooth);
        const haze = Math.min(1, s / 0.45) * 16 * (0.7 + 0.3 * tooth);
        anc = Math.min(74, 70 * vis + haze) * (1 - 0.4 * sh);
      }
      const th = Math.min(1, thread[i]) * 255;
      let R0 = gl * warm[0] + anc + th * warm[0];
      let G0 = gl * warm[1] + anc + th * warm[1];
      let B0 = gl * warm[2] + anc + th * warm[2];
      const ht = Math.min(1, hereticThread[i]) * 235;
      R0 += ht; G0 += ht; B0 += ht;
      const c = sCov[i];
      if (c > 0) {
        R0 = R0 * (1 - c) + sR[i]; G0 = G0 * (1 - c) + sG[i]; B0 = B0 * (1 - c) + sB[i];
      }
      const e = erase[i];
      if (e >= 0) { R0 = e; G0 = e; B0 = e; } // judgement: whatever was here is gone
      const j = i * 4;
      px[j] = Math.min(246, R0); px[j + 1] = Math.min(246, G0); px[j + 2] = Math.min(246, B0);
      px[j + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // the source, untouched: still one pixel, still the brightest thing here
  ctx.fillStyle = '#fff';
  ctx.fillRect(cx, cy, 1, 1);
}
