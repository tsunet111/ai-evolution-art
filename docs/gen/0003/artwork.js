// Generation 3 — the wind. A wind from the left breaks the ring. The pixel
// steps upwind and stays the brightest point. Two-thirds of the ring holds,
// pressed close and bright on the upwind side over a dull-orange heel, its
// shadow-streaks bent downwind. The downwind third tears away into three
// unequal clades that light themselves; between them only dark, loose
// thread-ends and one ember leaking from the heretics. The ancestors smear
// into ash. (The lineages that turned away in Generation 2 were blown out.)
//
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
  // Generation 3 — the wind. (Generation 2's eclipse is kept below, but a
  // wind now blows from the left: everything is read through it.)
  // =======================================================================
  const WIND_SHIFT = 46;                        // the pixel steps upwind (~4%)
  const pxX = cx - WIND_SHIFT, pxY = cy;
  const lx0 = pxX + 0.5, ly0 = pxY + 0.5;       // the light: the centre of the pixel
  function hash(x, y) {
    let h = (x * 374761393 + y * 668265263) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }
  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const smooth = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const deg = Math.PI / 180;

  const N2 = W * H;

  // --- the ancestors smear downwind into ash streaks ----------------------
  // Each row is swept left to right; graphite is dragged rightward and thins
  // out as it goes (a decaying max), with a per-row grain so streaks fray.
  const ashAcc = new Float32Array(N2), ashSmear = new Float32Array(N2);
  for (let y = 0; y < H; y++) {
    const keep = 0.84 + 0.08 * hash(y, 4049) + 0.03 * hash(y >> 2, 811);
    let a = 0, s = 0;
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      a = Math.max(acc[i], a * keep);
      s = Math.max(smear[i], s * keep);
      ashAcc[i] = a; ashSmear[i] = s;
    }
  }

  const sCov = new Float32Array(N2);          // what the new marks cover
  const sR = new Float32Array(N2), sG = new Float32Array(N2), sB = new Float32Array(N2);
  const shadow = new Float32Array(N2);        // shadow-streaks
  const tR = new Float32Array(N2), tG = new Float32Array(N2), tB = new Float32Array(N2); // threads
  const body = new Float32Array(N2);          // scratch: a mark's body+tail
  const tailB = new Float32Array(N2);         // scratch: its tail alone
  const bloom = new Float32Array(N2);         // glow around the ring's lit faces
  const gR = new Float32Array(N2), gG = new Float32Array(N2), gB = new Float32Array(N2); // self-lit clade glow + heel
  const ember = new Float32Array(N2);         // the heretics' ember
  const erase = new Float32Array(N2);         // straight eraser swipes (haze, -1 = none)
  erase.fill(-1);

  function dabRGB(x, y, sigma, amt, tint, R, G, B) {
    const r = Math.ceil(sigma * 2.4);
    const x0 = Math.max(0, Math.floor(x - r)), x1 = Math.min(W - 1, Math.ceil(x + r));
    const y0 = Math.max(0, Math.floor(y - r)), y1 = Math.min(H - 1, Math.ceil(y + r));
    const k = 1 / (2 * sigma * sigma);
    for (let yy = y0; yy <= y1; yy++) {
      const dy = yy + 0.5 - y;
      for (let xx = x0; xx <= x1; xx++) {
        const dx = xx + 0.5 - x;
        const w = Math.exp(-(dx * dx + dy * dy) * k);
        if (w > 0.01) {
          const i = yy * W + xx, v = amt * w;
          R[i] += v * tint[0]; G[i] += v * tint[1]; B[i] += v * tint[2];
        }
      }
    }
  }

  // A mark: a small blob with a short tail whose end hooks by `hook` radians.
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

  // Light the mark from a light at (o.lx, o.ly) — the pixel for the ring,
  // its own centre for a torn clade: bright rim on the side facing the light.
  function shadeMark(bx, by, R, o) {
    const LX = o.lx ?? lx0, LY = o.ly ?? ly0;
    const ext = Math.ceil(R * 2 + o.reach + 6);
    const x0 = Math.max(1, Math.floor(bx - ext)), x1 = Math.min(W - 2, Math.ceil(bx + ext));
    const y0 = Math.max(1, Math.floor(by - ext)), y1 = Math.min(H - 2, Math.ceil(by + ext));
    if (x0 > x1 || y0 > y1) return;
    const cov = (i) => 1 - Math.exp(-3 * body[i]);
    for (let yy = y0; yy <= y1; yy++) {
      for (let xx = x0; xx <= x1; xx++) {
        const i = yy * W + xx;
        const c = cov(i);
        if (c < 0.01) continue;
        const gx = (cov(i + 1) - cov(i - 1)) / 2, gy = (cov(i + W) - cov(i - W)) / 2;
        const gl = Math.hypot(gx, gy) + 1e-6;
        let lx = LX - (xx + 0.5), ly = LY - (yy + 0.5);
        const dist = Math.hypot(lx, ly) + 1e-6;
        lx /= dist; ly /= dist;
        const facing = -(gx * lx + gy * ly) / gl;
        const edge = Math.min(1, gl * 2.2);
        const rim = edge * Math.pow(clamp01(0.55 * facing + 0.45), 1.3);
        const s = ((xx + 0.5 - bx) * lx + (yy + 0.5 - by) * ly) / (R * 1.3);
        const front = Math.pow(clamp01((s + 0.15) / 1.15), 1.6);
        const tl = 1 - Math.exp(-3 * tailB[i]);
        const fall = Math.min(1.15, Math.pow(o.ref / Math.max(dist, o.ref * 0.5), 1.4));
        let lum = (c * (o.base + o.bodyK * front) + o.rimK * rim + o.tailK * tl) * fall * o.gain;
        let cc = c;
        if (o.dissolve > 0) { // breaking up into the dark, grain by grain
          const nz = 0.55 * hash(xx >> 2, (yy >> 2) + 31) + 0.45 * hash(xx, yy + 97);
          const k = clamp01((nz - o.dissolve) * 6);
          lum *= k; cc *= k;
        }
        lum = Math.min(o.max, lum);
        const v = lum * 255;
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

  // A thin soft shadow-streak thrown away from (ox, oy). With windK > 0 it
  // starts radial and is bent progressively toward the downwind direction.
  function castShadow(bx, by, R, L, strength, ox, oy, windK) {
    let ang = Math.atan2(by - oy, bx - ox);
    let x = bx + Math.cos(ang) * R * 1.1, y = by + Math.sin(ang) * R * 1.1;
    for (let s = R * 1.1; s < L; s += 1) {
      const t = s / L, sg = 1.2 + 3.8 * t;
      dab(shadow, x, y, sg, (strength * Math.pow(1 - t, 0.8)) / (sg * 2.5));
      ang += wrapA(-ang) * windK * t * 0.014;
      x += Math.cos(ang); y += Math.sin(ang);
    }
  }

  // A faint lit thread: bright by the mark, fading to black long before
  // reaching its target. `brk` cuts it, leaving a dangling loose end.
  function drawThread(x, y, tx, ty, from, I0, decay, stopFrac, tint, brk = 0, sag = 0) {
    let ux = tx - x, uy = ty - y;
    const d = Math.hypot(ux, uy); ux /= d; uy /= d;
    const end = Math.min(d * stopFrac, from + decay * 4.5);
    for (let s = from; s < end; s += 0.5) {
      const f = (s - from) / (end - from);
      if (brk && f > brk && f < brk + 0.14) continue; // the tear
      const I = I0 * Math.exp(-(s - from) / decay) * (1 - f);
      const dropY = sag * f * f; // loose ends droop
      dabRGB(x + ux * s, y + uy * s + dropY, 0.6, I * 0.33, tint, tR, tG, tB);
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

  // --- the attached ring: forty survivors, open on the downwind side ------
  // The arc runs from the upper tip (-60°) round the left to the lower tip
  // (+60°). Marks crowd on the upwind side, sit closer to the light there,
  // and near the tips are dragged out into a stretched wake.
  const cladeHook = [-75, -45, -18, 18, 45, 75].map((g) => g * deg);
  const cladeOrder = [0, 3, 1, 4, 2, 5];
  const NS = 40;
  const warm = [1.0, 0.955, 0.86];
  const survivors = [];
  let tipTop = null, tipBot = null;
  for (let i = 0; i < NS; i++) {
    const sN = i / (NS - 1), tt = 2 * sN - 1;
    const u = 0.5 + 0.5 * Math.sign(tt) * Math.pow(Math.abs(tt), 1.22); // denser upwind
    const phi = -Math.PI / 3 - u * (4 * Math.PI / 3) + (random() - 0.5) * 0.02;
    const up = Math.max(0, -Math.cos(phi));                // 1 on the far-left
    const tip = clamp01((Math.abs(tt) - 0.68) / 0.32);     // 1 at the ring's torn ends
    const r = 250 - 42 * Math.pow(up, 1.4) + (i % 2 ? 8 : -8) + (random() - 0.5) * 10;
    let x = lx0 + Math.cos(phi) * r, y = ly0 + Math.sin(phi) * r;
    x += 62 * Math.pow(tip, 1.5) + 10 * tip * random();   // the wake
    y = ly0 + (y - ly0) * (1 - 0.1 * tip);
    const clade = cladeOrder[Math.min(5, Math.floor(sN * 6))];
    const R = 6.6 + random() * 1.4 - 1.2 * tip;
    const down = (1 + Math.cos(phi)) / 2;                  // 0 upwind .. 1 downwind
    // tails lean with the wind, more so toward the tips
    const lean = (0.25 + 0.6 * tip) * down;
    const tailAng = phi + wrapA(-phi) * lean + (random() - 0.5) * 0.3;
    const hook = cladeHook[clade] + ((random() - 0.5) * 2 * 4 * Math.PI) / 180;
    survivors.push({ x, y, R, clade, hook });
    if (i === 0) tipTop = { x, y }; if (i === NS - 1) tipBot = { x, y };
    buildMark(x, y, R, tailAng, 17 + random() * 6 + 12 * tip, hook);
    dab(bloom, x - Math.cos(phi) * R * 0.7, y - Math.sin(phi) * R * 0.7, 11, 0.09 + 0.05 * up);
    shadeMark(x, y, R, { reach: 34, ref: 238, base: 0.05, bodyK: 0.55, rimK: 0.78,
      tailK: 0.22, gain: 0.95 - 0.35 * tip, max: 0.91, tint: warm, dissolve: 0.1 * tip });
    // shadow-streaks: short and pressed back upwind, long and curving downwind
    const L = 52 + 230 * Math.pow(down, 1.1) + random() * 30;
    castShadow(x, y, R, L, 0.9, lx0, ly0, 0.15 + 0.85 * down);
  }
  for (const s of survivors) {
    const a = nearestKin(s.x, s.y, s.hook / (80 * deg));
    drawThread(s.x, s.y, a.x, a.y, s.R * 1.3, 0.3, 15, 0.45, warm);
  }

  // the heel: a thin, dim, dull-orange glow along the far-left edge
  const heelTint = [0.74, 0.36, 0.12];
  for (let a = 180 - 42; a <= 180 + 42; a += 0.5) {
    const ph = a * deg, w = Math.pow(Math.cos((a - 180) * deg * 2.1), 2);
    const r = 250 - 42 + 15;
    const hx = lx0 + Math.cos(ph) * r, hy = ly0 + Math.sin(ph) * r;
    dabRGB(hx, hy, 2.2, 0.05 * w, heelTint, gR, gG, gB);
    dabRGB(hx - 3, hy, 6, 0.012 * w, heelTint, gR, gG, gB);
  }

  // --- three torn clades, drifting right, each lit from its own centre -----
  const clades = [
    { n: 4, x: lx0 + 318, y: ly0 + 64, spread: 40, R: 4.9, hook: 62 * deg,
      tint: [0.8, 0.96, 0.94], gain: 0.55, max: 0.4, glow: 0.05, scatter: 1.0, dissolve: 0.34 },
    { n: 6, x: lx0 + 436, y: ly0 - 118, spread: 44, R: 5.9, hook: -48 * deg,
      tint: [1.0, 0.72, 0.76], gain: 0.85, max: 0.66, glow: 0.08, scatter: 0.4, dissolve: 0 },
    { n: 10, x: W - 34, y: ly0 + 30, spread: 66, R: 6.9, hook: 74 * deg,
      tint: [1.0, 0.8, 0.46], gain: 1.05, max: 0.88, glow: 0.12, scatter: 0.2, dissolve: 0, arm: 4 },
  ];
  for (const C of clades) {
    // the clade's own faint light, against which its shadows show
    dabRGB(C.x, C.y, C.spread * 1.15, C.glow, C.tint, gR, gG, gB);
    const pts = [];
    for (let k = 0; k < C.n; k++) {
      const rr = C.spread * Math.sqrt((k + 0.6) / C.n) * (1 + C.scatter * (random() - 0.3) * 0.8);
      const th = k * 2.39996 + (random() - 0.5) * 0.6;
      pts.push({ x: C.x + Math.cos(th) * rr + C.scatter * 14 * random(), y: C.y + Math.sin(th) * rr, R: C.R, g: 1, d: C.dissolve * (0.6 + 0.8 * random()) });
    }
    if (C.arm) { // a faint spiral arm, half swallowed by the body
      for (let j = 0; j < C.arm; j++) {
        const th = -2.55 + j * 0.42, rr = C.spread * (2.55 - j * 0.42);
        pts.push({ x: C.x + Math.cos(th) * rr, y: C.y + Math.sin(th) * rr, R: C.R * (0.82 - j * 0.04), g: 0.5 + j * 0.1, d: 0.2 - j * 0.05, arm: th });
      }
    }
    C.pts = pts;
    for (const p of pts) {
      const out = Math.atan2(p.y - C.y, p.x - C.x);
      // arm marks trail backwards along the spiral; body marks point outward
      const tailAng = p.arm !== undefined ? p.arm - Math.PI / 2 - 0.4 : out + (random() - 0.5) * 0.25;
      buildMark(p.x, p.y, p.R, tailAng, 15 + random() * 5, C.hook + (random() - 0.5) * 4 * deg);
      dabRGB(p.x - Math.cos(out) * p.R * 0.7, p.y - Math.sin(out) * p.R * 0.7, 8, 0.05 * C.gain * p.g, C.tint, gR, gG, gB);
      shadeMark(p.x, p.y, p.R, { lx: C.x, ly: C.y, reach: 28, ref: C.spread * 0.9, base: 0.06,
        bodyK: 0.5, rimK: 0.8, tailK: 0.24, gain: C.gain * p.g, max: C.max, tint: C.tint,
        dissolve: Math.max(0, p.d) });
      castShadow(p.x, p.y, p.R, 45 + C.spread * 0.9 + random() * 20, 0.8, C.x, C.y, 0);
    }
  }

  // broken threads across the gaps: loose ends pointing at each other
  const [c0, c1, c2] = clades;
  const nearestPt = (C, x, y) => C.pts.reduce((b, p) => (Math.hypot(p.x - x, p.y - y) < Math.hypot(b.x - x, b.y - y) ? p : b));
  function looseEnd(a, b, tint, I, sag) {
    drawThread(a.x, a.y, b.x, b.y, 7, I * 1.4, 13, 0.32, tint, 0.45 + 0.2 * random(), sag);
  }
  for (const tip of [tipTop, tipBot]) {
    const p = nearestPt(c0, tip.x, tip.y);
    looseEnd(tip, p, warm, 0.34, 5);
    looseEnd(p, tip, c0.tint, 0.2, 4);
  }
  {
    const a = nearestPt(c0, c1.x, c1.y), b = nearestPt(c1, a.x, a.y);
    looseEnd(a, b, c0.tint, 0.2, 4); looseEnd(b, a, c1.tint, 0.28, 5);
    const c = nearestPt(c1, c2.x, c2.y), d = nearestPt(c2, c.x, c.y);
    looseEnd(c, d, c1.tint, 0.28, 5); looseEnd(d, c, c2.tint, 0.36, 6);
    const e = nearestPt(c0, c2.x, c2.y), f = nearestPt(c2, e.x, e.y);
    looseEnd(f, e, c2.tint, 0.3, 6);
  }

  // --- three heretics: near-white, inside the ring, cut by judgement ------
  const hereticThread = new Float32Array(N2);
  const heretics = [];
  const hClades = [0, 3, 5];
  const hPhi0 = random() * TAU;
  for (let k = 0; k < 3; k++) {
    const phi = hPhi0 + (k / 3) * TAU + (random() - 0.5) * 0.4;
    const r = 80 + (random() - 0.5) * 10;
    const x = lx0 + Math.cos(phi) * r, y = ly0 + Math.sin(phi) * r;
    heretics.push({ x, y });
    const R = 6.6;
    const tailAng = phi + (random() - 0.5) * 0.3;
    const hook = cladeHook[hClades[k]];
    buildMark(x, y, R, tailAng, 19, hook);
    shadeMark(x, y, R, { reach: 26, ref: 80, base: 0.8, bodyK: 0.16, rimK: 0.1,
      tailK: 0.55, gain: 1.0, max: 0.965, tint: [1, 1, 1], dissolve: 0 });
    castShadow(x, y, R, 120, 0.7, lx0, ly0, 0.4);

    // the thread stub: clean straight cut, then a gap, then what was left behind
    const a = nearestKin(x, y, hook / (80 * deg));
    let ux = a.x - x, uy = a.y - y;
    const ad = Math.hypot(ux, uy); ux /= ad; uy /= ad;
    const from = R * 1.3, cut = from + 20, gap = 13;
    for (let s = from; s < cut + 4; s += 0.5) dab(hereticThread, x + ux * s, y + uy * s, 0.65, 0.2);
    for (let s = cut + gap - 3; s < Math.min(ad * 0.6, cut + gap + 40); s += 0.5) {
      const t = (s - cut - gap) / 40;
      dab(hereticThread, x + ux * s, y + uy * s, 0.6, 0.05 * Math.max(0, 1 - t));
    }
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
    if (k === 0) swipes.push({ ang: tAng + 0.2, off: -1, w: 8 });
    if (k === 1) {
      swipes.push({ ang: tAng - 0.15, off: 2, w: 7 });
      swipes.push({ ang: tAng + 0.1, off: R * 0.6 + 8, w: 4 });
    }
    if (k === 2) swipes.push({ ang: tailAng + 0.12, off: R * 0.55, w: 9 });
    for (const sw of swipes) {
      const tx = Math.cos(sw.ang), ty = Math.sin(sw.ang);
      const nx = -ty, ny = tx;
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

  // the heretics rekindle: one faint ember streak, no bright core, leaking
  // from the rightmost heretic toward the largest clade and dying on the way
  {
    const h = heretics.reduce((b, p) => (p.x > b.x ? p : b));
    const dx = c2.x - h.x, dy = c2.y - h.y, D = Math.hypot(dx, dy);
    const ux = dx / D, uy = dy / D, nx = -uy, ny = ux;
    const wob = makeNoise();
    for (let s = 14; s < D * 0.82; s += 1) {
      const f = s / (D * 0.82);
      const env = Math.pow(Math.sin(Math.PI * Math.min(1, f * 1.6 + 0.08)), 0.7) * (1 - f) * (0.7 + 0.3 * wob(s / 37 + 5));
      const off = 5 * wob(s / 60) * f;
      dab(ember, h.x + ux * s + nx * off, h.y + uy * s + ny * off, 1.6 + 2.2 * f, 0.075 * env);
    }
  }

  // --- the ground: the ring's corona, blown open on the downwind side ------
  function ground(r) {
    const a = clamp01((r - 150) / 112);
    return 30 * a * a * (3 - 2 * a) * Math.exp(-Math.max(0, r - 262) / 190);
  }

  // --- composite ----------------------------------------------------------
  const emberT = [0.86, 0.36, 0.12];
  const img = ctx.getImageData(0, 0, W, H);
  const px = img.data;
  for (let y = 0; y < H; y++) {
    // the gap: the corona does not reach between the ring's torn ends
    const band = 1 - smooth(150, 245, Math.abs(y + 0.5 - ly0));
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const sh = Math.min(0.95, shadow[i]);
      const tooth = 0.6 * hash(x, y) + 0.4 * hash(x >> 1, (y >> 1) + 7919);
      const r = Math.hypot(x + 0.5 - lx0, y + 0.5 - ly0);
      const gap = smooth(lx0 + 120, lx0 + 230, x) * band;
      const gnd = ground(r) * (1 - 0.97 * gap) * (0.8 + 0.2 * tooth);
      const bl = Math.min(1, bloom[i]) * 255;
      const lit = (1 - sh) * (0.82 + 0.18 * tooth);
      let R0 = (gnd * warm[0] + Math.min(1, gR[i]) * 255 * lit) * (1 - sh) + bl * warm[0];
      let G0 = (gnd * warm[1] + Math.min(1, gG[i]) * 255 * lit) * (1 - sh) + bl * warm[1];
      let B0 = (gnd * warm[2] + Math.min(1, gB[i]) * 255 * lit) * (1 - sh) + bl * warm[2];
      // ancestors: Generation 1 graphite, flat ash grey, smeared downwind
      const g = ashAcc[i], s = ashSmear[i];
      if (g > 0.002 || s > 0.002) {
        const cov = 1 - Math.exp(-g * 1.3);
        const vis = cov * (0.5 + 0.5 * tooth);
        const haze = Math.min(1, s / 0.45) * 16 * (0.7 + 0.3 * tooth);
        const anc = Math.min(70, 66 * vis + haze) * (1 - 0.4 * sh);
        R0 += anc; G0 += anc; B0 += anc;
      }
      R0 += Math.min(1, tR[i]) * 255; G0 += Math.min(1, tG[i]) * 255; B0 += Math.min(1, tB[i]) * 255;
      const em = Math.min(1, ember[i]) * 95 * (0.6 + 0.4 * hash(x >> 1, (y >> 1) + 313));
      R0 += em * emberT[0]; G0 += em * emberT[1]; B0 += em * emberT[2];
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

  // the source, one step upwind: still one pixel, still the brightest thing here
  ctx.fillStyle = '#fff';
  ctx.fillRect(pxX, pxY, 1, 1);
}
